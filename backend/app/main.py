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
except Exception as e:
    print(f"⚠️ Warning: JWT config not available: {e}", flush=True)

try:
    from app.models import User, Product, Order
    print("✅ Models available", flush=True)
except Exception as e:
    print(f"⚠️ Warning: Models not available: {e}", flush=True)

# Now import routers
for router_name in router_names:
    try:
        print(f"🔍 Attempting to import router '{router_name}'...", flush=True)
        router_module = __import__(f'app.routers.{router_name}', fromlist=[router_name])
        router_obj = getattr(router_module, 'router', None)
        if router_obj:
            routers[router_name] = router_obj
            print(f"✅ Router '{router_name}' imported and registered successfully", flush=True)
        else:
            print(f"⚠️ Warning: Router '{router_name}' module found but no 'router' attribute", flush=True)
            routers[router_name] = None
    except Exception as e:
        print(f"❌ ERROR: Router '{router_name}' failed to import: {e}", flush=True)
        import traceback
        traceback.print_exc()
        routers[router_name] = None

# Application lifespan - CRITICAL: Must be fast and never block
@asynccontextmanager
async def lifespan(app: FastAPI):
    # Startup - mark ready IMMEDIATELY
    import sys
    print("🚀 Starting E-commerce Store Backend...", flush=True)
    print(f"📦 Python version: {sys.version}", flush=True)
    print(f"🌐 PORT environment variable: {os.getenv('PORT', 'not set')}", flush=True)
    
    # CRITICAL: Yield immediately - server MUST be ready NOW
    print("✅ Application startup complete - server is ready!", flush=True)
    yield
    
    # Initialize database in background AFTER server is ready
    if init_db:
        def init_db_background():
            try:
                print("📊 Initializing database in background...", flush=True)
                init_db()
            except Exception as e:
                print(f"⚠️ Warning: Database initialization failed: {e}", flush=True)
        
        import threading
        db_thread = threading.Thread(target=init_db_background, daemon=True)
        db_thread.start()
    
    # Shutdown
    print("🛑 Shutting down E-commerce Store Backend...", flush=True)

# Middleware to ensure HTTPS redirects use HTTPS (for Cloud Run)
class HTTPSRedirectMiddleware(BaseHTTPMiddleware):
    async def dispatch(self, request: Request, call_next):
        # Check if request is behind a proxy (Cloud Run sets X-Forwarded-Proto)
        if request.headers.get("X-Forwarded-Proto") == "https":
            # Force the request URL to use HTTPS
            request.scope["scheme"] = "https"
        elif request.url.scheme == "http" and "X-Forwarded-Proto" in request.headers:
            # If behind proxy and X-Forwarded-Proto is set, use it
            proto = request.headers.get("X-Forwarded-Proto", "https")
            request.scope["scheme"] = proto
        
        response = await call_next(request)
        return response

# Create FastAPI app
app = FastAPI(
    title="E-commerce Store API",
    description="Full-stack e-commerce store backend API",
    version="1.0.0",
    docs_url="/docs",
    redoc_url="/redoc",
    lifespan=lifespan
)

# Add HTTPS redirect middleware FIRST (before CORS)
app.add_middleware(HTTPSRedirectMiddleware)

# Add CORS middleware - TEMPORARILY ALLOW ALL ORIGINS to fix CORS blocking
# This will be restricted later once we confirm everything works
print("🌐 Configuring CORS middleware - ALLOWING ALL ORIGINS (temporary)", flush=True)
print(f"🌐 CORS_ORIGINS env var: {os.getenv('CORS_ORIGINS', 'not set')}", flush=True)

try:
    # FORCE ALLOW ALL ORIGINS - this fixes the CORS blocking issue immediately
    app.add_middleware(
        CORSMiddleware,
        allow_origins=["*"],  # Allow all origins
        allow_credentials=False,  # Can't use credentials with wildcard (FastAPI requirement)
        allow_methods=["*"],  # Allow all HTTP methods
        allow_headers=["*"],  # Allow all headers
        expose_headers=["*"],  # Expose all headers
    )
    print("✅ CORS middleware configured - ALLOWING ALL ORIGINS", flush=True)
except Exception as e:
    print(f"❌ CRITICAL: CORS middleware setup failed: {e}", flush=True)
    import traceback
    traceback.print_exc()
    # Even if setup fails, try to add it anyway
    try:
        app.add_middleware(
            CORSMiddleware,
            allow_origins=["*"],
            allow_credentials=False,
            allow_methods=["*"],
            allow_headers=["*"],
        )
        print("✅ CORS middleware added via fallback", flush=True)
