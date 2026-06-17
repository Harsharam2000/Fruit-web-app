import os
import subprocess
import sys
import time
from urllib.error import URLError
from urllib.request import urlopen

import pytest
from playwright.sync_api import sync_playwright

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
PROJECT_ROOT = os.path.abspath(os.path.join(BASE_DIR, os.pardir))
SERVER_URL = "http://127.0.0.1:5000"


def wait_for_server(url, timeout=15):
    deadline = time.time() + timeout
    while time.time() < deadline:
        try:
            with urlopen(url, timeout=2):
                return
        except URLError:
            time.sleep(0.2)
    raise RuntimeError(f"Server did not start at {url} within {timeout} seconds")


@pytest.fixture(scope="session", autouse=True)
def server_process():
    proc = subprocess.Popen([sys.executable, os.path.join(PROJECT_ROOT, "server.py")], cwd=PROJECT_ROOT)
    try:
        wait_for_server(SERVER_URL)
        yield
    finally:
        proc.terminate()
        proc.wait(timeout=10)


def test_e2e_planner_and_contact():
    with sync_playwright() as pw:
        browser = pw.chromium.launch(headless=True)
        page = browser.new_page()
        page.goto(SERVER_URL)

        assert "Pomegranate Farming" in page.title()
        assert page.locator('[data-translate="heroTitle"]').is_visible()

        page.locator('[data-stage]').select_option('flowering')
        page.locator('[data-concern]').select_option('spots')
        page.locator('[data-translate="btnGenerateChecklist"]').click()

        page.wait_for_selector('[data-result-list] li')
        assert page.locator('[data-result-list] li').count() > 0

        page.goto(f"{SERVER_URL}/#contact")
        page.fill('#f-name', 'Ram')
        page.fill('#f-loc', 'Village A')
        page.fill('#f-msg', 'Leaf tips are browning after irrigation')
        page.click('#contact button[type="submit"]')

        note = page.wait_for_selector('[data-form-note]')
        assert any(text in note.text_content() for text in [
            'Message sent',
            'संदेश भेज दिया गया',
            'సందేశం సర్వర్‌కి పంపబడింది',
        ])
        browser.close()
