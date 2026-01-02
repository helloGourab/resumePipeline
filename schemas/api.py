# schemas\api.py
from fastapi import Form, File, UploadFile
from pydantic import BaseModel
from typing import Optional


class ResumeRequest(BaseModel):
    """
    Schema for the incoming multipart/form-data request.
    """

    # We can add other form fields here if needed
    notes: Optional[str] = Form(None)

    @classmethod
    def as_form(cls, file: UploadFile = File(...), notes: Optional[str] = Form(None)):
        return cls(notes=notes)
