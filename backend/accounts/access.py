from ninja.errors import HttpError
from ninja.security.session import SessionAuth


class AdminSession(SessionAuth):
    def authenticate(self, request, key):
        user = super().authenticate(request, key)
        if user and not user.is_superuser:
            raise HttpError(403, "Требуются права администратора")
        return user


admin_only = AdminSession()
