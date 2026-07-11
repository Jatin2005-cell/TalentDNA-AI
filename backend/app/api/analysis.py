from fastapi import APIRouter, UploadFile, File, Form, HTTPException

from app.services.candidate_service import (
    load_candidates,
    process_candidates,
)
from app.services.parser import parse_document

router = APIRouter()


@router.post("/analyze")
async def analyze(
    job_description: str = Form(None),
    job_file: UploadFile = File(None),
    file: UploadFile = File(...)
):
    try:

        # -----------------------
        # Read Job Description
        # -----------------------

        if job_description and job_description.strip():
            job_text = job_description.strip()

        elif job_file:
            job_text = parse_document(job_file)

        else:
            raise HTTPException(
                status_code=400,
                detail="Job Description missing."
            )

        # -----------------------
        # Load CSV
        # -----------------------

        candidates_df = load_candidates(file.file)

        # -----------------------
        # Process Pipeline
        # -----------------------

        result = process_candidates(job_text, candidates_df)

        return {
            "success": True,
            "job_analysis": result["job_analysis"],
            "total_candidates": result["total_candidates"],
            "ranked_candidates": result["ranked_candidates"]
        }

    except Exception as e:

        print("ANALYZE CRASH:", e)

        return {
            "success": False,
            "error": str(e)
        }