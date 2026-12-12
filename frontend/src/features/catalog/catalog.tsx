"use client";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { SearchInput } from "@/components/form/inputs";
import { Button } from "@/components/ui/button";
import { Empty, EmptyTitle } from "@/components/ui/empty";
import { GenreFilter } from "./genre-filter";
import { TitleCard } from "./media";
import { getGenres, getTitles } from "./api";
import type { Title } from "./titles";

export function Catalog() {
  const params = useSearchParams();
  const [query, setQuery] = useState(params.get("q") ?? "");
  const [genres, setGenres] = useState<string[]>();
  const choice = params.get("genre") ?? "Все";
  const genre = genres?.includes(choice) ? choice : "Все";
  const [attempt, retry] = useState(0);
  const term = query.trim();
  const key = JSON.stringify([term, choice, attempt]);
  const [result, setResult] = useState<{ key: string; rows?: Title[] }>();
  const pending = result?.key !== key;
  const found = result?.rows ?? [];
  useEffect(() => {
    const controller = new AbortController();
    const timer = setTimeout(
      async () => {
        try {
          if (!genres) {
            const list = await getGenres(controller.signal);
            if (!controller.signal.aborted) setGenres(list.map((g) => g.name));
            return;
          }
          const rows = await getTitles(term, genre, controller.signal);
          if (!controller.signal.aborted) setResult({ key, rows });
        } catch {
          if (!controller.signal.aborted) setResult({ key });
        }
      },
      term && genres ? 200 : 0,
    );
    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [term, genre, genres, key]);
  useEffect(() => {
    if (pending || !result?.rows) return;
    const pos = history.state?.catalogY;
    if (typeof pos === "number") window.scrollTo(0, pos);
  }, [pending, result]);
  useEffect(() => {
    if (location.hash === "#search") {
      document.getElementById("search")?.focus({ preventScroll: true });
      history.replaceState(null, "", location.pathname + location.search);
    }
  }, []);
  function filter(text: string, choice: string) {
    setQuery(text);
    const url = new URL(location.href);
    if (text.trim()) url.searchParams.set("q", text.trim());
    else url.searchParams.delete("q");
    if (choice !== "Все") url.searchParams.set("genre", choice);
    else url.searchParams.delete("genre");
    history.replaceState(null, "", url);
  }
  return (
    <>
      <div className="mb-6 grid gap-5">
        <label className="sr-only" htmlFor="search">
          Название фильма
        </label>
        <SearchInput
          id="search"
          className="scroll-mt-64"
          value={query}
          onChange={(value) => filter(value, genre)}
        />
        <GenreFilter
          genres={genres ?? []}
          value={genre}
          onChange={(value) => filter(query, value)}
        />
        <p className="type-meta" aria-live="polite">
          {pending
            ? "Загрузка…"
            : result?.rows
              ? "Найдено фильмов: " + found.length
              : "Не удалось загрузить каталог"}
        </p>
      </div>
      {pending ? (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {Array.from({ length: 4 }, (_, i) => (
            <div
              key={i}
              className="aspect-[2/3] animate-pulse rounded-media bg-surface"
            />
          ))}
        </div>
      ) : !result?.rows ? (
        <Button onClick={() => retry(attempt + 1)}>Повторить</Button>
      ) : found.length ? (
        <div
          onClickCapture={() =>
            history.replaceState(
              { ...history.state, catalogY: window.scrollY },
              "",
            )
          }
          className="grid grid-cols-1 gap-x-5 gap-y-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
        >
          {found.map((movie, index) => (
            <TitleCard
              priority={index < 4}
              key={movie.id}
              movie={movie}
              linked
            />
          ))}
        </div>
      ) : (
        <Empty>
          <EmptyTitle>Фильмы не найдены</EmptyTitle>
          <p className="max-w-full text-wrap text-muted-foreground wrap-anywhere">
            {query.trim() && "«" + query.trim() + "»"}
            {genre !== "Все" && " · " + genre}
          </p>
          <Button
            variant="secondary"
            onClick={() => {
              filter("", "Все");
              document.getElementById("search")?.focus();
            }}
          >
            Сбросить поиск
          </Button>
        </Empty>
      )}
    </>
  );
}
