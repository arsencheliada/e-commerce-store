from fastapi import APIRouter, HTTPException, Depends
from pydantic import BaseModel
from typing import List
from app.routers.auth import verify_token
from app.database import get_db
from app.models import Product
from sqlalchemy.orm import Session

router = APIRouter()

# Pydantic models
