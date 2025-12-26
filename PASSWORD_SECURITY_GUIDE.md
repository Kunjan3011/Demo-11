# Password Security Guide

## Overview

This project uses **bcrypt** for password hashing, which has a **72-byte limit**. This guide explains the implementation and provides an alternative using **Argon2** for longer passwords.

## Current Implementation: Bcrypt

### Password Constraints

- **Minimum length**: 8 characters
- **Maximum length**: 72 characters (or 72 bytes for multi-byte characters)
- **Validation**: Both frontend and backend

### Why 72 bytes?

Bcrypt's algorithm has a hard limit of 72 bytes. This is a design limitation, not a bug. Passwords longer than 72 bytes are silently truncated, which can cause security issues.

### Implementation

#### Backend Validation (Pydantic)

```python
# backend/app/schemas/user.py
password: str = Field(
    ...,
    min_length=8,
    max_length=72,
    description="Password must be between 8 and 72 characters"
)

@field_validator('password')
@classmethod
def validate_password(cls, v: str) -> str:
    # Check character length
    if len(v) < 8 or len(v) > 72:
        raise ValueError("Password must be 8-72 characters")
    
    # Check byte length (for UTF-8 multi-byte characters)
    if len(v.encode('utf-8')) > 72:
        raise ValueError("Password exceeds 72 bytes")
    
    return v
```

#### Backend Hashing (Direct bcrypt)

```python
# backend/app/core/security.py
import bcrypt

def get_password_hash(password: str) -> str:
    if not password:
        raise ValueError("Password cannot be empty")
    
    password_bytes = password.encode('utf-8')
    if len(password_bytes) > 72:
        raise ValueError("Password exceeds 72 bytes")
    
    salt = bcrypt.gensalt(rounds=12)
    hashed = bcrypt.hashpw(password_bytes, salt)
    return hashed.decode('utf-8')
```

#### Frontend Validation

```jsx
<input
  type="password"
  minLength={8}
  maxLength={72}
  required
/>
```

## Alternative: Argon2 (For Longer Passwords)

If you need to support passwords longer than 72 characters, use **Argon2** instead.

### Advantages of Argon2

- ✅ **No length limit** (supports any password length)
- ✅ **More secure** against modern attacks (memory-hard)
- ✅ **Recommended by OWASP** for new applications
- ✅ **Future-proof** (winner of Password Hashing Competition)

### Installation

```bash
pip install argon2-cffi
```

### Implementation

See `backend/app/core/security_argon2.py` for complete implementation.

**To switch to Argon2:**

1. Update `backend/app/core/security.py` to import from `security_argon2`
2. Update password max length in `backend/app/schemas/user.py`:
   ```python
   PASSWORD_MAX_LENGTH = 128  # Or any reasonable limit
   ```
3. Update frontend validation:
   ```jsx
   maxLength={128}  // Or your chosen limit
   ```

### Argon2 Configuration

```python
from argon2 import PasswordHasher

ph = PasswordHasher(
    time_cost=3,      # Iterations (higher = more secure, slower)
    memory_cost=65536, # Memory in KB (64 MB)
    parallelism=4,    # Parallel threads
    hash_len=32,      # Hash length
    salt_len=16       # Salt length
)
```

## Security Best Practices

### 1. Password Requirements

- ✅ Minimum 8 characters (enforced)
- ✅ Maximum 72 characters for bcrypt (enforced)
- ⚠️ Consider requiring:
  - At least one uppercase letter
  - At least one lowercase letter
  - At least one number
  - At least one special character

### 2. Hashing Configuration

**Bcrypt:**
- Rounds: 12-14 (production recommended)
- Current: 12 rounds

**Argon2:**
- Time cost: 3-5
- Memory cost: 64-128 MB
- Parallelism: 4-8

### 3. Error Handling

- Never reveal if email/username exists
- Use generic error messages
- Log security events

### 4. Frontend Validation

- Real-time feedback
- Show password strength
- Prevent submission if invalid

## Migration Guide: Bcrypt → Argon2

If you want to switch from bcrypt to Argon2:

1. **Install Argon2:**
   ```bash
   pip install argon2-cffi
   ```

2. **Update security.py:**
   ```python
   # Replace imports
   from app.core.security_argon2 import get_password_hash, verify_password
   ```

3. **Update password schema:**
   ```python
   PASSWORD_MAX_LENGTH = 128  # Or your limit
   ```

4. **Re-hash existing passwords:**
   - Users will need to reset passwords
   - Or implement gradual migration on next login

## Testing

### Test Password Validation

```python
# Test valid password
user = UserCreate(
    email="test@example.com",
    username="testuser",
    password="ValidPass123!",  # 8-72 chars
    user_type=UserType.CLIENT
)

# Test too short
try:
    user = UserCreate(password="short")  # < 8 chars
except ValidationError as e:
    print("Caught validation error")

# Test too long
try:
    user = UserCreate(password="a" * 73)  # > 72 chars
except ValidationError as e:
    print("Caught validation error")
```

## Recommendations

### For Production

1. **Use Argon2** if you need longer passwords
2. **Enforce strong passwords** (uppercase, lowercase, number, special char)
3. **Implement rate limiting** on registration/login
4. **Use HTTPS** (always)
5. **Implement password reset** functionality
6. **Consider 2FA** for sensitive accounts

### Current Setup

- ✅ Bcrypt with 12 rounds
- ✅ Frontend and backend validation
- ✅ Proper error handling
- ✅ Secure password hashing
- ⚠️ Consider adding password strength requirements
- ⚠️ Consider Argon2 for longer passwords

## Files

- `backend/app/core/security.py` - Bcrypt implementation
- `backend/app/core/security_argon2.py` - Argon2 implementation (optional)
- `backend/app/schemas/user.py` - Password validation
- `backend/app/api/v1/auth.py` - Registration endpoint
- `frontend/src/pages/Auth/Register.jsx` - Frontend validation



