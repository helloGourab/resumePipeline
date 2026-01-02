from pydantic import BaseModel, Field
from datetime import datetime, UTC
from typing import Optional
from .resume import ResumeSchema


class ResumeDBRecord(BaseModel):
    # Optional because they aren't known at upload time
    full_name: Optional[str] = None
    extracted_data: Optional[ResumeSchema] = None

    # Required for the pipeline
    file_path: str
    created_at: datetime = Field(default_factory=lambda: datetime.now(UTC))
    status: str = "pending"  # Initial state
    
    application_status: str = "pending"
