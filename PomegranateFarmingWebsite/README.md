# Pomegranate Farming Website

A static, farmer-focused site providing guidance on pomegranate orchard management, pest/disease protocols, irrigation schedules, and export readiness.

## Quick start (local)

1. Install Python 3.8+ and (optionally) create a virtual environment:

```powershell
python -m venv venv
venv\Scripts\activate
```

2. Install optional Python dependencies (used by `inspect_toc.py` and for a future backend):

```powershell
pip install -r requirements.txt
```

3. Install development dependencies for testing and linting:

```powershell
pip install -r dev/requirements-dev.txt
```

4. Run unit tests and end-to-end tests:

```powershell
pytest tests/unit -q
pytest tests/e2e/test_e2e.py -q
```

3. Serve the site locally (static):

```powershell
# from the project root
python -m http.server 8000
# then open http://localhost:8000
```

4. (Optional) Run the PDF inspector script:

```powershell
python inspect_toc.py
```

## Files

- `index.html` - page structure and content
- `styles.css` - responsive styling and design tokens
- `script.js` - UI interactions (planner, scanner UI, advisor, contact helper)
- `inspect_toc.py` - small Python helper using `pypdf` to inspect a local PDF
- `assets/` - images and static media

## Recommended next steps

- Add a minimal backend (Flask/Express) to handle contact form submissions and secure image uploads for the AI scanner.
- Add automated testing, linting (`eslint`, `flake8` / `black`) and a CI pipeline.
- Add `LICENSE` (added), `.gitignore` (added), and `requirements.txt` (added).
- Add coverage reporting in CI via `pytest-cov`.
- Add end-to-end browser tests using Playwright with a Python automation entrypoint.
- Organize test code under `tests/unit/` and `tests/e2e/`, with developer tooling isolated in `dev/`.
- Improve accessibility and internationalization handling in `script.js` (confirm all translation keys are applied at runtime).

## Deployment

- Docker: a `Dockerfile` is provided to run the Flask app with Gunicorn. Build with:

```powershell
docker build -t pomegranate-farm .
docker run -p 5000:5000 pomegranate-farm
```

- Heroku: a `Procfile` is included for simple Heroku deploys (`web: gunicorn server:app`).

Security notes:

- The backend now includes basic rate-limiting via `Flask-Limiter` and simple image validation to reduce unsafe uploads. These are basic protections — consider adding authentication, CSRF protection, and HTTPS termination at the reverse proxy in production.
- For production, run with `FLASK_DEBUG=0` and set `ALLOWED_ORIGINS` to your application domain(s) instead of allowing all origins.
- A `robots.txt` file has been added to the project root for search engine crawling guidance.

## Configuration

The Flask app reads these environment variables:

- `FLASK_DEBUG=0` or `1` — disable debug mode in production.
- `ALLOWED_ORIGINS=example.com,https://app.example.com` — restrict CORS to trusted domains.


## Notes

Farming guidance is advisory only; always verify chemical dosages and local restrictions with your local horticulture/extension officer before acting on them.
