@echo off
echo ============================================================
echo Freeing Port 8000
echo ============================================================
echo.

echo Finding processes using port 8000...
for /f "tokens=5" %%a in ('netstat -ano ^| findstr :8000 ^| findstr LISTENING') do (
    echo Found process %%a
    taskkill /PID %%a /F >nul 2>&1
    if errorlevel 1 (
        echo   Could not kill process %%a (may need admin rights)
    ) else (
        echo   Successfully killed process %%a
    )
)

echo.
echo Waiting 2 seconds for ports to free...
timeout /t 2 /nobreak >nul

echo.
echo Checking port 8000 again...
netstat -ano | findstr :8000
if errorlevel 1 (
    echo Port 8000 is now free!
) else (
    echo WARNING: Port 8000 may still be in use
    echo You may need to run this as Administrator
)

echo.
echo ============================================================
pause



