from fastapi import APIRouter, HTTPException, Depends
from pydantic import BaseModel
from typing import List
from sqlalchemy.orm import Session
from sqlalchemy import and_
from app.routers.auth import verify_token
from app.database import get_db, engine
from app.models import Favorite, Product, Base

router = APIRouter()

# Pydantic models
