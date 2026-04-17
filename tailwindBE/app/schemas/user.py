from pydantic import BaseModel
from typing import Optional
from datetime import datetime

class UserCreate(BaseModel):
    fname: str
    email: str
    mobile: str
    role: str
    password: str
    created_by: Optional[str] = None   

class UserResponse(BaseModel):
    id: int
    fname: str
    email: str
    mobile: str
    role: str

    created_by: Optional[str]
    created_at: Optional[datetime]

    updated_by: Optional[str]
    updated_at: Optional[datetime]

    class Config:
        from_attributes = True   