import logging
from utils.files import save_temp_bytes
from services.db_service import insert_resume_record
from schemas.db_models import ResumeDBRecord

logger = logging.getLogger(__name__)


async def handle_resume_upload(file_bytes: bytes) -> str:
    """
    Handles the logic for the /upload endpoint.
    Saves file, creates 'pending' record, returns ID.
    """
    try:
        # 1. Save to local disk
        file_path = save_temp_bytes(file_bytes)

        # 2. Create the initial DB record (Status: pending)
        # Note: full_name and extracted_data are None/Empty initially
        db_record = ResumeDBRecord(file_path=file_path, status="pending")

        inserted_id = await insert_resume_record(db_record)
        return inserted_id
    except Exception as e:
        logger.error(f"Upload Service Error: {str(e)}", exc_info=True)
        raise e
