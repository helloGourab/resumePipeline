# main.py
import asyncio
import logging
from contextlib import asynccontextmanager
from fastapi import FastAPI, UploadFile, File, HTTPException, Query
from fastapi.middleware.cors import CORSMiddleware

from services.upload_service import handle_resume_upload
from services.worker import start_resume_processor
from services.db_service import (
    fetch_pending_applications,
    accept_application,
    reject_application,
)
from core.database import MongoDB

logger = logging.getLogger(__name__)


@asynccontextmanager
async def lifespan(app: FastAPI):
    # Start the background polling worker
    worker_task = asyncio.create_task(start_resume_processor())
    yield
    # Shutdown logic
    worker_task.cancel()
    await MongoDB.close_db()


app = FastAPI(lifespan=lifespan)

# --- CORS CONFIGURATION ---
origins = [
    "http://localhost:5173",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
# --------------------------


@app.on_event("shutdown")
async def shutdown_db_client():
    await MongoDB.close_db()


@app.post("/upload")
async def upload_resume(file: UploadFile = File(...)):
    if not file.filename.lower().endswith(".pdf"):
        raise HTTPException(status_code=400, detail="Only PDFs are supported.")

    try:
        content = await file.read()
        # Service handles saving file and DB entry
        inserted_id = await handle_resume_upload(content)

        return {
            "status": "success",
            "message": "Resume queued for processing.",
            "id": inserted_id,
        }
    except Exception as e:
        logger.error(f"Error in upload_resume: {e}")
        raise HTTPException(
            status_code=500, detail="Failed to initiate upload pipeline."
        )


@app.get("/resumes")
async def get_resumes(
    limit: int = Query(default=10, le=100), skip: int = Query(default=0, ge=0)
):
    try:
        # Now only returns finalized AI extractions
        resumes = await fetch_pending_applications(limit=limit, skip=skip)
        return {"status": "success", "count": len(resumes), "data": resumes}
    except Exception as e:
        logger.error(f"Error in get_resumes: {e}")
        raise HTTPException(
            status_code=500, detail="Could not fetch candidate records."
        )


@app.post("/resumes/{resume_id}/accept")
async def accept_resume(resume_id: str):
    """Marks a specific resume as accepted."""
    try:
        success = await accept_application(resume_id)
        if not success:
            raise HTTPException(
                status_code=404, detail="Resume not found or already processed."
            )

        return {"status": "success", "message": f"Application {resume_id} accepted."}
    except Exception as e:
        logger.error(f"Error in accept_resume: {e}")
        raise HTTPException(status_code=500, detail="Internal server error.")


@app.post("/resumes/{resume_id}/reject")
async def reject_resume(resume_id: str):
    """Marks a specific resume as rejected."""
    try:
        success = await reject_application(resume_id)
        if not success:
            raise HTTPException(
                status_code=404, detail="Resume not found or already processed."
            )

        return {"status": "success", "message": f"Application {resume_id} rejected."}
    except Exception as e:
        logger.error(f"Error in reject_resume: {e}")
        raise HTTPException(status_code=500, detail="Internal server error.")
