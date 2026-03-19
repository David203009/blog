from pydantic import BaseModel

class CategoryCreate(BaseModel):
    name: str
    slug: str
    description: str | None = None

class UpdateCategory(BaseModel):
    name: str | None = None
    slug: str | None = None
    description: str | None = None

class CategoryResponse(BaseModel):
    id: int
    name: str
    slug: str
    description: str | None = None