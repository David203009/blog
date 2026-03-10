from fastapi import APIRouter

router = APIRouter(tags=["User"])

@router.get("/users")
def get_users():
    return {"message": "This is the users route!"}