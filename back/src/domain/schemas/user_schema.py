from pydantic import BaseModel, EmailStr, Field

class UserCreate(BaseModel):
    username: str
    email: EmailStr
    password_hash: str
    name: str | None = None
    last_name: str | None = None
    avatar_url: str | None = None

class UpdateUser(BaseModel):
    username: str | None = None
    email: EmailStr | None = None
    password_hash: str | None = None
    name: str | None = None
    last_name: str | None = None
    avatar_url: str | None = None
    is_active: int | None = None
    is_admin: int | None = None

class UserResponse(BaseModel):
    id: int
    username: str
    email: EmailStr
    name: str | None = None
    last_name: str | None = None
    avatar_url: str | None = None
    is_active: int
    is_admin: int