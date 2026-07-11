import pdfplumber
from docx import Document
import tempfile


def extract_pdf_text(file_path):
    text = ""

    with pdfplumber.open(file_path) as pdf:
        for page in pdf.pages:
            t = page.extract_text()
            if t:
                text += t + "\n"

    return text


def extract_docx_text(file_path):
    doc = Document(file_path)
    return "\n".join([p.text for p in doc.paragraphs])


# 🔥 NEW SAFE HANDLER
def parse_document(upload_file):
    suffix = upload_file.filename.split(".")[-1].lower()

    with tempfile.NamedTemporaryFile(delete=False, suffix="." + suffix) as tmp:
        tmp.write(upload_file.file.read())
        tmp_path = tmp.name

    if suffix == "pdf":
        return extract_pdf_text(tmp_path)

    elif suffix == "docx":
        return extract_docx_text(tmp_path)

    else:
        raise Exception("Only PDF or DOCX supported")