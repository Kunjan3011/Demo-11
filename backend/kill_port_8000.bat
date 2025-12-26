@echo off
echo Killing processes on port 8000...
for /f "tokens=5" %%a in ('netstat -ano ^| findstr :8000') do (
    echo Killing process %%a
    taskkill /PID %%a /F /T >nul 2>&1
)
echo Done! Port 8000 should now be free.
timeout /t 2 >nul



