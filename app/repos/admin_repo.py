from sqlalchemy.orm import Session
from app.models.admin import Admin
from app.utils.security import hash_password, verify_password

class AdminRepository:

    def __init__(self, db: Session):
        self.db = db

    def create(self, email: str, password: str) -> Admin:
        hashed_pw = hash_password(password)
        admin = Admin(email=email, password=hashed_pw)
        self.db.add(admin)
        self.db.commit()
        self.db.refresh(admin)
        return admin

    def get_by_email(self, email: str) -> Admin | None:
        return self.db.query(Admin).filter(Admin.email == email).first()

    def authenticate(self, email: str, password: str) -> Admin | None:
        admin = self.get_by_email(email)
        if admin and verify_password(password, admin.password):
            return admin
        return None
