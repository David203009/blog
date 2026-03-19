from fastapi import APIRouter, Depends
from src.domain.schemas.post_schema import PostResponse, PostCreate
from sqlalchemy.ext.asyncio import AsyncSession
from src.core.database import get_db
from src.dependencies.auth import get_current_user

from src.service.post_service import get_posts, get_post_by_user_id, create_post, update_post, delete_post, change_post_status, get_post_by_id

router = APIRouter(tags=["Posts"])

@router.get("/posts", response_model=list[PostResponse])
async def get(db: AsyncSession = Depends(get_db)):
    return await get_posts(db)

@router.get("/post/user/{user_id}", response_model=list[PostResponse])
async def get_by_user_id(user_id: int, db: AsyncSession = Depends(get_db)):
    return await get_post_by_user_id(user_id, db)

@router.get("/post/{post_id}", response_model=PostResponse)
async def get_by_id(post_id: int, db: AsyncSession = Depends(get_db)):
    return await get_post_by_id(post_id, db)

@router.post("/post", response_model=PostResponse, dependencies=[Depends(get_current_user)])
async def post(post: PostCreate, db: AsyncSession = Depends(get_db)):
    return await create_post(post, db)

@router.put("/post/{post_id}", response_model=PostResponse, dependencies=[Depends(get_current_user)])
async def put(post_id: int, post: PostCreate, db: AsyncSession = Depends(get_db)):
    return await update_post(post_id, post, db)

@router.patch("/post/{post_id}/status", response_model=PostResponse, dependencies=[Depends(get_current_user)])
async def change_status(post_id: int, status: int, db: AsyncSession = Depends(get_db)):
    return await change_post_status(post_id, status, db)

@router.delete("/post/{post_id}", response_model=PostResponse, dependencies=[Depends(get_current_user)])
async def delete(post_id: int, db: AsyncSession = Depends(get_db)):
    return await delete_post(post_id, db)
    