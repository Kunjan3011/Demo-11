# How to Start Backend Server

## Step 1: Free Port 8000

If you get "port already in use" error, run this first:

```powershell
cd F:\FInale\backend
.\kill_port_8000.bat
```

Or manually:
```powershell
# Find processes using port 8000
netstat -ano | findstr :8000

# Kill them (replace PID with actual process ID)
taskkill /PID <PID> /F
```

## Step 2: Start the Server

Open a **NEW** PowerShell or Command Prompt window:

```powershell
cd F:\FInale\backend
python run_server.py
```

**OR** use the batch file:

```powershell
cd F:\FInale\backend
.\start.bat
```

## Step 3: Verify It's Running

You should see:
```
============================================================
🚀 Starting Freelancer ERP Backend Server
============================================================
...
INFO:     Uvicorn running on http://127.0.0.1:8000
```

## Step 4: Test Connection

In a **different terminal**, test if it's working:

```powershell
cd F:\FInale\backend
python test_connection.py
```

## Troubleshooting

### Port 8000 Already in Use
1. Run `.\kill_port_8000.bat`
2. Wait 2 seconds
3. Try starting again

### No Output in Terminal
- Make sure you're running in a **visible terminal window**
- Don't run in background
- Check if Python is installed: `python --version`

### Server Won't Start
- Check for Python errors
- Make sure all dependencies are installed: `pip install -r requirements.txt`
- Check if database file exists (it will be created automatically)



