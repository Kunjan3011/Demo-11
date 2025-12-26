# How to Check the 500 Error

## Important: Restart Backend First!

The new error handler requires a backend restart. Please:

1. **Stop the current backend** (Ctrl+C in the terminal)
2. **Start it again:**
   ```powershell
   cd backend
   python run_server.py
   ```

## What You'll See

When you try to register and get a 500 error, the backend terminal will now show:

```
============================================================
❌ UNHANDLED EXCEPTION
   Path: /api/v1/auth/register
   Method: POST
   Error Type: SomeError
   Error Message: Detailed error message
   Full Traceback:
   [Complete Python traceback showing exactly where it failed]
============================================================
```

## Common 500 Errors and Fixes

### 1. Database Table Not Found
**Error:** `no such table: users`
**Fix:** Database already auto-initializes on startup, but if it fails:
```powershell
cd backend
python init_db.py
```

### 2. Enum Serialization Error
**Error:** `Object of type UserType is not JSON serializable`
**Fix:** Already handled in latest code

### 3. Import Error
**Error:** `cannot import name 'X' from 'Y'`
**Fix:** Check if all dependencies are installed:
```powershell
pip install -r requirements.txt
```

### 4. Attribute Error
**Error:** `'X' object has no attribute 'Y'`
**Fix:** Check the traceback to see which line failed

## Next Steps

1. **Restart backend** (important!)
2. **Try registering again**
3. **Copy the full error from backend terminal**
4. **Share the error** so we can fix it

The error handler will show you exactly what's wrong!



