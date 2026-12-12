"use client";
import Link from "next/link";
import { useCallback, useSyncExternalStore } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, Info } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Artwork, TitleMetadata } from "@/features/catalog/media";
import { Trailer } from "@/features/catalog/title-dialog";
import type { Title } from "@/features/catalog/titles";
import styles from "./weekly.module.css";

function FilmName({ movie }: { movie: Title }) {
  if (movie.slug !== "dune" || movie.name !== "Дюна: Часть вторая")
    return (
      <h1 className={styles.title + " line-clamp-2 wrap-anywhere"}>
        {movie.name}
      </h1>
    );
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

export function Weekly({ movies }: { movies: Title[] }) {
  const reduced = useReducedMotion();
  const [viewport, api] = useEmblaCarousel({
    loop: true,
    duration: reduced ? 0 : 24,
    watchDrag: (_, event) =>
      !(event.target instanceof Element && event.target.closest("button, a")),
  });
  const subscribe = useCallback(
    (notify: () => void) => {
      api?.on("select", notify).on("reInit", notify);
      return () => {
        api?.off("select", notify).off("reInit", notify);
      };
    },
    [api],
  );
  const index = useSyncExternalStore(
    subscribe,
    () => api?.selectedScrollSnap() ?? 0,
    () => 0,
  );
  const movie = movies[index];
  function shift(step: number) {
    if (step > 0) api?.scrollNext();
    else api?.scrollPrev();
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
    >
      <div className={styles.glow} aria-hidden>
        <Artwork
          src={"/weekly/" + movie.slug + ".jpg"}
          priority
          sizes="160px"
        />
      </div>
      <div className="shell">
        <div ref={viewport} className={styles.frame} data-film={movie.slug}>
          <div className={styles.filmstrip} aria-hidden>
            {movies.map((film, i) => (
              <div className={styles.art} key={film.id} data-art={film.slug}>
                <Artwork
                  src={"/weekly/" + film.slug + ".jpg"}
                  priority={i === 0}
                  sizes="(max-width: 640px) 185vw, 100vw"
                />
              </div>
            ))}
          </div>
          <div className={styles.label}>Фильмы недели</div>
          <div aria-live="polite" aria-atomic="true" className={styles.copy}>
            <span className="sr-only">
              {index + 1} из {movies.length}
            </span>
            <FilmName movie={movie} />
            <TitleMetadata movie={movie} />
            <p className="line-clamp-3 wrap-anywhere">{movie.synopsis}</p>
          </div>
          <div className={styles.controls}>
            <div className="flex flex-wrap gap-2 sm:gap-3">
              <Trailer movie={movie} />
              <Button className="px-3 sm:px-5" variant="glass" asChild>
                <Link href={"/titles/" + movie.id}>
                  <Info className="size-[18px]" />
                  Подробнее
                </Link>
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
                    onClick={() => api?.scrollTo(i)}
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
