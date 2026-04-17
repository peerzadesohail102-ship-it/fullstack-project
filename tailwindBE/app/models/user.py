from sqlalchemy import Column, Integer, String,DateTime
from app.core.database import Base
from datetime import datetime

class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    fname = Column(String(100))
    email = Column(String(100), unique=True, index=True)
    mobile = Column(String(20))
    role = Column(String(50))
    password = Column(String(200))
    created_at = Column(DateTime, default=datetime.utcnow)
    created_by = Column(String(100))
    updated_at = Column(DateTime, nullable=True)
    updated_by = Column(String(100), nullable=True)