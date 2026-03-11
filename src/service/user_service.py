from src.domain.models.user_model import User
from sqlalchemy import select

async def get_users(db):
    res = await db.execute(select(User))
    return res.scalars().all()

async def get_user_by_id(user_id, db):
    res = await db.execute(select(User).where(User.id == user_id))
    return res.scalars().first()

async def create_user(user, db):
    new_user = User(**user.model_dump())
    db.add(new_user)
    await db.flush()
    await db.refresh(new_user)
    return new_user