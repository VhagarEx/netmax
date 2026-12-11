"use client";
import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Info } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Artwork, TitleMetadata } from "@/features/catalog/media";
import { Trailer } from "@/features/catalog/title-dialog";
import type { Title } from "@/features/catalog/titles";
import styles from "./weekly.module.css";

function FilmName({ movie }: { movie: Title }) {
  if (movie.slug !== "dune")
    return <h1 className={styles.title}>{movie.name}</h1>;
  return (
    <h1 className={styles.dune}>
      <span className="sr-only">{movie.name}</span>
      <svg
        viewBox="0 0 360 64"
        stroke="currentColor"
        strokeWidth="3.5"
        fill="none"
        aria-hidden
      >
        <path d="M2 63V52H70V63 M9 52L35 3H37L63 52 M107 2V54 M107 28H128 M221 2V54 M221 28H275 M275 2V54 M302 54L330 3H332L359 54" />
        <ellipse cx="156" cy="28" rx="28" ry="25.5" />
      </svg>
      <span aria-hidden>Часть вторая</span>
    </h1>
  );
}

export function Weekly({
  movies,
  onOpen,
}: {
  movies: Title[];
  onOpen: (movie: Title) => void;
}) {
  const [index, setIndex] = useState(0);
  const start = useRef<{ x: number; y: number } | null>(null);
  const movie = movies[index];
  const src = "/weekly/" + movie.slug + ".jpg";
  function shift(step: number) {
    setIndex((i) => (i + step + movies.length) % movies.length);
  }
  return (
    <section
      className={styles.weekly}
      aria-label="Фильмы недели"
      aria-roledescription="Карусель"
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
          event.preventDefault();
          shift(event.key === "ArrowRight" ? 1 : -1);
        }
      }}
      onTouchStart={(event) => {
        const touch = event.touches[0];
        start.current =
          event.touches.length === 1
            ? { x: touch.clientX, y: touch.clientY }
            : null;
      }}
      onTouchEnd={(event) => {
        if (!start.current) return;
        const touch = event.changedTouches[0];
        const dx = touch.clientX - start.current.x;
        const dy = touch.clientY - start.current.y;
        start.current = null;
        if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5)
          shift(dx < 0 ? 1 : -1);
      }}
    >
      <div className={styles.glow} aria-hidden>
        <Artwork src={src} priority sizes="160px" />
      </div>
      <div className="shell">
        <div className={styles.frame} data-film={movie.slug}>
          <div className={styles.art} key={movie.slug}>
            <Artwork
              src={src}
              priority
              sizes="(max-width: 640px) 185vw, (max-width: 1600px) 100vw, 1472px"
            />
          </div>
          <div className={styles.label}>Фильмы недели</div>
          <div aria-live="polite" aria-atomic="true" className={styles.copy}>
            <span className="sr-only">
              {index + 1} из {movies.length}
            </span>
            <FilmName movie={movie} />
            <TitleMetadata movie={movie} />
            <p>{movie.synopsis}</p>
          </div>
          <div className={styles.controls}>
            <div className="flex flex-wrap gap-2 sm:gap-3">
              <Trailer movie={movie} />
              <Button
                className="px-3 sm:px-5"
                variant="glass"
                aria-haspopup="dialog"
                onClick={() => onOpen(movie)}
              >
                <Info className="size-[18px]" />
                Подробнее
              </Button>
            </div>
            <div className={styles.pager}>
              <div
                className="flex items-center gap-1"
                aria-label="Выбор фильма"
                role="group"
              >
                {movies.map((m, i) => (
                  <button
                    key={m.id}
                    aria-label={m.name}
                    aria-pressed={i === index}
                    onClick={() => setIndex(i)}
                  />
                ))}
              </div>
              <div className="hidden gap-2 sm:flex">
                {[-1, 1].map((step) => (
                  <Button
                    key={step}
                    size="icon"
                    className="rounded-full"
                    variant="glass"
                    aria-label={
                      step === 1 ? "Следующий фильм" : "Предыдущий фильм"
                    }
                    onClick={() => shift(step)}
                  >
                    {step === 1 ? (
                      <ChevronRight className="size-[22px]" />
                    ) : (
                      <ChevronLeft className="size-[22px]" />
                    )}
                  </Button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
