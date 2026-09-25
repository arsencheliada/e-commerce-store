from fastapi import APIRouter, HTTPException, Depends
from pydantic import BaseModel
from typing import List
from app.routers.auth import verify_token
from app.database import get_db
from app.models import Product
from sqlalchemy.orm import Session

router = APIRouter()

# Pydantic models
class CartItem(BaseModel):
    product_id: str
    name: str
    price: float
    quantity: int
    subtotal: float
    image_url: str = None

class CartResponse(BaseModel):
    items: List[CartItem]
    total_items: int
    subtotal: float
    tax: float
    shipping: float
    total: float

class AddToCartRequest(BaseModel):
    product_id: str
    quantity: int = 1

class UpdateCartItemRequest(BaseModel):
    quantity: int

# Mock cart storage
carts_db = {}

