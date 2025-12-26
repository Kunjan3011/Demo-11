"""
User model
"""
from sqlalchemy import Column, Integer, String, Boolean, Enum
from sqlalchemy.orm import relationship
import enum
from app.core.database import Base

class UserType(str, enum.Enum):
    CLIENT = "client"
    FREELANCER = "freelancer"

class User(Base):
    __tablename__ = "users"
    
    id = Column(Integer, primary_key=True, index=True)
    email = Column(String, unique=True, index=True, nullable=False)
    username = Column(String, unique=True, index=True, nullable=False)
    hashed_password = Column(String, nullable=False)
    full_name = Column(String)
    user_type = Column(Enum(UserType), nullable=False)
    is_active = Column(Boolean, default=True)
    
    projects = relationship("Project", back_populates="client")
    contracts = relationship("Contract", back_populates="freelancer")
