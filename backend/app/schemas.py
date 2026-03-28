from datetime import datetime
from typing import Optional

from pydantic import BaseModel, Field, field_validator


class CategoryBase(BaseModel):
    name: str = Field(..., min_length=1, max_length=120)


class CategoryCreate(CategoryBase):
    pass


class CategoryUpdate(BaseModel):
    name: str = Field(..., min_length=1, max_length=120)


class CategoryOut(CategoryBase):
    id: int

    class Config:
        from_attributes = True


class ExpenseBase(BaseModel):
    description: str = Field(..., min_length=1, max_length=255)
    amount: float = Field(..., gt=0)
    created_at: datetime
    category_id: int

    @field_validator("description")
    @classmethod
    def validate_description(cls, value: str) -> str:
        if not value.strip():
            raise ValueError("La descripción no puede estar vacía.")
        return value.strip()


class ExpenseCreate(ExpenseBase):
    pass


class ExpenseUpdate(BaseModel):
    description: Optional[str] = Field(None, min_length=1, max_length=255)
    amount: Optional[float] = Field(None, gt=0)
    created_at: Optional[datetime] = None
    category_id: Optional[int] = None

    @field_validator("description")
    @classmethod
    def validate_description_if_present(cls, value: Optional[str]) -> Optional[str]:
        if value is None:
            return value
        if not value.strip():
            raise ValueError("La descripción no puede estar vacía.")
        return value.strip()


class ExpenseOut(BaseModel):
    id: int
    description: str
    amount: float
    created_at: datetime
    category_id: int
    category_name: str

    class Config:
        from_attributes = True
