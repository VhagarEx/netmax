# Netmax

Фронтенд для ЛР 1 «Адаптивный каталог фильмов». Используем Next.js с App Router, React, TypeScript и Tailwind CSS.

## Запуск

Проект проверен на Node.js 24 и npm 11. Из корня репозитория выполните

```sh
cd frontend
npm ci
npm run dev
```

Откройте [localhost:3000](http://localhost:3000). На главной «Фильмы недели» переключаются кнопками, свайпом и клавишами ← → при фокусе в баннере. Кнопка «Подробнее» и карточки подборок открывают описание фильма. Для запуска не нужны сервер Django и переменные окружения.

## Витрина компонентов

При запущенном `npm run dev` откройте [localhost:3000/ui](http://localhost:3000/ui). В production маршрут возвращает 404. Дизайн описан в [DESIGN.md](DESIGN.md).

- **Ctrl+K** или **⌘K** открывает поиск по разделам и именам компонентов. На телефоне нажмите лупу.
- Нажмите на цвет для копирования HEX или на иконку для копирования имени Lucide.
- В витрине можно переключать кадры и постеры, открывать карточки и фильтровать фильмы. «В список» хранит выбор до перезагрузки. «Трейлер» открывает YouTube в новой вкладке.
- [Плеер](http://localhost:3000/ui#player) демонстрирует таймлайн и метки качества без видеопотока. Перемотка обновляет прогресс под карточками.
- Формы и переходы в демонстрационной шапке показывают состояния интерфейса без отправки данных.

В учебной подборке 18 фильмов. Постеры и кадры взяты из [TMDB](https://www.themoviedb.org/) и [MetaHub](https://images.metahub.space/poster/medium/tt1375666/img), метаданные сверены с [Cinemeta](https://v3-cinemeta.strem.io/meta/movie/tt1375666.json). Рейтинги IMDb сохранены в локальном наборе. В диалоге каждого фильма есть ссылка на IMDb.

Источники широких кадров для баннера — [Дюна](https://hdqwalls.com/wallpaper/3840x2400/timothee-chalamet-as-paul-atreides-in-dune-2), [Интерстеллар](https://www.imdb.com/title/tt0816692/characters/nm0004747/), [Бэтмен](https://as.com/us/tikitakas/revelan-escena-eliminada-de-the-batman-con-el-joker-de-barry-keoghan-n/). Перед публичным выпуском следует проверить права на изображения.

## Структура frontend

| Путь | Назначение |
| --- | --- |
| `src/app/` | Маршруты, общий корневой layout и подключение Tailwind в `globals.css` |
| `src/features/catalog/` | Данные фильмов, карточки, полки и диалог фильма |
| `src/features/home/` | «Фильмы недели» и подборки главной |
| `src/features/auth/` | Типы полей входа и регистрации |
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
