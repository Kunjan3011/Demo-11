"""
Contract routes
"""
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
from app.core.database import get_db
from app.schemas.contract import ContractCreate, ContractResponse
from app.models.contract import Contract

router = APIRouter(prefix="/contracts", tags=["contracts"])

@router.get("/", response_model=List[ContractResponse])
async def get_contracts(db: Session = Depends(get_db)):
    contracts = db.query(Contract).all()
    return contracts

@router.get("/{contract_id}", response_model=ContractResponse)
async def get_contract(contract_id: int, db: Session = Depends(get_db)):
    contract = db.query(Contract).filter(Contract.id == contract_id).first()
    if not contract:
        raise HTTPException(status_code=404, detail="Contract not found")
    return contract

@router.post("/", response_model=ContractResponse)
async def create_contract(contract: ContractCreate, db: Session = Depends(get_db)):
    # In a real app, get freelancer_id from authenticated user
    db_contract = Contract(**contract.dict(), freelancer_id=1)
    db.add(db_contract)
    db.commit()
    db.refresh(db_contract)
    return db_contract



