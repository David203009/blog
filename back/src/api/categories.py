from fastapi import APIRouter, Depends
from src.domain.schemas.category_schema import CategoryResponse, CategoryCreate
from sqlalchemy.ext.asyncio import AsyncSession
from src.core.database import get_db

from src.service.category_service import get_categories, create_category, update_category, delete_category

router = APIRouter(tags=["Categories"])

@router.get("/categories", response_model=list[CategoryResponse])
async def read_categories(db: AsyncSession = Depends(get_db)):
    return await get_categories(db)

@router.post("/category", response_model=CategoryResponse)
async def create_category_endpoint(category: CategoryCreate, db: AsyncSession = Depends(get_db)):
    return await create_category(category, db)

@router.put("/category/{category_id}", response_model=CategoryResponse)
async def update_category_endpoint(category_id: int, category: CategoryCreate, db: AsyncSession = Depends(get_db)):
    return await update_category(category_id, category, db)

@router.delete("/category/{category_id}", response_model=CategoryResponse)
async def delete_category_endpoint(category_id: int, db: AsyncSession = Depends(get_db)):
    return await delete_category(category_id, db)
    