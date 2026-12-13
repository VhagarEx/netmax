# Netmax

Каталог фильмов с личными списками пользователей. Next.js, Django Ninja и PostgreSQL.

## Запуск с нуля

Проверено на Node.js 24, npm 11, Python 3.12 и PostgreSQL 17. Каталог меняет только администратор Django с правами superuser. Запускайте проект только локально.

1. В PostgreSQL создайте пользователя netmax с паролем и базу netmax с этим владельцем. Например, в psql от администратора выполните по очереди

```sql
CREATE ROLE netmax LOGIN;
\password netmax
CREATE DATABASE netmax OWNER netmax ENCODING 'UTF8';
```

2. Из корня репозитория в PowerShell подготовьте Django.

```powershell
cd backend
python -m venv .venv
.venv/Scripts/python -m pip install -r requirements.txt
Copy-Item .env.example .env
.venv/Scripts/python -c "import secrets; print(secrets.token_urlsafe(48))"
```

Сохраните полученную строку в SECRET_KEY и пароль базы в PGPASSWORD в backend/.env. Проверьте PGPORT. При повторном запуске сохраните существующий .env. Для поиска по кириллице нужна локаль базы с поддержкой регистра русских букв.

```powershell
.venv/Scripts/python manage.py migrate
.venv/Scripts/python manage.py loaddata films
.venv/Scripts/python manage.py runserver 127.0.0.1:8000
```

Начальный набор содержит 18 фильмов и 9 жанров. Загружайте его один раз на пустой базе, повторная загрузка перезапишет одноимённые ID. [Swagger](http://127.0.0.1:8000/api/docs) показывает операции API. Для тестов выполните `.venv/Scripts/python manage.py test` с ролью, которой разрешено создавать тестовую базу.

3. Во втором терминале из корня репозитория запустите Next.js.

```powershell
cd frontend
npm ci
npm run dev
```

Откройте [главную](http://localhost:3000). Next.js перенаправляет /api на Django. Если порт Django другой, укажите API_ORIGIN в frontend/.env.local до запуска или сборки, например `API_ORIGIN=http://127.0.0.1:8001`. Для проверки выполните `npm run lint`, `npm run typecheck` и `npm run build`.
