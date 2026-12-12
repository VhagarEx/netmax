-- PostgreSQL · журнал Django, демонстрация в транзакции с откатом
BEGIN;
INSERT INTO "catalog_title" ("name", "year", "description", "genre_id", "poster_path", "backdrop_path", "slug", "minutes", "rating", "imdb", "trailer") VALUES ('Пример ЛР 2', 2024, 'Описание', 1, '', '', '', NULL, NULL, '', '') RETURNING "catalog_title"."id";
SELECT "catalog_title"."id", "catalog_title"."name", "catalog_title"."year", "catalog_title"."description", "catalog_title"."genre_id", "catalog_title"."poster_path", "catalog_title"."backdrop_path", "catalog_title"."slug", "catalog_title"."minutes", "catalog_title"."rating", "catalog_title"."imdb", "catalog_title"."trailer", "catalog_genre"."id", "catalog_genre"."name" FROM "catalog_title" INNER JOIN "catalog_genre" ON ("catalog_title"."genre_id" = "catalog_genre"."id") WHERE UPPER("catalog_title"."name"::text) LIKE UPPER('%Пример%') ORDER BY "catalog_title"."id" ASC;
UPDATE "catalog_title" SET "name" = 'Пример ЛР 2', "year" = 2023, "description" = 'Описание', "genre_id" = 1, "poster_path" = '', "backdrop_path" = '', "slug" = '', "minutes" = NULL, "rating" = NULL, "imdb" = '', "trailer" = '' WHERE "catalog_title"."id" = 19;
DELETE FROM "catalog_title" WHERE "catalog_title"."id" IN (19);
ROLLBACK;
