from fastapi import APIRouter, Depends
from src.domain.schemas.auth_schema import LoginRequest, TokenResponse
from src.service.auth_service import login
from src.core.database import get_db

router = APIRouter(prefix="/auth", tags=["auth"])

@router.post("/login", response_model=TokenResponse)
async def login_endpoint(data: LoginRequest, db=Depends(get_db)):
    return await login(data, db)