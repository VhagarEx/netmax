# ЛР 3 · Аккаунты, роли и личная библиотека

[Запуск](../README.md) · [Структура PostgreSQL](schema.sql) · [Проверки доступа](../backend/library/tests.py)

## Связи в рабочей БД

```mermaid
erDiagram
  auth_user ||--o{ library_watchlistentry : "владеет"
  catalog_title ||--o{ library_watchlistentry : "сохранён в списке"
  catalog_genre ||--o{ catalog_title : "объединяет фильмы"
  auth_user {
    integer id PK
    varchar username UK
    varchar first_name
    varchar last_name
    varchar email
    varchar password "хеш"
    boolean is_superuser
    boolean is_staff
    boolean is_active
    timestamptz date_joined
    timestamptz last_login
  }
  library_watchlistentry {
    bigint id PK
    integer user_id FK
    bigint title_id FK
    varchar status "planned или watched"
    timestamptz created_at
  }
  catalog_title {
    bigint id PK
    bigint genre_id FK
    varchar name
    smallint year
    text description
    varchar poster_path
    varchar backdrop_path
    varchar slug
    smallint minutes
    decimal rating
    varchar imdb
    varchar trailer
  }
  catalog_genre {
    bigint id PK
    varchar name UK
  }
  django_session {
    varchar session_key PK
    text session_data
    timestamptz expire_date
  }
  auth_user ||--o{ auth_user_groups : member
  auth_group ||--o{ auth_user_groups : group
  auth_group ||--o{ auth_group_permissions : grants
  auth_permission ||--o{ auth_group_permissions : permission
  auth_user ||--o{ auth_user_user_permissions : grants
  auth_permission ||--o{ auth_user_user_permissions : permission
  django_content_type ||--o{ auth_permission : model
  auth_user ||--o{ django_admin_log : actor
  django_content_type o|--o{ django_admin_log : model
```

Пара `(user_id, title_id)` уникальна. При удалении записи фильм остаётся в каталоге. При удалении фильма через Django его записи из списков удаляются каскадно. ID вошедшего пользователя Django хранит в данных сессии, прямого внешнего ключа на пользователя у django_session нет. Таблица django_migrations хранит историю миграций.

Файл schema.sql содержит структуру 13 таблиц без данных. Для независимой проверки используйте пустую базу и `psql -v ON_ERROR_STOP=1 -d netmax_empty -f docs/schema.sql`. Для установки проекта используйте только migrate.

## Демонстрация

Откройте три независимых профиля браузера, чтобы у каждого была своя сессия. Список логинов и пароли для локальной защиты создаёт `python manage.py demo_accounts` при DEBUG=1.

1. Зарегистрируйте зрителя. Проверьте короткий пароль, ошибку в email и повторный логин. После создания аккаунта форма предложит войти.
2. Откройте /titles/6, нажмите «В мой список», войдите как anna_demo. Сначала проверьте ошибочный пароль. После входа вернитесь к фильму автоматически и сохраните его. Проверьте отметку на постере и раздел «Моё». Измените статус на «Посмотрел» и обновите страницу.
3. В другом профиле войдите как ivan_demo. Убедитесь, что чужой список не виден и /admin недоступен. Команда `python manage.py test library` проверяет чтение, изменение и удаление чужой записи, повторное добавление, блокировку записи в каталог и запросы без CSRF.
4. Под admin_demo откройте /admin/users и /admin/library. Найдите запись anna_demo, выберите «Буду смотреть». Обновите список Анны. Штатный Django Admin доступен на сервере Django по адресу /django-admin/library/watchlistentry/.
5. Под anna_demo удалите запись и откройте /titles/6. Фильм остался. Выйдите через меню профиля и снова откройте /library. Гость видит приглашение войти.

## HTTP и права

- Регистрация, вход и выход используют POST /api/auth/register, /api/auth/login и /api/auth/logout. GET /api/auth/session возвращает текущий профиль. Перед изменениями фронтенд запрашивает /api/auth/csrf и отправляет токен в X-CSRFToken.
- GET и POST /api/library читают и пополняют личный список. GET, PATCH и DELETE /api/library/{id} обращаются к записи текущего пользователя. Чужой ID даёт 404. При дублировании записи сервер возвращает 409.
- Только superuser получает GET /api/auth/users, GET /api/library/all и PATCH /api/library/all/{id} и может менять каталог. Гостю для доступа к личному API требуется сессия. Роль из публичной формы не принимается.
