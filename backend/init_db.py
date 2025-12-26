"""
Initialize the database with all tables
"""
from app.core.database import engine, Base
from app.models import User, Project, Contract, Milestone

if __name__ == "__main__":
    print("Creating database tables...")
    Base.metadata.create_all(bind=engine)
    print("Database tables created successfully!")



