"use client";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { SearchInput } from "@/components/form/inputs";
import { Button } from "@/components/ui/button";
import { Empty, EmptyTitle } from "@/components/ui/empty";
import { GenreFilter } from "./genre-filter";
import { TitleCard } from "./media";
import { TitleDialog } from "./title-dialog";
import { titles, type Title } from "./titles";

const genres = Array.from(new Set(titles.map((movie) => movie.genre)));
export function Catalog() {
  const params = useSearchParams();
  const [query, setQuery] = useState(params.get("q") ?? "");
  const choice = params.get("genre") ?? "Все";
  const genre = genres.includes(choice) ? choice : "Все";
  const [selected, selectMovie] = useState<Title>();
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
  const term = query.trim().toLowerCase();
  const found = titles.filter(
    (movie) =>
      (genre === "Все" || movie.genre === genre) &&
      movie.name.toLowerCase().includes(term),
  );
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
          genres={genres}
          value={genre}
          onChange={(value) => filter(query, value)}
        />
        <p className="type-meta" aria-live="polite">
          Найдено фильмов: {found.length}
        </p>
      </div>
      {found.length ? (
        <div className="grid grid-cols-1 gap-x-5 gap-y-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {found.map((movie, index) => (
            <TitleCard
              priority={index < 4}
              key={movie.id}
              movie={movie}
              onOpen={selectMovie}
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
      <TitleDialog selected={selected} onClose={() => selectMovie(undefined)} />
    </>
  );
}
