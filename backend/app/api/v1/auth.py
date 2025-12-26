"""
Authentication routes with proper error handling
"""
from fastapi import APIRouter, Depends, HTTPException, status
from fastapi.security import OAuth2PasswordBearer, OAuth2PasswordRequestForm
from sqlalchemy.orm import Session
from datetime import timedelta
import logging
from app.core.database import get_db
from app.core.security import verify_password, get_password_hash, create_access_token
from app.core.config import settings
from app.schemas.user import UserCreate, UserResponse
from app.models.user import User

logger = logging.getLogger(__name__)

router = APIRouter(prefix="/auth", tags=["authentication"])
oauth2_scheme = OAuth2PasswordBearer(tokenUrl="token")

@router.post("/register", response_model=dict, status_code=status.HTTP_201_CREATED)
async def register(user: UserCreate, db: Session = Depends(get_db)):
    """
    Register a new user.
    
    Validates password length (8-72 characters, <= 72 bytes) and creates user account.
    
    Returns:
        - access_token: JWT token for authentication
        - token_type: "bearer"
        - user: User information
    """
    try:
        logger.info("=" * 60)
        logger.info("📝 REGISTRATION REQUEST RECEIVED")
        logger.info(f"   Email: {user.email}")
        logger.info(f"   Username: {user.username}")
        logger.info(f"   User Type: {user.user_type}")
        logger.info("=" * 60)
        
        # Check if email already exists
        db_user = db.query(User).filter(User.email == user.email).first()
        if db_user:
            logger.warning(f"❌ Email already registered: {user.email}")
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Email already registered"
            )
        
        # Check if username already exists
        db_user = db.query(User).filter(User.username == user.username).first()
        if db_user:
            logger.warning(f"❌ Username already taken: {user.username}")
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Username already taken"
            )
        
        # Hash password (validation already done by Pydantic)
        logger.info("🔐 Hashing password...")
        try:
            hashed_password = get_password_hash(user.password)
            logger.info("✅ Password hashed successfully")
        except ValueError as e:
            logger.error(f"❌ Password hashing error: {e}")
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail=str(e)
            )
        
        # Create user
        logger.info("👤 Creating user in database...")
        db_user = User(
            email=user.email,
            username=user.username,
            hashed_password=hashed_password,
            full_name=user.full_name,
            user_type=user.user_type,
        )
        db.add(db_user)
        db.commit()
        db.refresh(db_user)
        logger.info(f"✅ User saved to database with ID: {db_user.id}")
        
        # Create access token
        logger.info("🎫 Generating access token...")
        access_token_expires = timedelta(minutes=settings.ACCESS_TOKEN_EXPIRE_MINUTES)
        access_token = create_access_token(
            data={"sub": db_user.username}, expires_delta=access_token_expires
        )
        logger.info("✅ Token generated")
        
        # Convert to response format
        logger.info("🔄 Converting user to response format...")
        user_response = UserResponse(
            id=db_user.id,
            email=db_user.email,
            username=db_user.username,
            full_name=db_user.full_name,
            user_type=db_user.user_type,
            is_active=db_user.is_active
        )
        
        logger.info("✅ User created successfully!")
        logger.info(f"   User ID: {user_response.id}")
        logger.info(f"   Username: {user_response.username}")
        logger.info("=" * 60)
        
        return {
            "access_token": access_token,
            "token_type": "bearer",
            "user": user_response
        }
        
    except HTTPException:
        # Re-raise HTTP exceptions (like 400, 401, etc.)
        raise
    except Exception as e:
        logger.error("=" * 60)
        logger.error(f"❌ ERROR IN REGISTRATION: {type(e).__name__}")
        logger.error(f"   Message: {str(e)}")
        logger.error("=" * 60)
        import traceback
        logger.error(traceback.format_exc())
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Internal server error: {str(e)}"
        )

@router.post("/login", response_model=dict)
async def login(form_data: OAuth2PasswordRequestForm = Depends(), db: Session = Depends(get_db)):
    """
    Login user and get access token.
    
    Returns:
        - access_token: JWT token for authentication
        - token_type: "bearer"
        - user: User information
    """
    user = db.query(User).filter(User.username == form_data.username).first()
    if not user or not verify_password(form_data.password, user.hashed_password):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect username or password",
            headers={"WWW-Authenticate": "Bearer"},
        )
    
    access_token_expires = timedelta(minutes=settings.ACCESS_TOKEN_EXPIRE_MINUTES)
    access_token = create_access_token(
        data={"sub": user.username}, expires_delta=access_token_expires
    )
    
    user_response = UserResponse(
        id=user.id,
        email=user.email,
        username=user.username,
        full_name=user.full_name,
        user_type=user.user_type,
        is_active=user.is_active
    )
    
    return {
        "access_token": access_token,
        "token_type": "bearer",
        "user": user_response
    }
