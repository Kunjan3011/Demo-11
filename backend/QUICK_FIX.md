# Quick Fix Reference

## The Problem
```
ValueError: password cannot be longer than 72 bytes
```

## The Solution

### 1. Use bcrypt directly (not passlib)
```python
# backend/app/core/security.py
import bcrypt

def get_password_hash(password: str) -> str:
    password_bytes = password.encode('utf-8')
    if len(password_bytes) > 72:
        raise ValueError("Password exceeds 72 bytes")
    salt = bcrypt.gensalt(rounds=12)
    return bcrypt.hashpw(password_bytes, salt).decode('utf-8')
```

### 2. Validate in Pydantic schema
```python
# backend/app/schemas/user.py
password: str = Field(..., min_length=8, max_length=72)

@field_validator('password')
@classmethod
def validate_password(cls, v: str) -> str:
    if len(v.encode('utf-8')) > 72:
        raise ValueError("Password exceeds 72 bytes")
    return v
```

### 3. Validate in frontend
```jsx
<input type="password" minLength={8} maxLength={72} required />
```

## Key Files
- `backend/app/core/security.py` - Bcrypt hashing
- `backend/app/schemas/user.py` - Password validation
- `frontend/src/pages/Auth/Register.jsx` - Frontend validation

## Remember
- ✅ Validate BEFORE hashing
- ✅ Reject (don't truncate) passwords > 72 bytes
- ✅ Use bcrypt directly (not passlib)
- ✅ Check both character AND byte length



