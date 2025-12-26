"""
Main FastAPI application entry point
"""
from fastapi import FastAPI, Request, status
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from fastapi.exceptions import RequestValidationError
from app.api.v1 import auth, projects, contracts
from app.core.config import settings
import logging
import traceback

# Configure logging - force output immediately
import sys
sys.stdout.reconfigure(line_buffering=True)
sys.stderr.reconfigure(line_buffering=True)

logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(levelname)s - %(message)s',
    datefmt='%Y-%m-%d %H:%M:%S',
    force=True,
    handlers=[
        logging.StreamHandler(sys.stdout)
    ]
)
logger = logging.getLogger(__name__)
logger.setLevel(logging.INFO)

app = FastAPI(
    title="Freelancer ERP API",
    description="A lightweight ERP system for freelancers and clients",
    version="1.0.0"
)

@app.on_event("startup")
async def startup_event():
    # Initialize database tables if they don't exist
    from app.core.database import engine, Base
    from app.models import User, Project, Contract, Milestone
    
    logger.info("=" * 60)
    logger.info("🚀 Freelancer ERP Backend API Starting...")
    logger.info("=" * 60)
    logger.info("📦 Initializing database...")
    try:
        Base.metadata.create_all(bind=engine)
        logger.info("✅ Database tables initialized")
    except Exception as e:
        logger.error(f"❌ Database initialization error: {e}")
    # Get the actual port from uvicorn (will be set by run_server.py)
    import os
    port = os.environ.get('PORT', '8000')
    logger.info(f"📍 Server running on: http://127.0.0.1:{port}")
    logger.info(f"📚 API Documentation: http://127.0.0.1:{port}/docs")
    logger.info(f"❤️  Health Check: http://127.0.0.1:{port}/health")
    logger.info(f"🔗 API Health: http://127.0.0.1:{port}/api/v1/health")
    logger.info("=" * 60)
    logger.info("✅ Backend server is ready to accept requests!")
    logger.info("=" * 60)
    print("=" * 60, flush=True)
    print("✅ BACKEND IS READY - Waiting for requests...", flush=True)
    print("=" * 60, flush=True)

# Add middleware to log all incoming requests
@app.middleware("http")
async def log_requests(request: Request, call_next):
    logger.info("=" * 60)
    logger.info(f"📥 INCOMING REQUEST")
    logger.info(f"   Method: {request.method}")
    logger.info(f"   Path: {request.url.path}")
    logger.info(f"   Query: {request.url.query}")
    logger.info(f"   Client: {request.client.host if request.client else 'unknown'}")
    logger.info("=" * 60)
    
    try:
        response = await call_next(request)
        logger.info(f"✅ Response: {response.status_code}")
        return response
    except Exception as e:
        logger.error(f"❌ Request failed: {e}")
        raise

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
        "http://[::1]:5173",
        "http://localhost:3000",
        "http://127.0.0.1:3000",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers
app.include_router(auth.router, prefix=settings.API_V1_STR)
app.include_router(projects.router, prefix=settings.API_V1_STR)
app.include_router(contracts.router, prefix=settings.API_V1_STR)

@app.get("/")
async def root():
    return {"message": "Freelancer ERP API"}

@app.get("/health")
async def health():
    return {"status": "ok", "message": "Backend is running"}

@app.get("/api/v1/health")
async def api_health():
    return {"status": "ok", "message": "API is accessible", "endpoint": "/api/v1/health"}

# Global exception handler
@app.exception_handler(Exception)
async def global_exception_handler(request: Request, exc: Exception):
    logger.error("=" * 60)
    logger.error("❌ UNHANDLED EXCEPTION")
    logger.error(f"   Path: {request.url.path}")
    logger.error(f"   Method: {request.method}")
    logger.error(f"   Error Type: {type(exc).__name__}")
    logger.error(f"   Error Message: {str(exc)}")
    logger.error("   Full Traceback:")
    logger.error(traceback.format_exc())
    logger.error("=" * 60)
    
    return JSONResponse(
        status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
        content={
            "detail": f"Internal server error: {str(exc)}",
            "error_type": type(exc).__name__,
            "path": request.url.path
        }
    )

# Validation error handler
@app.exception_handler(RequestValidationError)
async def validation_exception_handler(request: Request, exc: RequestValidationError):
    logger.error("=" * 60)
    logger.error("❌ VALIDATION ERROR")
    logger.error(f"   Path: {request.url.path}")
    logger.error(f"   Errors: {exc.errors()}")
    logger.error("=" * 60)
    
    return JSONResponse(
        status_code=status.HTTP_422_UNPROCESSABLE_ENTITY,
        content={"detail": exc.errors()}
    )
