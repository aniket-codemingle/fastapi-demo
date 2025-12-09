from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from app.schemas.admin import AdminCreate
from app.deps import get_db
from app.repos.admin_repo import AdminRepository
from app.services.auth_service import AuthService

router = APIRouter(prefix="/auth", tags=["Auth"])

@router.post("/register", status_code=201)
def register(admin_in: AdminCreate, db: Session = Depends(get_db)):
    admin_repo = AdminRepository(db)
    if admin_repo.get_by_email(admin_in.email):
        raise HTTPException(status_code=400, detail="Admin already exists")
    admin = admin_repo.create(admin_in.email, admin_in.password)
    return {"id": admin.id, "email": admin.email}

@router.post("/login")
def login(admin_in: AdminCreate, db: Session = Depends(get_db)):
    admin_repo = AdminRepository(db)
    auth_service = AuthService(admin_repo)
    token = auth_service.login(admin_in.email, admin_in.password)
    if not token:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid credentials")
    return {"access_token": token, "token_type": "bearer"}
