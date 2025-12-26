"""
Contract schemas
"""
from pydantic import BaseModel
from datetime import datetime
from app.models.contract import ContractStatus

class ContractBase(BaseModel):
    agreed_price: float
    agreed_deadline: datetime

class ContractCreate(ContractBase):
    project_id: int

class ContractResponse(ContractBase):
    id: int
    project_id: int
    freelancer_id: int
    status: ContractStatus
    created_at: datetime
    updated_at: datetime
    
    class Config:
        from_attributes = True
