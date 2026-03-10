from fastapi import FastAPI
from src.routes.user import router as user_router

app = FastAPI(title="Blog Api", version="1.0.0", description="A simple blog API built with FastAPI")

app.include_router(user_router, prefix="/api/v1")