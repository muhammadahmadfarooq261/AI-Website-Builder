from fastapi import APIRouter
from app.models.user import User
from app.database import db

router = APIRouter()

@router.post("/signup")
def signup(user: User):
    if db.users.find_one({"email": user.email}):
        return {"message": "User already exists"}

    db.users.insert_one(user.dict())

    return {"message": "Signup successful"}