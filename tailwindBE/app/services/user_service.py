from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.future import select
from datetime import datetime

from app.models.user import User
from app.schemas.user import UserCreate
from app.core.security import hash_password

async def register_user(db: AsyncSession, user: UserCreate):

    result = await db.execute(select(User).where(User.email == user.email))
    existing = result.scalar_one_or_none()

    if existing:
        return None

    new_user = User(
        fname=user.fname,
        email=user.email,
        mobile=user.mobile,
        role=user.role,
        password=hash_password(user.password),
        created_by=user.created_by or user.fname, 
        created_at=datetime.utcnow()
    )

    db.add(new_user)
    await db.commit()
    await db.refresh(new_user)

    return new_user