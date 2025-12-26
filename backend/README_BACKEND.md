# Backend Setup and Running Guide

## Starting the Backend Server

### Method 1: Using the run script (Recommended)
```powershell
cd backend
python run_server.py
```

### Method 2: Using uvicorn directly
```powershell
cd backend
uvicorn app.main:app --reload --host 127.0.0.1 --port 8000 --log-level info
```

## What You Should See

When the server starts successfully, you should see:
```
==================================================
Starting Freelancer ERP Backend Server
==================================================
Server will be available at: http://127.0.0.1:8000
API Documentation at: http://127.0.0.1:8000/docs
==================================================

INFO:     Started server process [xxxxx]
INFO:     Waiting for application startup.
INFO:     Application startup complete.
INFO:     Uvicorn running on http://127.0.0.1:8000 (Press CTRL+C to quit)
```

## Testing the Backend

1. **Test root endpoint:**
   - Open browser: http://127.0.0.1:8000
   - Should show: `{"message":"Freelancer ERP API"}`

2. **Test health endpoint:**
   - Open browser: http://127.0.0.1:8000/health
   - Should show: `{"status":"ok","message":"Backend is running"}`

3. **View API documentation:**
   - Open browser: http://127.0.0.1:8000/docs
   - Interactive API documentation (Swagger UI)

4. **Test with Python script:**
   ```powershell
   python test_backend.py
   ```

## When You Make Requests

You should see output like:
```
INFO:     127.0.0.1:xxxxx - "POST /api/v1/auth/register HTTP/1.1" 200 OK
[REGISTER] Received registration request for: user@example.com
[REGISTER] Successfully created user: username
```

## Troubleshooting

- **Port already in use:** Kill existing processes: `taskkill /PID <pid> /F`
- **No output:** Make sure you're running in a visible terminal window
- **Import errors:** Make sure all dependencies are installed: `pip install -r requirements.txt`
- **Database errors:** Initialize database: `python init_db.py`



