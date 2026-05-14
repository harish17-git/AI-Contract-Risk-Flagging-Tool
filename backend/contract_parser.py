import pdfplumber
from docx import Document

def extract_pdf_text(filepath):

    text = ""

    with pdfplumber.open(filepath) as pdf:
        for page in pdf.pages:
            extracted = page.extract_text()

            if extracted:
                text += extracted + "\n"

    return text


def extract_docx_text(filepath):

    doc = Document(filepath)

    text = "\n".join([para.text for para in doc.paragraphs])

    return text


def extract_text(filepath):

    if filepath.endswith(".pdf"):
        return extract_pdf_text(filepath)

    elif filepath.endswith(".docx"):
        return extract_docx_text(filepath)

    return ""