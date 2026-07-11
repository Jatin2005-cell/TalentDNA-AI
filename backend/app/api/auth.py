import json
import os
from app.utils.password import verify_password

from fastapi import APIRouter, HTTPException

from app.schemas.user import UserSignup
from app.utils.password import hash_password
from fastapi import HTTPException
from pydantic import BaseModel
from app.utils.jwt_handler import create_access_token


router = APIRouter()

USERS_FILE = "app/data/users.json"


@router.post("/signup")
def signup(user: UserSignup):

    if not os.path.exists(USERS_FILE):
        with open(USERS_FILE, "w") as f:
            json.dump([], f)

    with open(USERS_FILE, "r") as f:
        users = json.load(f)

    for existing in users:
        if existing["email"] == user.email:
            raise HTTPException(
                status_code=400,
                detail="Email already exists."
            )

    users.append({
    "name": user.name,
    "email": user.email,
    "password": hash_password(user.password)
})

    with open(USERS_FILE, "w") as f:
        json.dump(users, f, indent=4)

    return {
        "message": "User registered successfully."
    }




class UserLogin(BaseModel):
    email: str
    password: str


@router.post("/login")
def login(user: UserLogin):

    with open(USERS_FILE, "r") as f:
        users = json.load(f)

    for existing in users:

        if existing["email"] == user.email:

            if verify_password(
                user.password,
                existing["password"]
            ):

                token = create_access_token(
                    {
                        "email": existing["email"]
                    }
                )

                return {
                    "message": "Login Successful",
                    "token": token,
                    "user": {
                        "name": existing["name"],
                        "email": existing["email"]
                    }
                }

            raise HTTPException(
                status_code=401,
                detail="Invalid Password"
            )

    raise HTTPException(
        status_code=404,
        detail="User not found"
    )