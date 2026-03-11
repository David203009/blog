from src.domain.models.post_model import Post
from sqlalchemy import select


async def get_posts(db):
    res = await db.execute(select(Post))
    return res.scalars().all()

async def get_post_by_user_id(user_id, db):
    res = await db.execute(select(Post).where(Post.author_id == user_id))
    return res.scalars().all()

async def create_post(post, db):
    new_post = Post(**post.model_dump())
    db.add(new_post)
    await db.flush()
    await db.refresh(new_post)
    return new_post