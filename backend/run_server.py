"""
Script to run the FastAPI server with proper logging
"""
import uvicorn
import sys
import logging

# Force immediate output
sys.stdout.reconfigure(line_buffering=True)
sys.stderr.reconfigure(line_buffering=True)

# Configure logging to show immediately
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(levelname)s - %(message)s',
    datefmt='%Y-%m-%d %H:%M:%S',
    force=True
)

if __name__ == "__main__":
    print("=" * 60, flush=True)
    print("🚀 Starting Freelancer ERP Backend Server", flush=True)
    print("=" * 60, flush=True)
    # Check port availability and set port
    import socket
    port = 8000
    sock = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
    try:
        sock.bind(('127.0.0.1', port))
        sock.close()
        print(f"✅ Port {port} is available", flush=True)
    except OSError:
        print(f"⚠️  Port {port} is in use, trying port 8001...", flush=True)
        port = 8001
        print(f"⚠️  NOTE: Update frontend/vite.config.mjs proxy target to port {port}!", flush=True)
    
    print(f"📍 Server URL: http://127.0.0.1:{port}", flush=True)
    print(f"📚 API Docs: http://127.0.0.1:{port}/docs", flush=True)
    print(f"❤️  Health Check: http://127.0.0.1:{port}/health", flush=True)
    print(f"🔗 API Health: http://127.0.0.1:{port}/api/v1/health", flush=True)
    print("=" * 60, flush=True)
    print("", flush=True)
    print("✅ Server is starting...", flush=True)
    print("📝 All requests will be logged below", flush=True)
    print("⚠️  Press CTRL+C to stop the server", flush=True)
    print("", flush=True)
    
    try:
        # Try to start on port 8000, if it fails, try 8001
        import socket
        port = 8000
        sock = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
        try:
            sock.bind(('127.0.0.1', port))
            sock.close()
            print(f"✅ Port {port} is available", flush=True)
        except OSError:
            print(f"⚠️  Port {port} is in use, trying port 8001...", flush=True)
            port = 8001
            print(f"⚠️  NOTE: Frontend proxy is configured for port 8000!", flush=True)
            print(f"⚠️  Update frontend/vite.config.mjs if using port 8001", flush=True)
        
        import os
        os.environ['PORT'] = str(port)  # Set port in environment for main.py
        uvicorn.run(
            "app.main:app",
            host="127.0.0.1",
            port=port,
            reload=False,  # Disable reload for better logging
            log_level="info",
            access_log=True,
            use_colors=True
        )
    except KeyboardInterrupt:
        print("", flush=True)
        print("=" * 60, flush=True)
        print("🛑 Server stopped by user", flush=True)
        print("=" * 60, flush=True)
    except Exception as e:
        print("", flush=True)
        print("=" * 60, flush=True)
        print(f"❌ Error starting server: {e}", flush=True)
        import traceback
        traceback.print_exc()
        print("=" * 60, flush=True)
        sys.exit(1)

