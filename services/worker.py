import asyncio
import logging
from services.db_service import MongoDB
from .resume_service import process_and_update_resume

# Use the same logger name as your app or a dedicated worker logger
logger = logging.getLogger("worker")
logging.basicConfig(level=logging.INFO)


async def start_resume_processor():
    """
    Infinite loop that polls MongoDB for pending resumes.
    """
    db = await MongoDB.get_db()
    collection = db["resumes"]

    logger.info("Worker status: ACTIVE - Polling for pending resumes...")

    while True:
        try:
            # Atomic update: find a pending doc and mark it as processing
            job = await collection.find_one_and_update(
                {"status": "pending"},
                {"$set": {"status": "processing"}},
                sort=[("created_at", 1)],
                return_document=True,
            )

            if job:
                resume_id = str(job["_id"])
                file_path = job["file_path"]

                logger.info(f"JOB START: Processing resume ID {resume_id}")

                # We await here so the worker processes one by one.
                # If you want parallel processing, you'd spawn another task.
                await process_and_update_resume(resume_id, file_path)

                logger.info(
                    f"JOB FINISHED: Resume ID {resume_id} processed successfully"
                )
            else:
                # Idle state
                await asyncio.sleep(5)

        except Exception as e:
            logger.error(f"WORKER CRITICAL ERROR: {e}", exc_info=True)
            await asyncio.sleep(10)
