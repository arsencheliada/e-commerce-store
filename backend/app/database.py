from sqlalchemy import create_engine, text
from sqlalchemy.orm import sessionmaker
from app.models import Base
import os

# Database URL
DATABASE_URL = os.getenv("DATABASE_URL", "postgresql://postgres:password@postgres:5432/ecommerce")

# Create engine with connection pool settings for Cloud Run
# Use echo=False to avoid logging all SQL queries
# Set pool_pre_ping to verify connections before using
# IMPORTANT: Don't connect immediately - use pool_pre_ping to verify on first use
try:
    engine = create_engine(
        DATABASE_URL,
        pool_pre_ping=True,  # Verify connections before using
        pool_recycle=300,    # Recycle connections after 5 minutes
        connect_args={"connect_timeout": 5},  # 5 second connection timeout (reduced from 10)
        echo=False,  # Don't echo SQL queries
        pool_size=5,  # Limit pool size
        max_overflow=10  # Limit overflow connections
    )
    print("✅ Database engine created (connection will be tested on first use)", flush=True)
except Exception as e:
    print(f"⚠️ Warning: Could not create database engine: {e}", flush=True)
    engine = None

# Create session factory (only if engine exists)
if engine:
    SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
else:
    SessionLocal = None

def get_db():
    """Dependency to get database session"""
    if engine is None:
        error_msg = "Database not configured. Please set DATABASE_URL environment variable."
        print(f"❌ {error_msg}", flush=True)
        raise Exception(error_msg)
    
    try:
        db = SessionLocal()
        # Test the connection
        db.execute(text("SELECT 1"))
    except Exception as e:
        error_msg = f"Database connection failed: {str(e)}"
        print(f"❌ {error_msg}", flush=True)
        import traceback
        traceback.print_exc()
        raise Exception(error_msg)
    
    try:
        yield db
    except Exception as e:
        print(f"❌ Database session error: {str(e)}", flush=True)
        db.rollback()
        raise
    finally:
        db.close()

def create_tables():
    """Create all tables"""
    if engine is None:
        print("⚠️ Warning: Database engine not available, skipping table creation", flush=True)
        return
    try:
        Base.metadata.create_all(bind=engine)
        print("✅ Database tables created successfully", flush=True)
    except Exception as e:
        print(f"⚠️ Warning: Could not create tables: {e}", flush=True)
        # Don't raise - allow app to start without database

