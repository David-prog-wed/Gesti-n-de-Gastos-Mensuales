from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from .database import Base, engine
from .routers import categories, expenses

Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="Expenses API",
    version="1.0.0",
    description="API REST para gestión de gastos mensuales",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(categories.router)
app.include_router(expenses.router)


@app.get("/")
def health():
    return {"message": "Expenses API running"}
