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
class FavoriteResponse(BaseModel):
    product_id: str
    created_at: str

class FavoriteProductResponse(BaseModel):
    id: str
    name: str
    description: str
    price: float
    currency: str
    category: str
    image_url: str
    stock: int
    rating: float = None
    review_count: int = None

class FavoriteListResponse(BaseModel):
    favorites: List[FavoriteProductResponse]

