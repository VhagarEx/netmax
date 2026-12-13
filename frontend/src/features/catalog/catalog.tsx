"use client";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { useEffect, useState } from "react";
import { SearchInput } from "@/components/form/inputs";
import { Button } from "@/components/ui/button";
import { Empty, EmptyTitle } from "@/components/ui/empty";
import { GenreFilter } from "./genre-filter";
import { Artwork, TitleCard, TitleMetadata } from "./media";
import { FavoriteHeart } from "@/features/library/controls";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { getGenres, getTitles } from "./api";
import type { Title } from "./titles";

const grid = "grid grid-cols-2 gap-x-3 gap-y-7 sm:grid-cols-3 sm:gap-x-5 lg:grid-cols-4 xl:grid-cols-5";

function SingleResult({ movie }: { movie: Title }) {
  const href = "/titles/" + movie.id;
  return (
    <article className="grid items-center gap-6 overflow-hidden rounded-media bg-surface md:grid-cols-2 md:gap-9">
      <div className="relative aspect-video w-full self-stretch md:aspect-auto md:min-h-80">
        <Link href={href} aria-label={movie.name} className="absolute inset-0">
        <Artwork
          priority
          src={movie.backdropPath || movie.posterPath}
          sizes="(max-width: 767px) 100vw, 50vw"
          className={movie.backdropPath ? "object-cover" : "object-contain"}
        />
        </Link>
        <FavoriteHeart movie={movie} />
      </div>
      <div className="grid min-w-0 gap-4 px-5 pb-6 md:py-9 md:pr-9 md:pl-0">
        <h2 className="font-display text-3xl font-semibold wrap-anywhere lg:text-4xl">
          <Link href={href}>{movie.name}</Link>
        </h2>
        <TitleMetadata movie={movie} />
        <p className="line-clamp-4 leading-relaxed text-muted-foreground wrap-anywhere">{movie.synopsis}</p>
        <div className="mt-2 flex flex-wrap gap-3">
          <Button asChild><Link href={href}>Подробнее</Link></Button>
        </div>
      </div>
    </article>
  );
}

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
  const sort = params.get("sort") ?? "default";
  const found = [...(result?.rows ?? [])];
  if (sort === "rating") found.sort((a, b) => (b.rating ?? -1) - (a.rating ?? -1));
  if (sort === "year") found.sort((a, b) => b.year - a.year);
  if (sort === "name") found.sort((a, b) => a.name.localeCompare(b.name, "ru"));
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
        <div className="grid items-center gap-3 sm:grid-cols-[1fr_12rem] lg:grid-cols-[1fr_minmax(18rem,28rem)_12rem]">
          <div className="flex items-baseline gap-3 sm:col-span-2 lg:col-span-1">
            <h1 className="type-page">Каталог</h1>
            <span className="text-xl text-muted-foreground tabular-nums" aria-live="polite">
              {pending ? "…" : result?.rows && <><span className="sr-only">Найдено фильмов: </span>{found.length}</>}
            </span>
          </div>
          <SearchInput
            id="search"
            placeholder="Найти фильм"
            className="scroll-mt-64"
            value={query}
            onChange={(value) => filter(value, genre)}
          />
          <Select value={sort} onValueChange={(value) => {
            const url = new URL(location.href);
            if (value === "default") url.searchParams.delete("sort");
            else url.searchParams.set("sort", value);
            history.replaceState(null, "", url);
          }}>
            <SelectTrigger aria-label="Сортировка" className="w-full">
              <SelectValue />
            </SelectTrigger>
            <SelectContent position="popper">
              <SelectItem value="default">По умолчанию</SelectItem>
              <SelectItem value="rating">По рейтингу</SelectItem>
              <SelectItem value="year">Сначала новые</SelectItem>
              <SelectItem value="name">По алфавиту</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <GenreFilter
          genres={genres ?? []}
          value={genre}
          onChange={(value) => filter(query, value)}
        />
      </div>
      {pending ? (
        <div className={grid} aria-label="Загрузка…">
          {Array.from({ length: 5 }, (_, i) => (
            <div
              key={i}
              className="aspect-[2/3] animate-pulse rounded-media bg-surface"
            />
          ))}
        </div>
      ) : !result?.rows ? (
        <div role="alert">
          <p className="mb-3">Не удалось загрузить каталог</p>
          <Button onClick={() => retry(attempt + 1)}>Повторить</Button>
        </div>
      ) : found.length === 1 ? (
        <SingleResult movie={found[0]} />
      ) : found.length ? (
        <div
          onClickCapture={(event) =>
            (event.target as Element).closest("a") &&
            history.replaceState(
              { ...history.state, catalogY: window.scrollY },
              "",
            )
          }
          className={grid}
        >
          {found.map((movie, index) => (
            <article key={movie.id} className="relative min-w-0">
              <TitleCard priority={index < 5} movie={movie} linked hideBadge />
              <FavoriteHeart movie={movie} />
            </article>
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
