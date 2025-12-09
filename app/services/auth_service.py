from app.repos.admin_repo import AdminRepository
from app.utils.security import create_access_token

class AuthService:
    def __init__(self, repo: AdminRepository):
        self.repo = repo

    def login(self, email: str, password: str) -> str | None:
        admin = self.repo.authenticate(email, password)
        if not admin:
            return None
        token_data = {"sub": admin.email, "id": admin.id}
        return create_access_token(token_data)
