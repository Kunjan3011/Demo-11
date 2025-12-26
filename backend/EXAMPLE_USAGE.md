# Password Security - Example Usage

## Current Implementation: Bcrypt (72-byte limit)

### Registration Endpoint

**Endpoint:** `POST /api/v1/auth/register`

**Request Body:**
```json
{
  "email": "user@example.com",
  "username": "johndoe",
  "password": "MySecurePass123!",
  "full_name": "John Doe",
  "user_type": "client"
}
```

**Success Response (201):**
```json
{
  "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "token_type": "bearer",
  "user": {
    "id": 1,
    "email": "user@example.com",
    "username": "johndoe",
    "full_name": "John Doe",
    "user_type": "client",
    "is_active": true
  }
}
```

**Error Responses:**

1. **Password too short (400):**
```json
{
  "detail": [
    {
      "loc": ["body", "password"],
      "msg": "Password must be at least 8 characters long",
      "type": "value_error"
    }
  ]
}
```

2. **Password too long (400):**
```json
{
  "detail": [
    {
      "loc": ["body", "password"],
      "msg": "Password cannot exceed 72 characters (bcrypt 72-byte limit). For longer passwords, consider using Argon2.",
      "type": "value_error"
    }
  ]
}
```

3. **Password exceeds 72 bytes (400):**
```json
{
  "detail": [
    {
      "loc": ["body", "password"],
      "msg": "Password is 85 bytes. Bcrypt limit is 72 bytes. Please use a shorter password.",
      "type": "value_error"
    }
  ]
}
```

## Frontend Validation

The frontend validates passwords in real-time:

```jsx
<input
  type="password"
  minLength={8}
  maxLength={72}
  required
/>
```

- Shows character count
- Validates length before submission
- Prevents submission if invalid

## Testing

### Test Valid Password
```bash
curl -X POST http://127.0.0.1:8001/api/v1/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "username": "testuser",
    "password": "ValidPass123!",
    "user_type": "client"
  }'
```

### Test Invalid Password (too long)
```bash
curl -X POST http://127.0.0.1:8001/api/v1/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "username": "testuser",
    "password": "a".repeat(73),
    "user_type": "client"
  }'
```

## Switching to Argon2

If you need longer passwords:

1. **Install Argon2:**
```bash
pip install argon2-cffi
```

2. **Update security.py:**
```python
# Replace this line:
from app.core.security import get_password_hash, verify_password

# With this:
from app.core.security_argon2 import get_password_hash, verify_password
```

3. **Update password schema:**
```python
# In app/schemas/user.py
PASSWORD_MAX_LENGTH = 128  # Or your limit
```

4. **Update frontend:**
```jsx
maxLength={128}  // Match your backend limit
```

## Security Features

✅ **Frontend Validation:**
- Real-time feedback
- Character count display
- Prevents invalid submissions

✅ **Backend Validation:**
- Pydantic schema validation
- Byte length checking
- Clear error messages

✅ **Secure Hashing:**
- Bcrypt with 12 rounds (production-ready)
- Salt generation
- No password truncation (rejects instead)

✅ **Error Handling:**
- Proper HTTP status codes
- Detailed error messages
- Security logging



