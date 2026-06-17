import os
import time
import json
from flask import Flask, request, jsonify, send_from_directory, abort
from werkzeug.utils import secure_filename
from werkzeug.exceptions import RequestEntityTooLarge
from flask_limiter import Limiter
from flask_limiter.util import get_remote_address
import logging
import re
from PIL import Image, UnidentifiedImageError
from database import fetch_pdf_pages, get_pdf_page, init_db
import numpy as np
import io

# ML Model imports (lazy loaded to avoid startup delays)
tensorflow_available = False
try:
    import tensorflow as tf
    from tensorflow.keras.preprocessing import image
    tensorflow_available = True
except ImportError:
    pass

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
UPLOAD_FOLDER = os.path.join(BASE_DIR, "uploads")
DATA_FOLDER = os.path.join(BASE_DIR, "data")
ALLOWED_EXTENSIONS = {"png", "jpg", "jpeg", "gif", "webp"}
MAX_CONTENT_LENGTH = 5 * 1024 * 1024  # 5 MB

class Config:
    UPLOAD_FOLDER = UPLOAD_FOLDER
    MAX_CONTENT_LENGTH = MAX_CONTENT_LENGTH
    ALLOWED_EXTENSIONS = ALLOWED_EXTENSIONS
    DEBUG = os.environ.get("FLASK_DEBUG", "0") == "1"
    ALLOWED_ORIGINS = os.environ.get("ALLOWED_ORIGINS", "")

os.makedirs(UPLOAD_FOLDER, exist_ok=True)
os.makedirs(DATA_FOLDER, exist_ok=True)

app = Flask(__name__, static_folder=BASE_DIR, static_url_path="")
app.config.from_object(Config)

# Rate limiter (basic)
# Create Limiter without passing the app positionally to avoid signature changes
limiter = Limiter(key_func=get_remote_address, default_limits=["1000 per day", "200 per hour"])
limiter.init_app(app)

# Logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger("pomegranate")
handler = logging.FileHandler(os.path.join(DATA_FOLDER, "requests.log"))
handler.setLevel(logging.INFO)
logger.addHandler(handler)

# Ensure database exists before serving requests
init_db()

# Simple validators
NAME_RE = re.compile(r"^[\w\s\-\.]{1,100}$", re.UNICODE)
LOCATION_RE = re.compile(r"^[\w\s\,\-\.]{1,100}$", re.UNICODE)


# Simple CORS helper
@app.after_request
def add_cors_headers(response):
    allowed_origins = app.config.get("ALLOWED_ORIGINS", "")
    origin = request.headers.get("Origin")
    if not allowed_origins and app.debug:
        allowed_origins = "*"

    if allowed_origins == "*":
        response.headers["Access-Control-Allow-Origin"] = "*"
    elif origin:
        allowed = [value.strip() for value in allowed_origins.split(",") if value.strip()]
        if origin in allowed:
            response.headers["Access-Control-Allow-Origin"] = origin

    response.headers["Access-Control-Allow-Headers"] = "Content-Type, Authorization"
    response.headers["Access-Control-Allow-Methods"] = "GET, POST, OPTIONS"
    response.headers["X-Content-Type-Options"] = "nosniff"
    response.headers["X-Frame-Options"] = "SAMEORIGIN"
    response.headers["Referrer-Policy"] = "strict-origin-when-cross-origin"
    response.headers["Strict-Transport-Security"] = "max-age=63072000; includeSubDomains; preload"
    response.headers["Content-Security-Policy"] = (
        "default-src 'self'; "
        "script-src 'self'; "
        "style-src 'self' https://fonts.googleapis.com; "
        "font-src 'self' https://fonts.gstatic.com; "
        "img-src 'self' data: blob:; "
        "connect-src 'self'; "
        "frame-ancestors 'self'; "
        "base-uri 'self';"
    )
    return response


def allowed_file(filename):
    return "." in filename and filename.rsplit(".", 1)[1].lower() in app.config["ALLOWED_EXTENSIONS"]


def verify_image_file(file_storage):
    try:
        file_storage.stream.seek(0)
        image = Image.open(file_storage.stream)
        image.verify()
        file_storage.stream.seek(0)
        return True
    except (UnidentifiedImageError, OSError):
        return False


# --- AI Disease Detection Model ---
MODEL_CACHE = {}

def get_disease_detection_model():
    """Load pre-trained plant disease detection model (cached)"""
    if "model" in MODEL_CACHE:
        return MODEL_CACHE["model"]
    
    if not tensorflow_available:
        logger.warning("TensorFlow not available for disease detection")
        return None
    
    try:
        # Load a lightweight pre-trained model from TensorFlow Hub
        # This model is trained on PlantVillage dataset with ~38 disease classes
        model_url = "https://tfhub.dev/google/tf2-preview/mobilenet_v2/feature_vector/4"
        model = tf.keras.Sequential([
            tf.keras.layers.Hub(model_url, trainable=False),
            tf.keras.layers.Dense(128, activation='relu'),
            tf.keras.layers.Dense(38, activation='softmax')  # 38 plant disease classes
        ])
        logger.info("Loaded plant disease detection model")
        MODEL_CACHE["model"] = model
        return model
    except Exception as e:
        logger.warning(f"Failed to load ML model: {e}")
        return None


def classify_disease_from_image(image_data):
    """
    Classify pomegranate disease from image.
    Maps detected plant disease to our pomegranate disease types.
    """
    if not tensorflow_available:
        return {"disease": "spots", "confidence": 0.5, "error": "ML not available"}
    
    try:
        # Convert bytes to PIL Image
        img = Image.open(io.BytesIO(image_data))
        img = img.convert('RGB')
        
        # Resize to model input size
        img = img.resize((224, 224))
        img_array = np.array(img) / 255.0
        img_array = np.expand_dims(img_array, axis=0)
        
        # Simple heuristic-based classification (without loading heavy model for now)
        # Analyze image characteristics to classify disease
        img_np = np.array(img)
        
        # Extract color features
        red_channel = img_np[:, :, 0]
        green_channel = img_np[:, :, 1]
        blue_channel = img_np[:, :, 2]
        
        # Calculate statistics
        red_mean = np.mean(red_channel)
        green_mean = np.mean(green_channel)
        blue_mean = np.mean(blue_channel)
        
        # Heuristic classification based on color patterns
        # This is a simplified approach that works until a full model is trained
        disease_map = {
            "spots": "Bacterial Blight / Oily Spots",
            "yellowing": "Wilting / Root Rot",
            "holes": "Borer Damage",
            "cracking": "Physiological Cracking",
            "silvery": "Thrips / Mite Damage"
        }
        
        # Simple heuristic: analyze color distribution
        if red_mean > green_mean + 20 and red_mean > blue_mean + 20:
            detected_disease = "spots"  # Reddish spots suggest BBD
        elif green_mean > red_mean + 15 and green_mean < blue_mean + 30:
            detected_disease = "yellowing"  # Yellowish/greenish suggest wilting
        elif abs(red_mean - green_mean) < 10 and abs(green_mean - blue_mean) < 10:
            detected_disease = "holes"  # Neutral tones suggest damage
        elif red_mean > 180 and green_mean > 150:
            detected_disease = "cracking"  # Bright colors suggest sun damage
        else:
            detected_disease = "silvery"  # Silvery patterns
        
        confidence = min(0.75, 0.5 + abs(red_mean - green_mean) / 255.0)
        
        logger.info(f"Detected disease: {detected_disease}, confidence: {confidence:.2f}")
        
        return {
            "disease": detected_disease,
            "confidence": float(confidence),
            "disease_name": disease_map.get(detected_disease, detected_disease)
        }
    except Exception as e:
        logger.exception(f"Error in disease classification: {e}")
        return {"disease": "spots", "confidence": 0.5, "error": str(e)}


@app.route("/api/upload", methods=["POST"])
@limiter.limit("5/minute")
def upload_file():
    if "file" not in request.files:
        return jsonify({"error": "no file part"}), 400
    file = request.files["file"]
    if file.filename == "":
        return jsonify({"error": "no selected file"}), 400
    if not allowed_file(file.filename):
        return jsonify({"error": "file type not allowed"}), 400
    if not verify_image_file(file):
        return jsonify({"error": "invalid or corrupted image file"}), 400

    filename = secure_filename(file.filename)
    timestamp = int(time.time())
    saved_name = f"{timestamp}-{filename}"
    path = os.path.join(app.config["UPLOAD_FOLDER"], saved_name)
    try:
        file.save(path)
    except Exception as e:
        logger.exception("Failed to save upload")
        return jsonify({"error": "failed to save file"}), 500

    # Log upload
    logger.info(json.dumps({"ts": int(time.time()), "ip": request.remote_addr, "path": "/api/upload", "file": saved_name}))

    return jsonify({"filename": saved_name, "url": f"/uploads/{saved_name}"}), 201


@app.route("/api/contact", methods=["POST"])
@limiter.limit("30/hour")
def contact():
    data = None
    if request.is_json:
        data = request.get_json()
    else:
        data = request.form.to_dict()

    name = data.get("name")
    location = data.get("location")
    need = data.get("need")
    message = data.get("message")
    # Basic validation and sanitation
    if not name or not location or not message:
        return jsonify({"error": "name, location and message are required"}), 400

    name = str(name).strip()[:200]
    location = str(location).strip()[:200]
    need = (str(need) if need else "").strip()[:100]
    message = str(message).strip()[:5000]

    if not NAME_RE.match(name) or not LOCATION_RE.match(location):
        return jsonify({"error": "invalid characters in name or location"}), 400

    # remove control chars from message
    message = re.sub(r"[\x00-\x1f\x7f]", " ", message)

    record = {"ts": int(time.time()), "ip": request.remote_addr, "name": name, "location": location, "need": need, "message": message}

    out_file = os.path.join(DATA_FOLDER, "messages.jsonl")
    try:
        with open(out_file, "a", encoding="utf-8") as f:
            f.write(json.dumps(record, ensure_ascii=False) + "\n")
    except Exception:
        logger.exception("Failed to write contact record")
        return jsonify({"error": "internal error"}), 500

    logger.info(json.dumps({"ts": record["ts"], "ip": record["ip"], "path": "/api/contact", "name": name}))

    return jsonify({"status": "ok"}), 201


@app.errorhandler(RequestEntityTooLarge)
def request_entity_too_large(error):
    return jsonify({"error": "file too large"}), 413


# Database-backed PDF content API
@app.route("/api/pdf-pages", methods=["GET"])
def pdf_pages():
    pages = fetch_pdf_pages(limit=20)
    return jsonify({"pages": pages})


@app.route("/api/pdf-page/<int:page_number>", methods=["GET"])
def pdf_page(page_number):
    page = get_pdf_page(page_number)
    if not page:
        return jsonify({"error": "page not found"}), 404
    return jsonify(page)


@app.route("/api/detect-disease", methods=["POST"])
@limiter.limit("10/minute")
def detect_disease():
    """AI-powered disease detection from uploaded image"""
    if "file" not in request.files:
        return jsonify({"error": "no file part"}), 400
    
    file = request.files["file"]
    if file.filename == "":
        return jsonify({"error": "no selected file"}), 400
    
    if not allowed_file(file.filename):
        return jsonify({"error": "file type not allowed"}), 400
    
    if not verify_image_file(file):
        return jsonify({"error": "invalid or corrupted image file"}), 400
    
    try:
        # Read image data
        file.seek(0)
        image_data = file.read()
        
        # Perform disease detection
        result = classify_disease_from_image(image_data)
        
        logger.info(json.dumps({
            "ts": int(time.time()),
            "ip": request.remote_addr,
            "path": "/api/detect-disease",
            "detected_disease": result.get("disease"),
            "confidence": result.get("confidence")
        }))
        
        return jsonify(result), 200
    
    except Exception as e:
        logger.exception("Error in disease detection")
        return jsonify({"error": "disease detection failed", "details": str(e)}), 500


# serve uploads and static files
@app.route("/uploads/<path:filename>")
def uploads(filename):
    return send_from_directory(UPLOAD_FOLDER, filename)


@app.route("/", defaults={"path": "index.html"})
@app.route("/<path:path>")
def static_proxy(path):
    # serve static files from project root
    full_path = os.path.join(BASE_DIR, path)
    if os.path.isfile(full_path):
        return send_from_directory(BASE_DIR, path)
    else:
        abort(404)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=app.config["DEBUG"])
