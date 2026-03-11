from src.domain.models.category_model import Category
from sqlalchemy import select

async def get_categories(db):
    res = await db.execute(select(Category))
    return res.scalars().all()

async def create_category(category, db):
    new_category = Category(**category.model_dump())
    db.add(new_category)
    await db.flush()
    await db.refresh(new_category)
    return new_category