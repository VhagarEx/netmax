# Netmax

Каталог фильмов с поиском и избранным на Next.js и Django Ninja.

## Установка

Node.js 24, Python 3.12 и PostgreSQL 17. Команды для PowerShell выполняйте из корня проекта.

Создайте роль и базу в psql от имени администратора.

```sql
CREATE ROLE netmax LOGIN;
\password netmax
CREATE DATABASE netmax OWNER netmax ENCODING 'UTF8';
```

Установите зависимости и сгенерируйте секретный ключ.

```powershell
npm.cmd ci --prefix frontend
cd backend
python -m venv .venv
.venv/Scripts/python -m pip install -r requirements.txt
if (!(Test-Path .env)) { Copy-Item .env.example .env }
.venv/Scripts/python -c "import secrets; print(secrets.token_urlsafe(48))"
```

В `backend/.env` укажите полученный ключ в `SECRET_KEY`, пароль базы в `PGPASSWORD` и порт PostgreSQL в `PGPORT`.

В папке `backend` примените миграции. Фильмы загружайте только один раз в пустую базу.

```powershell
.venv/Scripts/python manage.py migrate
.venv/Scripts/python manage.py loaddata films
```

## Локальный запуск

При работающем PostgreSQL запустите серверы в двух терминалах из корня проекта.

```powershell
backend/.venv/Scripts/python backend/manage.py runserver 127.0.0.1:8000
```

```powershell
npm.cmd --prefix frontend run dev -- -H 127.0.0.1
```

[Сайт](http://127.0.0.1:3000) · [Swagger](http://127.0.0.1:8000/api/docs)
