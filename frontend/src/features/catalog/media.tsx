"use client";
import { Hint } from "@/components/ui/tooltip";
import { useViewer } from "@/features/auth/viewer";
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ImageOff, Star, Heart } from "lucide-react";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { cn } from "@/lib/utils";
import type { Title } from "./titles";

export type Movie = Title;
export function Artwork({
  src,
  className,
  priority = false,
  sizes = "(max-width:640px) 50vw, 280px",
}: {
  src?: string | null;
  className?: string;
  priority?: boolean;
  sizes?: string;
}) {
  const [failed, setFailed] = useState<string>();
  if (!src || src === failed)
    return (
      <span
        className="absolute inset-0 grid place-items-center bg-surface text-muted-foreground"
        aria-hidden
      >
        <ImageOff />
      </span>
    );
  return (
    <Image
      alt=""
      src={src}
      fill
      sizes={sizes}
      loading={priority ? "eager" : "lazy"}
      onError={() => setFailed(src)}
      className={cn("object-cover", className)}
    />
  );
}
export function Rating({ value }: { value: number }) {
  return (
    <Hint label="Рейтинг IMDb">
      <span
        className="inline-flex items-center gap-1.5 font-semibold tabular-nums"
      >
        <Star className="size-4 fill-current text-rating" aria-hidden />
        <span className="sr-only">IMDb</span>
        {value.toFixed(1)}
      </span>
    </Hint>
  );
}
export function TitleMetadata({ movie }: { movie: Movie }) {
  return (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm font-medium tabular-nums">
      {movie.rating != null && <Rating value={movie.rating} />}
      <span>{movie.year}</span>
      <span className="size-1 rounded-full bg-current opacity-60" />
      <span>{movie.genre}</span>
      {movie.minutes != null && (
        <>
          <span className="size-1 rounded-full bg-current opacity-60" />
          <span>
            {Math.floor(movie.minutes / 60)} ч {movie.minutes % 60} мин
          </span>
        </>
      )}
    </div>
  );
}
type Props = {
  movie: Movie;
  linked?: boolean;
  onOpen?: (movie: Movie) => void;
  priority?: boolean;
  saved?: boolean;
  hideBadge?: boolean;
  position?: number;
};
function Card({
  movie,
  linked,
  onOpen,
  saved,
  hideBadge,
  priority,
  position = 0,
  wide = false,
}: Props & { wide?: boolean }) {
  const inLibrary = useViewer().entries.some(
    (entry) => entry.title.id === movie.id,
  );
  const interactive = linked || onOpen;
  const meta = (
    <span className="inline-flex items-center gap-2 text-sm tabular-nums">
      {movie.rating != null && <Rating value={movie.rating} />}
      {movie.minutes != null && <span>{movie.minutes} мин</span>}
    </span>
  );
  const content = (
    <>
      <div className="relative overflow-hidden rounded-media bg-surface">
        <AspectRatio ratio={wide ? 16 / 9 : 2 / 3}>
          <Artwork
            priority={priority}
            src={wide ? movie.backdropPath : movie.posterPath}
            className={
              interactive
                ? "transition-transform duration-200 group-hover:scale-[1.03] group-focus-visible:scale-[1.03]"
                : undefined
            }
            sizes={
              wide
                ? "(max-width: 640px) 90vw, 480px"
                : "(max-width:639px) 100vw, (max-width:1023px) 50vw, 360px"
            }
          />
        </AspectRatio>
        {!hideBadge && (saved || (linked && inLibrary)) && (
          <span className="absolute top-2 right-2 rounded-full bg-glass p-1.5">
            <Heart className="size-4 fill-current" aria-hidden />
            <span className="sr-only">В избранном</span>
          </span>
        )}
        {interactive && (
          <span
            data-caption
            className="absolute inset-x-0 bottom-0 hidden bg-linear-to-t from-background to-transparent p-3 pt-10 opacity-0 transition-opacity duration-[160ms] group-hover:opacity-100 group-focus-visible:opacity-100 [@media(hover:hover)]:block"
          >
            {meta}
          </span>
        )}
      </div>
      {movie.minutes && position > 0 && (
        <span
          className="mt-1 block h-1 overflow-hidden rounded-tag bg-track"
          role="progressbar"
          aria-label="Просмотрено"
          aria-valuenow={Math.min(
            100,
            Math.round((position / (movie.minutes * 60)) * 100),
          )}
        >
          <span
            className="block h-full bg-primary"
            style={{
              width:
                Math.min(100, (position / (movie.minutes * 60)) * 100) + "%",
            }}
          />
        </span>
      )}
      <span data-caption className="block transition-opacity">
        <span
          className={cn(
            "block text-base/5 font-semibold tracking-tight",
            !wide && !hideBadge && "min-h-10",
            movie.minutes && position > 0 ? "mt-1" : "mt-3",
          )}
        >
          {movie.name}
        </span>
        <span className="mt-1 block text-sm text-muted-foreground">
          {movie.year} · {movie.genre}
        </span>
        <span
          className={cn(
            "mt-1 block text-muted-foreground",
            interactive && "[@media(hover:hover)]:hidden",
          )}
        >
          {meta}
        </span>
      </span>
    </>
  );
  if (linked)
    return (
      <Link
        prefetch={false}
        href={"/titles/" + movie.id}
        className="group block w-full rounded-media text-left wrap-anywhere focus-visible:-outline-offset-2!"
      >
        {content}
      </Link>
    );
  return onOpen ? (
    <button
      type="button"
      aria-haspopup="dialog"
      className="group block w-full rounded-media text-left focus-visible:-outline-offset-2!"
      onClick={() => onOpen(movie)}
    >
      <span className="sr-only">Подробнее о фильме</span>
      {content}
    </button>
  ) : (
    <article>{content}</article>
  );
}
export function TitleCard(props: Props) {
  return <Card {...props} />;
}
export function TitlePreview(props: Props) {
  return <Card {...props} wide />;
}
