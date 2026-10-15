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

def upload_to_gcs(file_content: bytes, filename: str) -> str:
    """Upload file to Google Cloud Storage and return public URL"""
    try:
        from google.cloud import storage
        
        # Initialize GCS client
        client = storage.Client()
        bucket = client.bucket(GCS_BUCKET_NAME)
        
        # Create blob
        blob = bucket.blob(f"uploads/{filename}")
        
        # Set content type
        content_type = "image/jpeg"
        if filename.endswith(".png"):
            content_type = "image/png"
        elif filename.endswith(".gif"):
            content_type = "image/gif"
        elif filename.endswith(".webp"):
            content_type = "image/webp"
        
        # Upload file
        blob.upload_from_string(file_content, content_type=content_type)
        
        # Try to make blob publicly readable
        # This will work even if bucket has public access prevention enabled
        # (individual blobs can be made public even when bucket-level prevention is on)
