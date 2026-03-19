from fastapi import APIRouter, Depends
from src.domain.schemas.user_schema import UserResponse, UserCreate
from sqlalchemy.ext.asyncio import AsyncSession
from src.core.database import get_db
from src.dependencies.auth import get_current_user

from src.service.user_service import get_users, get_user_by_id, create_user, update_user, delete_user

router = APIRouter(tags=["Users"])

@router.get("/users", response_model=list[UserResponse], dependencies=[Depends(get_current_user)])
async def read_users(db: AsyncSession = Depends(get_db)):
    return await get_users(db)

@router.get("/user/{user_id}", response_model=UserResponse, dependencies=[Depends(get_current_user)])
async def read_user(user_id: int, db: AsyncSession = Depends(get_db)):
    return await get_user_by_id(user_id, db)

@router.post("/user", response_model=UserResponse)
async def create_user_endpoint(user: UserCreate, db: AsyncSession = Depends(get_db)):
    return await create_user(user, db)

@router.put("/user/{user_id}", response_model=UserResponse, dependencies=[Depends(get_current_user)])
async def update_user_endpoint(user_id: int, user: UserCreate, db: AsyncSession = Depends(get_db)):
    return await update_user(user_id, user, db)

@router.delete("/user/{user_id}", response_model=UserResponse, dependencies=[Depends(get_current_user)])
async def delete_user_endpoint(user_id: int, db: AsyncSession = Depends(get_db)):
    return await delete_user(user_id, db)
