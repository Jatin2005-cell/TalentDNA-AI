import os
import json

from fastapi import APIRouter, UploadFile, File, Form

from app.services.parser import extract_pdf_text, extract_docx_text
from app.services.gemini_service import analyze_job_description
from app.services.candidate_service import load_candidates
from app.services.ranking_engine import rank_candidates

router = APIRouter()

UPLOAD_DIR = "uploads"
os.makedirs(UPLOAD_DIR, exist_ok=True)


# -------------------------------
# Upload & Analyze Job Description
# -------------------------------

@router.post("/upload-job")
async def upload_job(
    file: UploadFile = File(None),
    job_text: str = Form(None)
):

    text = ""

    if job_text:
        text = job_text

    elif file:

        file_path = os.path.join(UPLOAD_DIR, file.filename)

        with open(file_path, "wb") as f:
            f.write(await file.read())

        if file.filename.endswith(".pdf"):
            text = extract_pdf_text(file_path)

        elif file.filename.endswith(".docx"):
            text = extract_docx_text(file_path)

        else:
            return {
                "error": "Only PDF and DOCX supported."
            }

    else:
        return {
            "error": "No Job Description Provided"
        }

    result = analyze_job_description(text)

    try:

        result = result.replace("```json", "").replace("```", "")

        return json.loads(result)

    except Exception:

        return {
            "raw_response": result
        }


# -------------------------------
# Rank Candidates
# -------------------------------

@router.post("/rank-candidates")
async def rank_candidates_api(
    csv_file: UploadFile = File(...),
    job_data: str = Form(...)
):

    csv_path = os.path.join(UPLOAD_DIR, csv_file.filename)

    with open(csv_path, "wb") as f:
        f.write(await csv_file.read())

    candidates = load_candidates(csv_path)

    job = json.loads(job_data)

    ranked = rank_candidates(candidates, job)

    return {
        "total_candidates": len(ranked),
        "top_candidates": ranked
    }