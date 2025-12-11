from fastapi import FastAPI
from app.routers import auth, users
from app.db.base import Base
from app.db.session import engine
from fastapi.middleware.cors import CORSMiddleware

# Create all tables (for development only, Alembic recommended for prod)
Base.metadata.create_all(bind=engine)

app = FastAPI(title="FastAPI Admin + Users API")

origins = [
    "http://localhost:5173",  # React dev server
    "http://localhost:3000",  # if using create-react-app
    "*",                      # or allow all (not recommended for production)
]
app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers
app.include_router(auth.router)
app.include_router(users.router)
