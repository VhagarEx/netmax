# Netmax

[Подготовка к защите всех трёх лабораторных](docs/defense.md) · архитектура, разбор кода, вопросы и репетиция.

ЛР 3 · Next.js, Django Ninja и PostgreSQL. [Роли, схема базы и сценарий защиты](docs/lab-3.md) · [ЛР 2](docs/lab-2.md) · [Дизайн и планы просмотра](DESIGN.md).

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

## Повторный запуск с локальным PostgreSQL на Windows

Если в рабочей копии уже создан переносной кластер `.local/data` на порту 55432, после перезагрузки запустите его из корня проекта. Папка `.local` исключена из Git.

```powershell
$pg = ".local/node_modules/@embedded-postgres/windows-x64/native/bin/pg_ctl.exe"
& $pg -D .local/data -l .local/db.log -o "-p 55432 -h 127.0.0.1" start
backend/.venv/Scripts/python backend/manage.py runserver 127.0.0.1:8000
```

Во втором терминале откройте frontend и запустите `npm run dev`. Повторная загрузка фильмов не нужна.

## Доступ и демонстрационные аккаунты

При переходе с ЛР 2 из каталога backend выполните `.venv/Scripts/python manage.py migrate` и перезапустите оба сервера. Уже заполненный каталог повторно загружать не нужно.

Для локальной защиты при DEBUG=1 один раз выполните `.venv/Scripts/python manage.py demo_accounts`. Команда создаёт двух зрителей anna_demo, ivan_demo и администратора admin_demo. Логины и случайные пароли записываются в .local/lab3-accounts.txt в корне рабочей копии. Этот файл исключён из Git. При повторном запуске команда не заменяет существующие аккаунты. Для собственного администратора используйте `.venv/Scripts/python manage.py createsuperuser`.

Открывайте Next.js и Django на одном имени хоста. По умолчанию для локального фронтенда разрешены localhost и 127.0.0.1 на портах 3000 и 3001. Для другого адреса настройте FRONTEND_ORIGINS в backend/.env через запятую. Выключайте LOG_SQL при работе с учётными записями.

## Страницы

- [Карточка фильма](http://localhost:3000/titles/6) открывается с главной и из каталога. Действия управления доступны в отдельной [панели Netmax Admin](http://localhost:3000/admin). Название фильма и карандаш открывают форму изменения и удаления, стрелка ведёт на зрительскую страницу.
- [Добавить фильм](http://localhost:3000/admin/titles/new) позволяет указать путь к файлу из frontend/public/posters, например /posters/dune.jpg. Без файла отображается заглушка.
- [Каталог](http://localhost:3000/catalog) ищет по части названия и фильтрует фильмы по жанру. Ссылку на результат можно скопировать из адресной строки.
- [Регистрация](http://localhost:3000/register) создаёт зрителя через Django. Логин уникален. Email обязателен.
- [Вход](http://localhost:3000/login) открывает сессию по логину и паролю. Выход доступен через меню профиля.
- [Мой список](http://localhost:3000/library) хранит фильмы со статусами «Буду смотреть» и «Посмотрел».
- [Пользователи](http://localhost:3000/admin/users) и [списки зрителей](http://localhost:3000/admin/library) открываются только администратору. [Django Admin](http://localhost:8000/django-admin/) работает на сервере Django.

## Витрина компонентов

При запущенном `npm run dev` откройте [localhost:3000/ui](http://localhost:3000/ui). В production маршрут возвращает 404. Дизайн описан в [DESIGN.md](DESIGN.md).

- **Ctrl+K** или **⌘K** открывает поиск по разделам и именам компонентов. На телефоне нажмите лупу.
- Нажмите на цвет для копирования HEX или на иконку для копирования имени Lucide.
- В витрине можно переключать кадры и постеры, открывать карточки и фильтровать фильмы. «В список» хранит выбор до перезагрузки. «Трейлер» открывает YouTube в новой вкладке.
- [Плеер](http://localhost:3000/ui#player) демонстрирует таймлайн и метки качества без видеопотока. Перемотка обновляет прогресс под карточками.
- Формы и переходы в демонстрационной шапке показывают состояния интерфейса без отправки данных.

В учебной подборке 18 фильмов. Постеры и кадры взяты из [TMDB](https://www.themoviedb.org/) и [MetaHub](https://images.metahub.space/poster/medium/tt1375666/img), метаданные сверены с [Cinemeta](https://v3-cinemeta.strem.io/meta/movie/tt1375666.json). Рейтинги IMDb сохранены в локальном наборе. У фильмов с идентификатором IMDb есть ссылка на страницу рейтинга.

Источники широких кадров для баннера — [Дюна](https://hdqwalls.com/wallpaper/3840x2400/timothee-chalamet-as-paul-atreides-in-dune-2), [Интерстеллар](https://www.imdb.com/title/tt0816692/characters/nm0004747/), [Бэтмен](https://as.com/us/tikitakas/revelan-escena-eliminada-de-the-batman-con-el-joker-de-barry-keoghan-n/). Перед публичным выпуском следует проверить права на изображения.

## Структура frontend

| Путь | Назначение |
| --- | --- |
| `src/app/` | Маршруты, общий корневой layout и подключение Tailwind в `globals.css` |
| `src/features/catalog/` | Данные фильмов, карточки, полки и диалог фильма |
| `src/features/home/` | «Фильмы недели» и подборки главной |
| `src/features/auth/` | Сессия, профиль, регистрация и вход |
| `src/features/library/` | Личный список и статусы просмотра |
| `src/components/ui/` | Базовые компоненты shadcn/ui с темой Netmax |
| `src/components/brand/` и `src/components/form/` | Логотип, шапка, футер, поля поиска и пароля |
| `src/app/ui/` | Витрина для разработки |
| `src/lib/` | Общие функции, включая `cn` для объединения CSS-классов |
| `public/posters/`, `public/stills/`, `public/weekly/` | Локальные постеры, кадры и баннеры |

В импортах `@/` указывает на `src/`. Страницы собираем из модулей в `features/`. Поиск относится к `catalog`, проверка регистрации — к `auth`. Общие компоненты не зависят от этих модулей.

В `components.json` заданы пути для shadcn/ui. Токены темы и классы типографики находятся в `src/app/globals.css`. Oswald и Inter подключены локально через Fontsource.

## Проверки

Из каталога `frontend/` запустите

```sh
npm run lint
npm run typecheck
npm run build
```
