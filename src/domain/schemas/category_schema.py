from pydantic import BaseModel

class CategoryCreate(BaseModel):
    name: str
    slug: str
    description: str | None = None
    created_at: int
    updated_at: int

class UpdateCategory(BaseModel):
    name: str | None = None
    slug: str | None = None
    description: str | None = None
    updated_at: int | None = None

class CategoryResponse(BaseModel):
    id: int
    name: str
    slug: str
    description: str | None = None
    created_at: int
    updated_at: int | None = None