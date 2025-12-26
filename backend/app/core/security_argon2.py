"""
Alternative security utilities using Argon2 (supports passwords > 72 bytes)
Argon2 is a modern, memory-hard password hashing algorithm.
"""
from datetime import datetime, timedelta
from typing import Optional
from jose import JWTError, jwt
from argon2 import PasswordHasher
from argon2.exceptions import VerifyMismatchError, HashingError
from app.core.config import settings

# Argon2 configuration (production recommended)
ph = PasswordHasher(
    time_cost=3,      # Number of iterations (higher = more secure but slower)
    memory_cost=65536, # Memory usage in KB (64 MB)
    parallelism=4,    # Number of parallel threads
    hash_len=32,      # Hash length in bytes
    salt_len=16       # Salt length in bytes
)

def get_password_hash(password: str) -> str:
    """
    Hash a password using Argon2.
    
    Argon2 supports passwords of any length (unlike bcrypt's 72-byte limit).
    It's also more secure against modern attacks.
    
    Args:
        password: Plain text password (any length)
    
    Returns:
        Hashed password string (Argon2 format)
    
    Raises:
        ValueError: If password is None or empty
        HashingError: If hashing fails
    """
    if not password:
        raise ValueError("Password cannot be empty")
    
    try:
        return ph.hash(password)
    except HashingError as e:
        raise ValueError(f"Password hashing failed: {str(e)}")

def verify_password(plain_password: str, hashed_password: str) -> bool:
    """
    Verify a password against an Argon2 hash.
    
    Args:
        plain_password: Plain text password to verify
        hashed_password: Argon2 hash string
    
    Returns:
        True if password matches, False otherwise
    """
    if not plain_password or not hashed_password:
        return False
    
    try:
        ph.verify(hashed_password, plain_password)
        return True
    except VerifyMismatchError:
        return False
    except Exception:
        return False

def create_access_token(data: dict, expires_delta: Optional[timedelta] = None) -> str:
    """Create a JWT access token (same as bcrypt version)."""
    to_encode = data.copy()
    if expires_delta:
        expire = datetime.utcnow() + expires_delta
    else:
        expire = datetime.utcnow() + timedelta(minutes=15)
    to_encode.update({"exp": expire})
    encoded_jwt = jwt.encode(to_encode, settings.SECRET_KEY, algorithm=settings.ALGORITHM)
    return encoded_jwt



