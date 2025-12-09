from fastapi import FastAPI
from app.routers import auth, users
from app.db.base import Base
from app.db.session import engine

# Create all tables (for development only, Alembic recommended for prod)
Base.metadata.create_all(bind=engine)

app = FastAPI(title="FastAPI Admin + Users API")

# Include routers
app.include_router(auth.router)
app.include_router(users.router)
