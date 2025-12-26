@echo off
echo ==================================================
echo Starting Freelancer ERP Backend Server
echo ==================================================
echo.
echo Server will be available at: http://127.0.0.1:8000
echo API Documentation at: http://127.0.0.1:8000/docs
echo Health Check at: http://127.0.0.1:8000/health
echo ==================================================
echo.
echo Press CTRL+C to stop the server
echo.
python -m uvicorn app.main:app --reload --host 127.0.0.1 --port 8000 --log-level info



