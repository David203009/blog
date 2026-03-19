from src.domain.models.category_model import Category
from sqlalchemy import select
from fastapi import HTTPException

async def get_categories(db):
    res = await db.execute(select(Category))
    
    return res.scalars().all()

async def create_category(category, db):
    new_category = Category(**category.model_dump())
    db.add(new_category)
    await db.flush()
    await db.refresh(new_category)
    
    return new_category

async def update_category(category_id, category, db):
    res = await db.execute(select(Category).where(Category.id == category_id))
    category_to_update = res.scalar_one_or_none()
    
    if category_to_update is None:
        raise HTTPException(status_code=404, detail="Category not found and cannot be updated")
    
    for key, value in category.model_dump().items():
        setattr(category_to_update, key, value)
    
    await db.flush()
    await db.refresh(category_to_update)
    
    return category_to_update

async def delete_category(category_id, db):
    res = await db.execute(select(Category).where(Category.id == category_id))
    category_to_delete = res.scalar_one_or_none()
    
    if category_to_delete is None:
        raise HTTPException(status_code=404, detail="Category not found and cannot be deleted")
    
    await db.delete(category_to_delete)
    await db.flush()
    
    return category_to_delete
