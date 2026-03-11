from fastapi import APIRouter, Depends
from src.domain.schemas.post_schema import PostResponse, PostCreate
from sqlalchemy.ext.asyncio import AsyncSession
from src.core.database import get_db

from src.service.post_service import get_posts, get_post_by_user_id, create_post

router = APIRouter(tags=["Posts"])

@router.get("/post", response_model=list[PostResponse])
async def get(db: AsyncSession = Depends(get_db)):
    return await get_posts(db)

@router.get("/post/{user_id}", response_model=list[PostResponse])
async def get_by_user_id(user_id: int, db: AsyncSession = Depends(get_db)):
    return await get_post_by_user_id(user_id, db)

@router.post("/post", response_model=PostResponse)
async def post(post: PostCreate, db: AsyncSession = Depends(get_db)):
    return await create_post(post, db)