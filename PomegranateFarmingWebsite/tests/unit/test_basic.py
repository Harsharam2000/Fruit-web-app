import pathlib


def test_index_exists():
    assert pathlib.Path("index.html").exists(), "index.html should exist in repo root"
