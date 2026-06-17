import os
import sqlite3
import time

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
DATA_FOLDER = os.path.join(BASE_DIR, "data")
DB_PATH = os.path.join(DATA_FOLDER, "project.db")

os.makedirs(DATA_FOLDER, exist_ok=True)

TABLE_SQL = """
CREATE TABLE IF NOT EXISTS pdf_pages (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    source TEXT NOT NULL,
    page_number INTEGER NOT NULL,
    text TEXT,
    imported_at INTEGER NOT NULL
);
"""


def connect_db():
    return sqlite3.connect(DB_PATH)


def init_db():
    conn = connect_db()
    try:
        conn.execute(TABLE_SQL)
        conn.commit()
    finally:
        conn.close()


def store_pdf_page(source, page_number, text):
    init_db()
    timestamp = int(time.time())
    conn = connect_db()
    try:
        conn.execute(
            "INSERT INTO pdf_pages (source, page_number, text, imported_at) VALUES (?, ?, ?, ?)",
            (source, page_number, text, timestamp),
        )
        conn.commit()
    finally:
        conn.close()


def fetch_pdf_pages(limit=20):
    init_db()
    conn = connect_db()
    try:
        cursor = conn.execute(
            "SELECT id, source, page_number, text, imported_at FROM pdf_pages ORDER BY page_number ASC LIMIT ?",
            (limit,),
        )
        rows = cursor.fetchall()
        return [
            {
                "id": row[0],
                "source": row[1],
                "page_number": row[2],
                "text": row[3],
                "imported_at": row[4],
            }
            for row in rows
        ]
    finally:
        conn.close()


def get_pdf_page(page_number):
    init_db()
    conn = connect_db()
    try:
        cursor = conn.execute(
            "SELECT id, source, page_number, text, imported_at FROM pdf_pages WHERE page_number = ? ORDER BY imported_at DESC LIMIT 1",
            (page_number,),
        )
        row = cursor.fetchone()
        if not row:
            return None
        return {
            "id": row[0],
            "source": row[1],
            "page_number": row[2],
            "text": row[3],
            "imported_at": row[4],
        }
    finally:
        conn.close()
