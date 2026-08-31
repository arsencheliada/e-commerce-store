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
    class MinimalSettings:
        allowed_origins = ["*"]
        host = "0.0.0.0"
        port = int(os.getenv("PORT", "8080"))
        debug = False
    settings = MinimalSettings()

# CRITICAL: Import database with error handling - don't block if it fails
try:
    from app.database import init_db
except Exception as e:
    print(f"⚠️ Warning: Could not import database: {e}", flush=True)
    init_db = None

# Import routers individually with error handling - so one failure doesn't break all
# CRITICAL: Ensure dependencies are available first
routers = {}
router_names = ['auth', 'products', 'cart', 'orders', 'admin', 'upload', 'favorites']

# Ensure critical dependencies exist before importing routers
try:
    from app.database import get_db
    print("✅ Database dependency available", flush=True)
except Exception as e:
    print(f"⚠️ Warning: Database dependency not available: {e}", flush=True)

try:
    from app.config import JWT_CONFIG
    print("✅ JWT config available", flush=True)
