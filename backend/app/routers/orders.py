from fastapi import APIRouter, HTTPException, Depends
from pydantic import BaseModel
from typing import List, Optional
from datetime import datetime
from app.routers.auth import verify_token
from sqlalchemy.orm import Session
from app.database import get_db
from app.models import Order as OrderModel, OrderItem as OrderItemModel

router = APIRouter()

# Pydantic models
class OrderItem(BaseModel):
    product_id: str
    name: str
    price: float
    quantity: int
    subtotal: float
    image_url: Optional[str] = None

class ShippingAddress(BaseModel):
    first_name: str
    last_name: str
    address: str
    city: str
    state: str
    zip_code: str
    country: str = "USA"
    phone: str

class Order(BaseModel):
    id: str
    user_id: str
    items: List[OrderItem]
    shipping_address: Optional[ShippingAddress] = None
    subtotal: float
    tax: float
    shipping: float
    total: float
    status: str
    created_at: datetime
    updated_at: datetime

class CreateOrderRequest(BaseModel):
    shipping_address: ShippingAddress
    payment_method: str = "credit_card"

class OrderList(BaseModel):
    orders: List[Order]
    total: int

# Mock orders storage
orders_db = {}

