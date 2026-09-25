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

def get_user_cart(user_id: str):
    if user_id not in carts_db:
        carts_db[user_id] = {"items": {}, "total_items": 0, "subtotal": 0}
    
    # Calculate totals
    cart = carts_db[user_id]
    cart["total_items"] = sum(item["quantity"] for item in cart["items"].values())
    cart["subtotal"] = sum(item["subtotal"] for item in cart["items"].values())
    
    return cart

