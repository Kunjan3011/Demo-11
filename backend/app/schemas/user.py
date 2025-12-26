"""
User schemas with password validation
"""
from pydantic import BaseModel, EmailStr, Field, field_validator
from typing import Optional
from app.models.user import UserType

# Password constraints
PASSWORD_MIN_LENGTH = 8
PASSWORD_MAX_LENGTH = 72  # Bcrypt limit
PASSWORD_MAX_LENGTH_ARGON2 = 128  # Reasonable limit for Argon2

class UserBase(BaseModel):
    email: EmailStr
    username: str = Field(..., min_length=3, max_length=50)
    full_name: Optional[str] = Field(None, max_length=100)
    user_type: UserType

class UserCreate(UserBase):
    password: str = Field(
        ...,
        min_length=PASSWORD_MIN_LENGTH,
        max_length=PASSWORD_MAX_LENGTH,
        description=f"Password must be between {PASSWORD_MIN_LENGTH} and {PASSWORD_MAX_LENGTH} characters"
    )
    
    @field_validator('password')
    @classmethod
    def validate_password(cls, v: str) -> str:
        """Validate password meets requirements."""
        if not v:
            raise ValueError("Password cannot be empty")
        
        # Check character length
        if len(v) < PASSWORD_MIN_LENGTH:
            raise ValueError(f"Password must be at least {PASSWORD_MIN_LENGTH} characters long")
        
        if len(v) > PASSWORD_MAX_LENGTH:
            raise ValueError(
                f"Password cannot exceed {PASSWORD_MAX_LENGTH} characters "
                "(bcrypt 72-byte limit). For longer passwords, consider using Argon2."
            )
        
        # Check byte length (for multi-byte characters)
        password_bytes = v.encode('utf-8')
        if len(password_bytes) > 72:
            raise ValueError(
                f"Password is {len(password_bytes)} bytes. "
                "Bcrypt limit is 72 bytes. Please use a shorter password."
            )
        
        return v

class UserResponse(UserBase):
    id: int
    is_active: bool
    
    class Config:
        from_attributes = True
        use_enum_values = True
