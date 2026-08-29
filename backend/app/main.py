from fastapi import FastAPI, HTTPException, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.middleware.trustedhost import TrustedHostMiddleware
from fastapi.staticfiles import StaticFiles
from contextlib import asynccontextmanager
from starlette.middleware.base import BaseHTTPMiddleware
from starlette.responses import Response
import uvicorn
import os

# CRITICAL: Import settings with error handling - don't block if it fails
try:
    from app.config import settings
except Exception as e:
    print(f"⚠️ Warning: Could not import settings: {e}", flush=True)
    # Create minimal settings
