"""
Milestone schemas
"""
from pydantic import BaseModel
from typing import Optional
from datetime import datetime
from app.models.milestone import MilestoneStatus

class MilestoneBase(BaseModel):
    title: str
    description: Optional[str] = None
    due_date: Optional[datetime] = None

class MilestoneCreate(MilestoneBase):
    contract_id: int

class MilestoneResponse(MilestoneBase):
    id: int
    contract_id: int
    status: MilestoneStatus
    completed_at: Optional[datetime] = None
    created_at: datetime
    
    class Config:
        from_attributes = True
