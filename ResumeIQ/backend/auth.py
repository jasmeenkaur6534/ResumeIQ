import hashlib
import hmac
import os
import secrets
import time
from typing import Optional

import jwt
from dotenv import load_dotenv

from db import get_user_by_id

load_dotenv()

SECRET = os.getenv("JWT_SECRET", "dev-only-secret-change-me-before-you-deploy-0123456789")
TOKEN_LIFETIME = 7 * 24 * 60 * 60

def hash_password(password: str) -> str:
    salt = secrets.token_hex(16)
    digest = hashlib.pbkdf2_hmac("sha256", password.encode(), bytes.fromhex(salt), 200_000).hex()
    return f"{salt}${digest}"

def verify_password(password: str, stored: str) -> bool:
    try:
        salt, digest = stored.split("$")
    except ValueError:
        return False
    check = hashlib.pbkdf2_hmac("sha256", password.encode(), bytes.fromhex(salt), 200_000).hex()
    return hmac.compare_digest(check, digest)

def create_token(user_id: int) -> str:
    payload = {"sub": str(user_id), "exp": int(time.time()) + TOKEN_LIFETIME}
    return jwt.encode(payload, SECRET, algorithm="HS256")

def user_from_header(authorization: Optional[str]) -> Optional[dict]:
    if not authorization or not authorization.startswith("Bearer "):
        return None
    token = authorization[7:]
    try:
        payload = jwt.decode(token, SECRET, algorithms=["HS256"])
        return get_user_by_id(int(payload["sub"]))
    except (jwt.PyJWTError, KeyError, ValueError):
        return None

def public_user(user: dict) -> dict:
    return {"id": user["id"], "name": user["name"], "email": user["email"]}
