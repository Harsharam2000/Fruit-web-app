import os
import time
import json
from flask import Flask, request, jsonify, send_from_directory, abort
from werkzeug.utils import secure_filename
from flask_limiter import Limiter
from flask_limiter.util import get_remote_address
import logging
import re
from database import fetch_pdf_pages, get_pdf_page

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
UPLOAD_FOLDER = os.path.join(BASE_DIR, "uploads")
DATA_FOLDER = os.path.join(BASE_DIR, "data")
ALLOWED_EXTENSIONS = {"png", "jpg", "jpeg", "gif", "webp"}
MAX_CONTENT_LENGTH = 5 * 1024 * 1024  # 5 MB

os.makedirs(UPLOAD_FOLDER, exist_ok=True)
os.makedirs(DATA_FOLDER, exist_ok=True)

app = Flask(__name__, static_folder=BASE_DIR, static_url_path="")
app.config["UPLOAD_FOLDER"] = UPLOAD_FOLDER
app.config["MAX_CONTENT_LENGTH"] = MAX_CONTENT_LENGTH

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


# Simple CORS for local dev
@app.after_request
def add_cors_headers(response):
    response.headers["Access-Control-Allow-Origin"] = "*"
    response.headers["Access-Control-Allow-Headers"] = "Content-Type, Authorization"
    response.headers["Access-Control-Allow-Methods"] = "GET, POST, OPTIONS"
    return response


def allowed_file(filename):
    return "." in filename and filename.rsplit(".", 1)[1].lower() in ALLOWED_EXTENSIONS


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
    app.run(host="0.0.0.0", port=5000, debug=True)
