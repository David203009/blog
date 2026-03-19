from fastapi import Depends, HTTPException
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from src.core.security import decode_access_token

bearer = HTTPBearer()

def get_current_user(credentials: HTTPAuthorizationCredentials = Depends(bearer)):
    try:
        payload = decode_access_token(credentials.credentials)
        return payload
    except Exception as e:
        raise HTTPException(status_code=401, detail=f"Invalid token or expired token: {e}")