from core.database import MongoDB
from schemas.db_models import ResumeDBRecord
from bson import ObjectId


async def insert_resume_record(record: ResumeDBRecord):
    db = await MongoDB.get_db()
    collection = db["resumes"]

    # model_dump() is correct for Pydantic v2
    data = record.model_dump()

    result = await collection.insert_one(data)
    return str(result.inserted_id)


async def fetch_pending_applications(limit: int = 100, skip: int = 0):
    """
    Fetches resumes that are fully processed (completed) but haven't
    received an HR decision yet (application_status is pending).
    """
    db = await MongoDB.get_db()
    collection = db["resumes"]

    # Filter for completed processing AND unhandled application decision
    query = {"status": "completed", "application_status": "pending"}

    cursor = collection.find(query).sort("created_at", -1).skip(skip).limit(limit)

    resumes = await cursor.to_list(length=limit)

    for r in resumes:
        r["id"] = str(r.pop("_id"))

    return resumes


async def accept_application(resume_id: str):
    """Updates application_status to accepted for a given resume ID."""
    db = await MongoDB.get_db()
    collection = db["resumes"]

    result = await collection.update_one(
        {"_id": ObjectId(resume_id)}, {"$set": {"application_status": "accepted"}}
    )
    return result.modified_count > 0


async def reject_application(resume_id: str):
    """Updates application_status to rejected for a given resume ID."""
    db = await MongoDB.get_db()
    collection = db["resumes"]

    result = await collection.update_one(
        {"_id": ObjectId(resume_id)}, {"$set": {"application_status": "rejected"}}
    )
    return result.modified_count > 0
