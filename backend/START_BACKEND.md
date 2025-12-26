# How to Start Backend and See Output

## Step 1: Open a NEW Terminal Window

**Important:** You need a visible terminal window to see the output.

## Step 2: Navigate to Backend Folder

```powershell
cd F:\FInale\backend
```

## Step 3: Start the Server

```powershell
python run_server.py
```

## Step 4: What You Should See

You should immediately see:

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
============================================================
🚀 Freelancer ERP Backend API Starting...
============================================================
📦 Initializing database...
✅ Database tables initialized
📍 Server running on: http://127.0.0.1:8000
...
INFO:     Application startup complete.
INFO:     Uvicorn running on http://127.0.0.1:8000 (Press CTRL+C to quit)
```

## Step 5: Test the Connection

In a **different terminal**, run:

```powershell
cd F:\FInale\backend
python test_connection.py
```

This will test if the backend is responding.

## Step 6: Try Registration

When you try to register from the frontend, you should see in the backend terminal:

```
============================================================
📝 REGISTRATION REQUEST RECEIVED
   Email: user@example.com
   Username: username
   User Type: client
============================================================
🔐 Hashing password...
👤 Creating user in database...
✅ User saved to database with ID: 1
🎫 Generating access token...
✅ Token generated
🔄 Converting user to response format...
✅ User created successfully!
   User ID: 1
   Username: username
✅ Token generated and user logged in
============================================================
INFO:     127.0.0.1:xxxxx - "POST /api/v1/auth/register HTTP/1.1" 200 OK
```

## Troubleshooting

### No Output at All
- Make sure you're running in a **visible terminal window** (not background)
- Check if Python is installed: `python --version`
- Check if you're in the right folder: `cd backend`

### Server Won't Start
- Check for errors in the terminal
- Make sure port 8000 is not in use: `netstat -ano | findstr :8000`
- Kill existing processes if needed

### No Requests Showing
- Make sure frontend is running
- Check browser console for errors
- Verify proxy is working in Vite

## Quick Test

Run this to verify backend is working:

```powershell
python test_connection.py
```



