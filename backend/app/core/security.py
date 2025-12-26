"""
Security utilities for password hashing and JWT tokens
"""
from datetime import datetime, timedelta
from typing import Optional
from jose import JWTError, jwt
import bcrypt
from app.core.config import settings

# Bcrypt configuration
BCRYPT_ROUNDS = 12  # Production recommended: 12-14

def get_password_hash(password: str) -> str:
    """
    Hash a password using bcrypt.
    
    Bcrypt has a strict 72-byte limit. This function:
    1. Validates password is not None/empty
    2. Ensures password is <= 72 bytes
    3. Hashes using bcrypt with configured rounds
    
    Args:
        password: Plain text password (must be <= 72 bytes)
    
    Returns:
        Hashed password string (bcrypt format)
    
    Raises:
        ValueError: If password is None, empty, or > 72 bytes
    """
    if not password:
        raise ValueError("Password cannot be empty")
    
    # Convert to bytes to check actual byte length
    password_bytes = password.encode('utf-8')
    
    # Bcrypt strict limit: 72 bytes
    if len(password_bytes) > 72:
        raise ValueError(
            f"Password is {len(password_bytes)} bytes. "
            "Bcrypt limit is 72 bytes. Please use a shorter password."
        )
    
    # Generate salt and hash password
    salt = bcrypt.gensalt(rounds=BCRYPT_ROUNDS)
    hashed = bcrypt.hashpw(password_bytes, salt)
    
    # Return as string (bcrypt format: $2b$rounds$salt+hash)
    return hashed.decode('utf-8')

def verify_password(plain_password: str, hashed_password: str) -> bool:
    """
    Verify a password against a bcrypt hash.
    
    Args:
        plain_password: Plain text password to verify
        hashed_password: Bcrypt hash string
    
    Returns:
        True if password matches, False otherwise
    """
    if not plain_password or not hashed_password:
        return False
    
    try:
        # Convert to bytes
        password_bytes = plain_password.encode('utf-8')
        hash_bytes = hashed_password.encode('utf-8')
        
        # Verify password
        return bcrypt.checkpw(password_bytes, hash_bytes)
    except Exception:
        return False

def create_access_token(data: dict, expires_delta: Optional[timedelta] = None) -> str:
    """
    Create a JWT access token.
    
    Args:
        data: Dictionary to encode in token
        expires_delta: Optional expiration time delta
    
    Returns:
        Encoded JWT token string
    """
    to_encode = data.copy()
    if expires_delta:
        expire = datetime.utcnow() + expires_delta
    else:
        expire = datetime.utcnow() + timedelta(minutes=15)
    to_encode.update({"exp": expire})
    encoded_jwt = jwt.encode(to_encode, settings.SECRET_KEY, algorithm=settings.ALGORITHM)
    return encoded_jwt
