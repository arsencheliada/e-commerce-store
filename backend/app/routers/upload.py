from fastapi import APIRouter, UploadFile, File, HTTPException, Depends
from fastapi.responses import JSONResponse
import os
import uuid
from datetime import datetime
from app.routers.auth import verify_token

router = APIRouter()

# Configuration
UPLOAD_DIR = "uploads"  # Fallback for local development
GCS_BUCKET_NAME = os.getenv("GCS_BUCKET_NAME", "")  # Set via environment variable
USE_GCS = bool(GCS_BUCKET_NAME)  # Use GCS if bucket name is set

# Create uploads directory if it doesn't exist (for local dev fallback)
if not os.path.exists(UPLOAD_DIR):
    os.makedirs(UPLOAD_DIR)

ALLOWED_EXTENSIONS = {".jpg", ".jpeg", ".png", ".gif", ".webp"}
MAX_FILE_SIZE = 5 * 1024 * 1024  # 5MB

def allowed_file(filename):
    """Check if file extension is allowed"""
    return any(filename.lower().endswith(ext) for ext in ALLOWED_EXTENSIONS)

