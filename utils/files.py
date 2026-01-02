# utils\files.py
import os
import uuid
from pathlib import Path

# Define a single source of truth for the upload directory
UPLOAD_DIR = Path("uploads")
UPLOAD_DIR.mkdir(exist_ok=True)


def save_temp_bytes(file_bytes: bytes, extension: str = ".pdf") -> str:
    file_id = uuid.uuid4()
    # Use the UPLOAD_DIR consistently
    file_path = UPLOAD_DIR / f"{file_id}{extension}"

    with open(file_path, "wb") as f:
        f.write(file_bytes)

    # Return as string for DB storage
    return str(file_path.absolute())


def cleanup_file(file_path: str):
    try:
        if os.path.exists(file_path):
            os.remove(file_path)
            # Log it so you know it actually happened
            print(f"CLEANUP: Deleted {file_path}")
    except Exception as e:
        # On Windows, this is common if the PDF loader is still "touching" the file
        print(f"CLEANUP ERROR: Could not delete {file_path}. Reason: {e}")
