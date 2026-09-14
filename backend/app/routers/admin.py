from fastapi import APIRouter, HTTPException, Depends, Request
from pydantic import BaseModel
from typing import List, Optional
from datetime import datetime
import uuid
from passlib.context import CryptContext
from app.routers.auth import verify_token
from sqlalchemy.orm import Session
from app.database import get_db
from app.models import Order as OrderModel, OrderItem as OrderItemModel, Product as ProductModel, User as UserModel

router = APIRouter()

# Pydantic models
class ProductCreate(BaseModel):
    name: str
    description: str
    price: float
    category: str
    image_url: str
    stock: int

class ProductUpdate(BaseModel):
    name: Optional[str] = None
    description: Optional[str] = None
    price: Optional[float] = None
    category: Optional[str] = None
    image_url: Optional[str] = None
    stock: Optional[int] = None

class OrderStatusUpdate(BaseModel):
    status: str

class AdminStats(BaseModel):
    total_products: int
    total_orders: int
    total_revenue: float
    pending_orders: int
    low_stock_products: int

# Import real product data
from app.routers.products import mock_products
from app.routers.orders import orders_db

# Initialize admin data with real products
admin_products = mock_products.copy()

def check_admin_role(user_id: str, db: Session) -> bool:
    """Check if user has admin role"""
    user = db.query(UserModel).filter(UserModel.id == user_id).first()
    return user and user.role == "admin"

# Import the shared normalization function from products router
from app.routers.products import _normalize_image_url

