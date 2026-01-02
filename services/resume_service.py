# services\resume_service.py

import logging
from utils.files import cleanup_file
from utils.loaders import load_pdf_content_async
from core.gemini import GeminiClient
from schemas.resume import ResumeSchema
from core.database import MongoDB
from bson import ObjectId
from prompts.resume_prompts import RESUME_EXTRACTION_PROMPT

logger = logging.getLogger(__name__)


async def process_and_update_resume(resume_id: str, file_path: str):
    """
    The worker calls this to do the actual LLM heavy lifting.
    """
    try:
        # 1. Extract Text
        text = await load_pdf_content_async(file_path)

        # 2. Call Gemini
        llm = GeminiClient.get()
        structured_llm = llm.with_structured_output(ResumeSchema)
        prompt = RESUME_EXTRACTION_PROMPT.format(resume_text=text)
        extracted_data = await structured_llm.ainvoke(prompt)

        # 3. Update MongoDB with results and set status to completed
        db = await MongoDB.get_db()
        await db["resumes"].update_one(
            {"_id": ObjectId(resume_id)},
            {
                "$set": {
                    "full_name": extracted_data.full_name or "Unknown",
                    "extracted_data": extracted_data.model_dump(),
                    "status": "completed",
                }
            },
        )
        print(f"Successfully processed {resume_id}")

    except Exception as e:
        logger.error(f"Failed to process {resume_id}: {e}")
        db = await MongoDB.get_db()
        await db["resumes"].update_one(
            {"_id": ObjectId(resume_id)}, {"$set": {"status": "failed"}}
        )
    finally:
        # Cleanup file after processing (as requested)
        cleanup_file(file_path)
