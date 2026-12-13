"use client";
import { useState } from "react";
import Link from "next/link";
import { BookmarkPlus, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { TitleCard, Artwork } from "@/features/catalog/media";
import { useViewer } from "@/features/auth/viewer";
import { EntryControls, labels } from "./controls";

export function Library() {
  const { user, entries } = useViewer();
  const [filter, setFilter] = useState("all");
  const filtered = entries.filter(
    (e) => filter === "all" || e.status === filter,
  );
  return (
    <div className="shell">
      <div className="mx-auto max-w-[1500px] pt-8 md:pt-12">
        <div className="mb-5 flex items-baseline gap-3">
          <h1 className="type-page">Избранное</h1>
          {user && <span className="text-xl text-muted-foreground tabular-nums">{entries.length}</span>}
        </div>
        {entries.length > 0 && (
          <div className="mb-6 flex flex-wrap gap-1 sm:gap-2">
            {Object.entries({ all: "Все", ...labels }).map(([key, label]) => (
              <Button
                variant={filter === key ? "default" : "secondary"}
                key={key}
                aria-pressed={filter === key}
                className="gap-1 px-2 text-xs sm:gap-2 sm:px-4 sm:text-sm"
                onClick={() => setFilter(key)}
              >
                {label}
                <span className="opacity-70 tabular-nums">
                  {key === "all" ? entries.length : entries.filter((e) => e.status === key).length}
                </span>
              </Button>
            ))}
          </div>
        )}
        {filtered.length ? (
          <div className="grid grid-cols-2 gap-x-3 gap-y-7 sm:grid-cols-3 sm:gap-x-5 lg:grid-cols-4 xl:grid-cols-5">
            {filtered.map((entry, index) => (
              <article key={entry.id} className="relative flex min-w-0 flex-col">
                <TitleCard linked hideBadge priority={index < 5} movie={entry.title} />
                <EntryControls entry={entry} />
              </article>
            ))}
          </div>
        ) : entries.length ? (
          <div className="py-16 text-center">
            <p className="mb-4 text-muted-foreground">Здесь пока нет фильмов</p>
            <Button variant="secondary" onClick={() => setFilter("all")}>
              Показать все
            </Button>
          </div>
        ) : (
          <section className="flex min-h-[55vh] flex-col items-center justify-center py-10 text-center">
            <div className="relative mb-9 h-36 w-60" aria-hidden>
              {["interstellar", "batman", "dune"].map((slug, i) => (
                <div
                  key={slug}
                  className={
                    "absolute top-0 h-36 w-24 overflow-hidden rounded-media shadow-2xl ring-1 ring-white/15 " +
                    [
                      "left-3 -rotate-12",
                      "right-3 rotate-12",
                      "left-[72px] -translate-y-3",
                    ][i]
                  }
                >
                  <Artwork
                    priority
                    src={"/posters/" + slug + ".jpg"}
                    sizes="96px"
                  />
                </div>
              ))}
              <span className="absolute -bottom-3 left-[98px] grid size-11 place-items-center rounded-full bg-primary text-primary-foreground">
                <BookmarkPlus size={22} />
              </span>
            </div>
            <h2 className="type-section">
              {user ? "В избранном пока пусто" : "Сохраняй фильмы на потом"}
            </h2>
            <p className="mt-2 mb-6 max-w-sm text-pretty text-muted-foreground">
              {user
                ? "Нажми «В избранное» на странице фильма, чтобы вернуться к нему позже."
                : "Войди, чтобы собрать свою подборку и отмечать просмотренные фильмы."}
            </p>
            <Button asChild>
              <Link href={user ? "/catalog" : "/login?next=/library"}>
                {user ? "Перейти в каталог" : "Войти"}
                <ArrowRight />
              </Link>
            </Button>
          </section>
        )}
      </div>
    </div>
  );
}
