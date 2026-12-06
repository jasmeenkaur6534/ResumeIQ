import io

import pdfplumber

class ParseError(Exception):
    pass

def extract_text_from_pdf(file_bytes: bytes) -> str:
    try:
        with pdfplumber.open(io.BytesIO(file_bytes)) as pdf:
            pages = [(page.extract_text() or "") for page in pdf.pages]
    except Exception as exc:
        raise ParseError("Could not read this PDF. It may be corrupted or password protected.") from exc

    text = "\n".join(pages).strip()

    if len(text) < 50:
        raise ParseError(
            "No readable text found. This looks like a scanned PDF. "
            "Export your resume as a text-based PDF from Word or Google Docs."
        )
    return text
