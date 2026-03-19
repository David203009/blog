from pydantic import BaseModel

class PostCreate(BaseModel):
    title: str
    content: str
    slug: str
    coverage_image_url: str | None = None
    author_id: int
    category_id: int | None = None

class UpdatePost(BaseModel):
    title: str | None = None
    content: str | None = None
    slug: str | None = None
    coverage_image_url: str | None = None
    status: int | None = None
    category_id: int | None = None
    published_at: int | None = None

class PostResponse(BaseModel):
    id: int
    title: str
    content: str
    slug: str
    coverage_image_url: str | None = None
    status: int
    views_count: int
    author_id: int
    category_id: int | None = None
    published_at: int | None = None