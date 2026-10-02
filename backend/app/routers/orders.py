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
