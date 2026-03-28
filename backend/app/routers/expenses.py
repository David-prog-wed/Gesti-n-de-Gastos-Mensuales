from typing import Literal

from fastapi import APIRouter, Depends, Query, status
from sqlalchemy.orm import Session

from .. import crud, schemas
from ..database import get_db

router = APIRouter(prefix="/expenses", tags=["Expenses"])


@router.post("/", status_code=status.HTTP_201_CREATED)
def create_expense(payload: schemas.ExpenseCreate, db: Session = Depends(get_db)):
    expense = crud.create_expense(db, payload)
    return {
        "id": expense.id,
        "description": expense.description,
        "amount": expense.amount,
        "created_at": expense.created_at,
        "category_id": expense.category_id,
        "category_name": expense.category.name if expense.category else None,
    }


@router.get("/")
def list_expenses(
    limit: int = Query(10, ge=1, le=100),
    offset: int = Query(0, ge=0),
    sort_by: Literal["created_at", "amount", "description", "category"] = "created_at",
    order: Literal["asc", "desc"] = "desc",
    category_id: int | None = Query(None),
    db: Session = Depends(get_db),
):
    result = crud.get_expenses(
        db=db,
        limit=limit,
        offset=offset,
        sort_by=sort_by,
        order=order,
        category_id=category_id,
    )
    return {
        "total": result["total"],
        "limit": limit,
        "offset": offset,
        "items": [
            {
                "id": item.id,
                "description": item.description,
                "amount": item.amount,
                "created_at": item.created_at,
                "category_id": item.category_id,
                "category_name": item.category.name if item.category else None,
            }
            for item in result["items"]
        ],
    }


@router.get("/{expense_id}")
def get_expense(expense_id: int, db: Session = Depends(get_db)):
    item = crud.get_expense(db, expense_id)
    return {
        "id": item.id,
        "description": item.description,
        "amount": item.amount,
        "created_at": item.created_at,
        "category_id": item.category_id,
        "category_name": item.category.name if item.category else None,
    }


@router.put("/{expense_id}")
def update_expense(expense_id: int, payload: schemas.ExpenseUpdate, db: Session = Depends(get_db)):
    item = crud.update_expense(db, expense_id, payload)
    return {
        "id": item.id,
        "description": item.description,
        "amount": item.amount,
        "created_at": item.created_at,
        "category_id": item.category_id,
        "category_name": item.category.name if item.category else None,
    }


@router.delete("/{expense_id}")
def delete_expense(expense_id: int, db: Session = Depends(get_db)):
    return crud.delete_expense(db, expense_id)
