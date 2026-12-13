"use client";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Hint } from "@/components/ui/tooltip";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowUpRight, Pencil, Star } from "lucide-react";
import { toast } from "sonner";
import { SearchInput } from "@/components/form/inputs";
import { Button } from "@/components/ui/button";
import { Artwork } from "@/features/catalog/media";
import type { Genre } from "@/features/catalog/api";
import type { Title } from "@/features/catalog/titles";

export function TitleTable({
  movies,
  genres,
}: {
  movies: Title[];
  genres: Genre[];
}) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [genre, setGenre] = useState("");
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    if (!params.has("saved") && !params.has("deleted")) return;
    const saved = movies.find((m) => String(m.id) === params.get("saved"));
    history.replaceState(null, "", location.pathname);
    if (saved)
      toast.success("Фильм сохранён", {
        action: {
          label: "Открыть",
          onClick: () => router.push("/titles/" + saved.id),
        },
      });
    else if (params.has("deleted")) toast.success("Фильм удалён");
  }, [movies, router]);
  const term = query.trim().toLowerCase();
  const rows = movies
    .filter(
      (movie) =>
        (!genre || movie.genre === genre) &&
        movie.name.toLowerCase().includes(term),
    )
    .reverse();
  return (
    <>
      <h1 className="type-page flex items-baseline gap-3">
        Фильмы
        <span
          className="font-sans text-lg font-medium text-muted-foreground"
          aria-live="polite"
        >
          {rows.length}
        </span>
      </h1>
      <div className="my-6 grid gap-3 sm:grid-cols-[minmax(0,1fr)_12rem]">
        <SearchInput
          value={query}
          onChange={setQuery}
          placeholder="Поиск по названию"
        />
        <Select
          value={genre || "__all__"}
          onValueChange={(value) => setGenre(value === "__all__" ? "" : value)}
        >
          <SelectTrigger aria-label="Жанр" className="w-full data-[size=default]:h-11">
            <SelectValue />
          </SelectTrigger>
          <SelectContent position="popper">
            <SelectItem value="__all__">Все жанры</SelectItem>
            {genres.map((g) => (
              <SelectItem key={g.id} value={g.name}>{g.name}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      <table className="w-full table-fixed text-left text-sm">
        <thead className="border-y border-border text-muted-foreground">
          <tr className="[&>th]:h-11 [&>th]:font-medium">
            <th className="pl-1">Фильм</th>
            <th className="hidden w-[18%] sm:table-cell">Жанр</th>
            <th className="hidden w-[11%] sm:table-cell">Год</th>
            <th className="hidden w-[12%] lg:table-cell">IMDb</th>
            <th className="w-[88px] text-right sm:w-32 sm:pr-3">Действия</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((movie) => (
            <tr
              key={movie.id}
              className="border-b border-border transition-colors hover:bg-surface/70"
            >
              <td className="py-3 pr-2 pl-1">
                <Link
                  href={"/admin/titles/" + movie.id + "/edit"}
                  prefetch={false}
                  className="flex items-center gap-3 font-medium hover:underline sm:gap-4"
                >
                  <span className="relative h-[60px] w-10 shrink-0 overflow-hidden rounded-tag">
                    <Artwork src={movie.posterPath} sizes="40px" />
                  </span>
                  <span className="wrap-anywhere">
                    {movie.name}
                    <span className="mt-1 block text-xs font-normal text-muted-foreground sm:hidden">
                      {movie.year} · {movie.genre}
                    </span>
                  </span>
                </Link>
              </td>
              <td className="hidden sm:table-cell">{movie.genre}</td>
              <td className="hidden tabular-nums sm:table-cell">
                {movie.year}
              </td>
              <td className="hidden lg:table-cell">
                {movie.rating != null ? (
                  <span className="inline-flex items-center gap-1.5 tabular-nums">
                    <Star className="size-3.5 fill-current text-rating" />
                    {movie.rating.toFixed(1)}
                  </span>
                ) : (
                  "—"
                )}
              </td>
              <td>
                <div className="flex justify-end">
                  <Hint label="Открыть на сайте">
                    <Button size="icon" variant="ghost" asChild>
                      <Link
                        prefetch={false}
                        href={"/titles/" + movie.id}
                        aria-label={"Открыть на сайте · " + movie.name}
                      >
                        <ArrowUpRight />
                      </Link>
                    </Button>
                  </Hint>
                  <Hint label="Изменить">
                    <Button size="icon" variant="ghost" asChild>
                      <Link
                        prefetch={false}
                        href={"/admin/titles/" + movie.id + "/edit"}
                        aria-label={"Изменить · " + movie.name}
                      >
                        <Pencil />
                      </Link>
                    </Button>
                  </Hint>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {!rows.length && (
        <div className="py-12 text-center">
          <p className="mb-4">Фильмы не найдены</p>
          {(genre || query) && (
            <Button
              variant="secondary"
              onClick={() => {
                setGenre("");
                setQuery("");
              }}
            >
              Сбросить фильтры
            </Button>
          )}
        </div>
      )}
    </>
  );
}
