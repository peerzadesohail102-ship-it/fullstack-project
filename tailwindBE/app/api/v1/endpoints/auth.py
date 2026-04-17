from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.future import select
from app.schemas.user import UserCreate
from app.services.user_service import register_user
from app.core.database import get_db
from app.models.user import User 
from app.core.security import verify_password
from datetime import datetime

router = APIRouter()

@router.post("/register")
async def register(user: UserCreate, db: AsyncSession = Depends(get_db)):

    result = await register_user(db, user)

    if not result:
        raise HTTPException(status_code=400, detail="User already exists")

    return {"message": "User registered successfully"}

@router.post("/login")
async def login_user(data: dict, db: AsyncSession = Depends(get_db)):
    result = await db.execute(
        select(User).where(User.email == data.get("email"))
    )
    user = result.scalar_one_or_none()

    if not user:
        raise HTTPException(status_code=400, detail="User not found")

    # ✅ correct password check
    if not verify_password(data.get("password"), user.password):
        raise HTTPException(status_code=400, detail="Wrong password")

    return {
        "message": "Login successful",
        "user": {
            "id": user.id,
            "fname": user.fname,
            "email": user.email,
            "role": user.role,
        }
    }

# ✅ GET ALL USERS
@router.get("/users")
async def get_users(db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(User))
    users = result.scalars().all()
    return users


# ✅ DELETE USER
@router.delete("/users/{user_id}")
async def delete_user(user_id: int, db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(User).where(User.id == user_id))
    user = result.scalar_one_or_none()

    if not user:
        raise HTTPException(status_code=404, detail="User not found")

    await db.delete(user)
    await db.commit()

    return {"message": "User deleted"}


# ✅ UPDATE USER
@router.put("/users/{user_id}")
async def update_user(user_id: int, data: dict, db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(User).where(User.id == user_id))
    user = result.scalar_one_or_none()

    if not user:
        raise HTTPException(status_code=404, detail="User not found")

    user.fname = data.get("fname")
    user.email = data.get("email")
    user.mobile = data.get("mobile")
    user.role = data.get("role")
    user.updated_by = data.get("updated_by") or "system" 
    user.updated_at = datetime.utcnow()

    await db.commit()
    await db.refresh(user)

    return user