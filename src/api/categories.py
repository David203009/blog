from fastapi import APIRouter, Depends
from src.domain.schemas.category_schema import CategoryResponse, CategoryCreate
from sqlalchemy.ext.asyncio import AsyncSession
from src.core.database import get_db

from src.service.category_service import get_categories, create_category

router = APIRouter(tags=["Categories"])

@router.get("/categories", response_model=list[CategoryResponse])
async def read_categories(db: AsyncSession = Depends(get_db)):
    return await get_categories(db)

@router.post("/categories", response_model=CategoryResponse)
async def create_category_endpoint(category: CategoryCreate, db: AsyncSession = Depends(get_db)):
    return await create_category(category, db)