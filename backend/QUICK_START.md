# Quick Start Guide - Backend Server

## 🚀 Starting the Backend

### Option 1: Using the Python script (Recommended)
```powershell
cd backend
python run_server.py
```

### Option 2: Using the batch file (Windows)
```powershell
cd backend
.\start_backend.bat
```

### Option 3: Using uvicorn directly
```powershell
cd backend
uvicorn app.main:app --reload --host 127.0.0.1 --port 8000 --log-level info
```

## ✅ What You Should See

When the server starts successfully, you will see:

```
============================================================
🚀 Starting Freelancer ERP Backend Server
============================================================
📍 Server URL: http://127.0.0.1:8000
📚 API Docs: http://127.0.0.1:8000/docs
❤️  Health Check: http://127.0.0.1:8000/health
🔗 API Health: http://127.0.0.1:8000/api/v1/health
============================================================

✅ Server is starting...
📝 All requests will be logged below
⚠️  Press CTRL+C to stop the server

INFO:     Started server process [xxxxx]
INFO:     Waiting for application startup.
INFO:     Application startup complete.
INFO:     Uvicorn running on http://127.0.0.1:8000 (Press CTRL+C to quit)
```

## 📊 When Requests Come In

You will see detailed logs like:

```
============================================================
📝 REGISTRATION REQUEST RECEIVED
   Email: user@example.com
   Username: username
   User Type: client
============================================================
✅ User created successfully!
   User ID: 1
   Username: username
✅ Token generated and user logged in
============================================================
INFO:     127.0.0.1:xxxxx - "POST /api/v1/auth/register HTTP/1.1" 200 OK
```

## 🔍 Testing the Backend

1. **Health Check:**
   - Browser: http://127.0.0.1:8000/health
   - Should return: `{"status":"ok","message":"Backend is running"}`

2. **API Health:**
   - Browser: http://127.0.0.1:8000/api/v1/health
   - Should return: `{"status":"ok","message":"API is accessible",...}`

3. **API Documentation:**
   - Browser: http://127.0.0.1:8000/docs
   - Interactive Swagger UI

## ⚠️ Troubleshooting

- **No output shown:** Make sure you're running in a visible terminal window (not background)
- **Port already in use:** Kill existing processes: `taskkill /PID <pid> /F`
- **Import errors:** Install dependencies: `pip install -r requirements.txt`
- **Database errors:** Initialize database: `python init_db.py`

## 📝 Important Notes

- The server must be running in a **visible terminal window** to see logs
- All API requests will be logged with timestamps
- Registration requests will show detailed information
- Press CTRL+C to stop the server gracefully



