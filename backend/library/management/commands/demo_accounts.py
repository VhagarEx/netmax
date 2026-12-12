from secrets import token_urlsafe

from django.conf import settings
from django.contrib.auth.models import User
from django.core.management.base import BaseCommand, CommandError
from django.db import transaction


class Command(BaseCommand):
    help = "Создать три локальные учётные записи для защиты ЛР 3"

    @transaction.atomic
    def handle(self, *args, **options):
        if not settings.DEBUG:
            raise CommandError("Только для локальной разработки с DEBUG=1")
        accounts = [
            ("anna_demo", "Анна", "Орлова", False),
            ("ivan_demo", "Иван", "Соколов", False),
            ("admin_demo", "Марк", "Волков", True),
        ]
        dest = settings.BASE_DIR.parent / ".local" / "lab3-accounts.txt"
        if dest.exists() or User.objects.filter(username__in=[a[0] for a in accounts]).exists():
            raise CommandError("Аккаунты или файл уже существуют. Данные не изменены.")
        dest.parent.mkdir(exist_ok=True)
        lines = []
        for username, first, last, admin in accounts:
            password = token_urlsafe(18)
            create = User.objects.create_superuser if admin else User.objects.create_user
            create(username, username + "@example.org", password, first_name=first, last_name=last)
            lines.append(f"{username}\t{password}\n")
        with dest.open("x", encoding="utf-8") as file:
            file.writelines(lines)
        self.stdout.write(f"Локальные данные входа сохранены в {dest}")
