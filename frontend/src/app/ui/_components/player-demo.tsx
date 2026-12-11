import { useEffect, useState } from "react";
import { SectionHeading } from "@/components/section-heading";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectItem,
  SelectContent,
} from "@/components/ui/select";
import { Artwork } from "@/features/catalog/media";
import { PlaybackTimeline, MediaTags } from "@/features/catalog/playback";
import { movies } from "./movies";
import styles from "./cinema.module.css";

export function PlayerDemo({
  positions,
  onSeek,
}: {
  positions: Record<number, number>;
  onSeek: (id: number, seconds: number) => void;
}) {
  const [movie, setMovie] = useState(movies[0]);
  const [playing, setPlaying] = useState(false);
  const duration = (movie.minutes ?? 0) * 60;
  const position = positions[movie.id] ?? 0;
  useEffect(() => {
    if (!playing) return;
    const tick = window.setTimeout(() => {
      const next = Math.min(duration, position + 1);
      onSeek(movie.id, next);
      if (next === duration) setPlaying(false);
    }, 1000);
    return () => window.clearTimeout(tick);
  }, [duration, movie.id, onSeek, playing, position]);
  return (
    <section className="sample" id="player">
      <SectionHeading
        actions={
          <Select
            value={String(movie.id)}
            onValueChange={(id) => {
              const selected = movies.find((item) => item.id === Number(id));
              if (selected) {
                setPlaying(false);
                setMovie(selected);
              }
            }}
          >
            <SelectTrigger
              aria-label="Фильм для таймлайна"
              className="w-full sm:w-68"
            >
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {movies.map((m) => (
                <SelectItem key={m.id} value={String(m.id)}>
                  {m.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        }
      >
        Плеер
      </SectionHeading>
      <div className={styles.player}>
        <Artwork
          src={movie.backdropPath}
          sizes="(max-width: 760px) 100vw, 75vw"
        />
        <div className={styles.transport}>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="type-section">{movie.name}</h3>
            <MediaTags values={["4K", "HDR", "5.1"]} />
          </div>
          <PlaybackTimeline
            duration={duration}
            position={position}
            playing={playing}
            onSeek={(next) => {
              onSeek(movie.id, next);
              if (next === duration) setPlaying(false);
            }}
            onToggle={() => {
              if (position === duration) onSeek(movie.id, 0);
              setPlaying(!playing);
            }}
          />
        </div>
      </div>
      <p className="hint mt-3">
        Демо без видео. Перемотка меняет прогресс на карточке фильма. Форматы
        приведены для примера.
      </p>
    </section>
  );
}
