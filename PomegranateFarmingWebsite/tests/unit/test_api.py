import io
import os
import tempfile
import json
import pytest

import server

@pytest.fixture(autouse=True)
def temp_dirs(tmp_path, monkeypatch):
    # Redirect upload and data folders to temporary paths
    up = tmp_path / "uploads"
    dt = tmp_path / "data"
    up.mkdir()
    dt.mkdir()

    monkeypatch.setattr(server, "UPLOAD_FOLDER", str(up))
    monkeypatch.setattr(server, "DATA_FOLDER", str(dt))
    server.app.config["UPLOAD_FOLDER"] = str(up)
    yield


def test_contact_success(client):
    payload = {"name": "Ram", "location": "Village A", "need": "bbd", "message": "Leaves have spots"}
    res = client.post("/api/contact", json=payload)
    assert res.status_code == 201
    body = res.get_json()
    assert body.get("status") == "ok"
    # file written
    files = os.listdir(server.DATA_FOLDER)
    assert any(f.endswith("messages.jsonl") for f in files)


def test_contact_missing_fields(client):
    payload = {"name": "", "location": "X", "need": "", "message": ""}
    res = client.post("/api/contact", json=payload)
    assert res.status_code == 400


def test_upload_success(client):
    data = {
        "file": (io.BytesIO(b"\x89PNG\r\n\x1a\n"), "test.png")
    }
    res = client.post("/api/upload", data=data, content_type="multipart/form-data")
    assert res.status_code == 201
    body = res.get_json()
    assert "url" in body


def test_upload_invalid_type(client):
    data = {
        "file": (io.BytesIO(b"hello"), "test.txt")
    }
    res = client.post("/api/upload", data=data, content_type="multipart/form-data")
    assert res.status_code == 400


@pytest.fixture
def client():
    server.app.config["TESTING"] = True
    with server.app.test_client() as c:
        yield c
