from sqlalchemy import select
from src.domain.models.user_model import User
from src.core.security import verify_password, create_access_token
from fastapi import HTTPException


async def login(data, db):
    res = await db.execute(select(User).where(User.email == data.email))
    user = res.scalar_one_or_none()

    if not user or not verify_password(data.password, user.password_hash):
        raise HTTPException(status_code=400, detail="Invalid credentials")
    
    if not user.is_active:
        raise HTTPException(status_code=400, detail="Inactive user")
    
    token = create_access_token({"sub": str(user.id), "email": user.email})

    return {"access_token": token}

