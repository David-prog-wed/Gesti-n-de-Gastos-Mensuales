from sqlalchemy import asc, desc
from sqlalchemy.exc import IntegrityError
from sqlalchemy.orm import Session, joinedload
from fastapi import HTTPException

from . import models, schemas


def create_category(db: Session, category_in: schemas.CategoryCreate):
    existing = db.query(models.Category).filter(models.Category.name == category_in.name.strip()).first()
    if existing:
        raise HTTPException(status_code=400, detail="La categoría ya existe.")

    category = models.Category(name=category_in.name.strip())
    db.add(category)
    db.commit()
    db.refresh(category)
    return category


def get_categories(db: Session):
    return db.query(models.Category).order_by(models.Category.name.asc()).all()


def get_category(db: Session, category_id: int):
    category = db.query(models.Category).filter(models.Category.id == category_id).first()
    if not category:
        raise HTTPException(status_code=404, detail="Categoría no encontrada.")
    return category


def update_category(db: Session, category_id: int, category_in: schemas.CategoryUpdate):
    category = get_category(db, category_id)
    category.name = category_in.name.strip()
    try:
        db.commit()
        db.refresh(category)
        return category
    except IntegrityError:
        db.rollback()
        raise HTTPException(status_code=400, detail="Ya existe una categoría con ese nombre.")


def delete_category(db: Session, category_id: int):
    category = get_category(db, category_id)
    db.delete(category)
    db.commit()
    return {"message": "Categoría eliminada correctamente."}


def create_expense(db: Session, expense_in: schemas.ExpenseCreate):
    category = db.query(models.Category).filter(models.Category.id == expense_in.category_id).first()
    if not category:
        raise HTTPException(status_code=404, detail="La categoría indicada no existe.")

    duplicate = db.query(models.Expense).filter(
        models.Expense.description == expense_in.description.strip(),
        models.Expense.amount == expense_in.amount
    ).first()
    if duplicate:
        raise HTTPException(status_code=400, detail="Ya existe un gasto con la misma descripción y monto.")

    expense = models.Expense(
        description=expense_in.description.strip(),
        amount=expense_in.amount,
        created_at=expense_in.created_at,
        category_id=expense_in.category_id
    )
    db.add(expense)
    db.commit()
    db.refresh(expense)
    return expense


def get_expense(db: Session, expense_id: int):
    expense = db.query(models.Expense).options(joinedload(models.Expense.category)).filter(
        models.Expense.id == expense_id
    ).first()
    if not expense:
        raise HTTPException(status_code=404, detail="Gasto no encontrado.")
    return expense


def get_expenses(
    db: Session,
    limit: int = 10,
    offset: int = 0,
    sort_by: str = "created_at",
    order: str = "desc",
    category_id: int | None = None,
):
    allowed_sort = {
        "created_at": models.Expense.created_at,
        "amount": models.Expense.amount,
        "description": models.Expense.description,
        "category": models.Category.name,
    }

    if sort_by not in allowed_sort:
        raise HTTPException(status_code=400, detail="Campo de ordenamiento inválido.")

    query = db.query(models.Expense).join(models.Category).options(joinedload(models.Expense.category))

    if category_id is not None:
        query = query.filter(models.Expense.category_id == category_id)

    sort_col = allowed_sort[sort_by]
    ordering = asc(sort_col) if order == "asc" else desc(sort_col)

    total = query.count()
    items = query.order_by(ordering).offset(offset).limit(limit).all()

    return {"total": total, "items": items}


def update_expense(db: Session, expense_id: int, expense_in: schemas.ExpenseUpdate):
    expense = db.query(models.Expense).filter(models.Expense.id == expense_id).first()
    if not expense:
        raise HTTPException(status_code=404, detail="Gasto no encontrado.")

    if expense_in.category_id is not None:
        category = db.query(models.Category).filter(models.Category.id == expense_in.category_id).first()
        if not category:
            raise HTTPException(status_code=404, detail="La categoría indicada no existe.")
        expense.category_id = expense_in.category_id

    if expense_in.description is not None:
        expense.description = expense_in.description.strip()
    if expense_in.amount is not None:
        expense.amount = expense_in.amount
    if expense_in.created_at is not None:
        expense.created_at = expense_in.created_at

    duplicate = db.query(models.Expense).filter(
        models.Expense.id != expense_id,
        models.Expense.description == expense.description,
        models.Expense.amount == expense.amount
    ).first()
    if duplicate:
        raise HTTPException(status_code=400, detail="Ya existe otro gasto con la misma descripción y monto.")

    try:
        db.commit()
        db.refresh(expense)
        return expense
    except IntegrityError:
        db.rollback()
        raise HTTPException(status_code=400, detail="No se pudo actualizar el gasto.")


def delete_expense(db: Session, expense_id: int):
    expense = db.query(models.Expense).filter(models.Expense.id == expense_id).first()
    if not expense:
        raise HTTPException(status_code=404, detail="Gasto no encontrado.")
    db.delete(expense)
    db.commit()
    return {"message": "Gasto eliminado correctamente."}
