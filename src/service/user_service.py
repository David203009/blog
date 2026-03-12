from src.domain.models.user_model import User
from sqlalchemy import select
from fastapi import HTTPException

from src.core.security import hash_password

async def get_users(db):
    res = await db.execute(select(User))
    return res.scalars().all()

async def get_user_by_id(user_id, db):
    res = await db.execute(select(User).where(User.id == user_id))
    user = res.scalars().first()

    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    
    return user

async def create_user(user, db):
    new_user = User(**user.model_dump())
    new_user.password_hash = hash_password(new_user.password_hash)
    db.add(new_user)
    await db.flush()
    await db.refresh(new_user)
    return new_user

async def update_user(user_id, user, db):
    res = await db.execute(select(User).where(User.id == user_id))
    existing_user = res.scalars().first()
    if not existing_user:
        raise HTTPException(status_code=404, detail="User not found and cannot be updated")
    
    for key, value in user.model_dump().items():
        setattr(existing_user, key, value)
    
    await db.flush()
    await db.refresh(existing_user)
    return existing_user

async def delete_user(user_id, db):
    res = await db.execute(select(User).where(User.id == user_id))
    existing_user = res.scalars().first()

    if not existing_user:
        raise HTTPException(status_code=404, detail="User not found and cannot be deleted")
    
    existing_user.is_active = False
    await db.flush()
    await db.refresh(existing_user)

    return existing_user