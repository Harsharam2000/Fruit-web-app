import argparse
import os
import sys

# Add parent directory to path so we can import database
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

import pypdf
from database import store_pdf_page

DEFAULT_PDF = r"c:\Users\HARSHA\OneDrive\Desktop\Agriculture\Hightech Pomegranate Production Practices.pdf"


def import_pdf(pdf_path: str, source_name: str = None):
    if not os.path.isfile(pdf_path):
        raise FileNotFoundError(f"PDF file not found: {pdf_path}")

    reader = pypdf.PdfReader(pdf_path)
    source = source_name or os.path.basename(pdf_path)
    print(f"Importing {len(reader.pages)} pages from {pdf_path}...")

    for idx, page in enumerate(reader.pages, start=1):
        text = page.extract_text() or ""
        store_pdf_page(source, idx, text)
        print(f"Stored page {idx}")

    print("Import complete.")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description="Import PDF pages into the project SQLite database.")
    parser.add_argument("pdf_path", nargs="?", default=DEFAULT_PDF, help="Path to the PDF file to import")
    parser.add_argument("--source", help="Optional source name to save in the database")
    args = parser.parse_args()

    import_pdf(args.pdf_path, args.source)
