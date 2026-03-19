from src.domain.models.post_model import Post
from sqlalchemy import select
from fastapi import HTTPException


async def get_posts(db):
    res = await db.execute(select(Post))
    return res.scalars().all()

async def get_post_by_user_id(user_id, db):
    res = await db.execute(select(Post).where(Post.author_id == user_id))
    return res.scalars().all()

async def get_post_by_id(post_id, db):
    res = await db.execute(select(Post).where(Post.id == post_id))
    res_post = res.scalar_one_or_none()

    if res_post is None:
        raise HTTPException(status_code=404, detail="Post not found")

    return res_post

async def create_post(post, db):
    new_post = Post(**post.model_dump())
    db.add(new_post)
    await db.flush()
    await db.refresh(new_post)
    return new_post

async def update_post(post_id, post, db):
    res = await db.execute(select(Post).where(Post.id == post_id))
    post_to_update = res.scalar_one_or_none()
    
    if post_to_update is None:
        raise HTTPException(status_code=404, detail="Post not found and cannot be updated")
    
    for key, value in post.model_dump().items():
        setattr(post_to_update, key, value)
    
    await db.flush()
    await db.refresh(post_to_update)
    
    return post_to_update

async def change_post_status(post_id, status, db):
    res = await db.execute(select(Post).where(Post.id == post_id))
    post_to_update = res.scalar_one_or_none()
    
    if post_to_update is None:
        raise HTTPException(status_code=404, detail="Post not found and cannot be updated")
    
    post_to_update.status = status
    await db.flush()
    await db.refresh(post_to_update)
    
    return post_to_update

async def delete_post(post_id, db):
    res = await db.execute(select(Post).where(Post.id == post_id))
    post_to_delete = res.scalar_one_or_none()
    
    if post_to_delete is None:
        raise HTTPException(status_code=404, detail="Post not found and cannot be deleted")
    
    post_to_delete.status = 3 # Archived
    await db.flush()
    await db.refresh(post_to_delete)
    
    return post_to_delete