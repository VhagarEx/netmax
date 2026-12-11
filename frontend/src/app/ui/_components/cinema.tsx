"use client";
import { useCallback, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  Check,
  Plus,
  Play,
  ExternalLink,
  Bookmark,
  RectangleVertical,
  RectangleHorizontal,
} from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { Empty, EmptyTitle } from "@/components/ui/empty";
import { GenreFilter } from "@/features/catalog/genre-filter";
import { SearchInput } from "@/components/form/inputs";
import { SectionHeading } from "@/components/section-heading";
import { ContentRail } from "@/features/catalog/content-rail";
import {
  TitleCard,
  TitlePreview,
  Artwork,
  TitleMetadata,
  type Movie,
} from "@/features/catalog/media";
import { movies, type Example } from "./movies";
import { PlayerDemo } from "./player-demo";
import { cn } from "@/lib/utils";
import styles from "./cinema.module.css";

const featured = movies.filter((movie) => movie.trailer).reverse();
const genres = movies.map((movie) => movie.genre);
function Trailer({ movie }: { movie: Example }) {
  return movie.trailer ? (
    <Button asChild>
      <a
        href={"https://www.youtube.com/watch?v=" + movie.trailer}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Трейлер на YouTube, в новой вкладке"
      >
        <Play className="size-[18px] fill-current" />
        Трейлер
      </a>
    </Button>
  ) : null;
}
export function Cinema() {
  const [index, setIndex] = useState(0);
  const [wide, setWide] = useState(false);
  const [saved, setSaved] = useState<number[]>([]);
  const [selected, selectMovie] = useState<Example>();
  const [filter, setFilter] = useState("Все");
  const [query, setQuery] = useState("");
  const [onlySaved, setOnlySaved] = useState(false);
  const [positions, setPositions] = useState<Record<number, number>>({
    1: 3916,
    4: 7530,
  });
  const seek = useCallback(
    (id: number, seconds: number) =>
      setPositions((prev) => ({ ...prev, [id]: seconds })),
    [],
  );
  const reduced = useReducedMotion();
  const movie = featured[index];
  const Card = wide ? TitlePreview : TitleCard;
  const filtered = movies.filter(
    (m) =>
      (!onlySaved || saved.includes(m.id)) &&
      (filter === "Все" || m.genre === filter) &&
      m.name.toLowerCase().includes(query.trim().toLowerCase()),
  );
  function open(m: Movie) {
    selectMovie(movies.find((item) => item.id === m.id));
  }
  function saveButton(m: Example) {
    const active = saved.includes(m.id);
    return (
      <Button
        variant="glass"
        aria-pressed={active}
        onClick={() => {
          setSaved(
            active ? saved.filter((id) => id !== m.id) : [...saved, m.id],
          );
          toast(active ? "Удалено из списка" : "Добавлено в список", {
            description: m.name,
            action: {
              label: "К списку",
              onClick: () => {
                selectMovie(undefined);
                setOnlySaved(true);
                setQuery("");
                setFilter("Все");
                location.hash = "catalog-demo";
              },
            },
          });
        }}
      >
        {active ? <Check className="size-5" /> : <Plus className="size-5" />}
        {active ? "В списке" : "В список"}
      </Button>
    );
  }
  return (
    <>
      <section id="hero" aria-label="Витрина" className={styles.spotlight}>
        <div className={styles.bloom} aria-hidden>
          <Artwork
            src={movie.backdropPath}
            priority
            sizes="(max-width: 700px) 100vw, 75vw"
          />
        </div>
        <div className={styles.hero}>
          <motion.div
            key={movie.id}
            className={styles.art}
            initial={reduced ? false : { opacity: 0.4 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.32 }}
          >
            <Artwork
              src={movie.backdropPath}
              priority
              sizes="(max-width: 700px) 100vw, 75vw"
            />
          </motion.div>
          <div className={styles.copy} aria-live="polite">
            <h1 className={cn("type-hero", styles.title)}>{movie.name}</h1>
            <TitleMetadata movie={movie} />
            <p className="my-5 max-w-[43ch] text-[15px]/[1.55] text-foreground/85">
              {movie.synopsis}
            </p>
            <div className="flex flex-wrap gap-2.5">
              <Trailer movie={movie} />
              {saveButton(movie)}
            </div>
          </div>
          <div className={styles.pager}>
            <div
              className="mr-3 flex gap-1.5"
              role="img"
              aria-label={"Кадр " + (index + 1) + " из " + featured.length}
            >
              {featured.map((m, i) => (
                <span
                  key={m.id}
                  className={cn(
                    "h-1 rounded-full transition-all",
                    i === index ? "w-7 bg-primary" : "w-2 bg-primary/40",
                  )}
                />
              ))}
            </div>
            {[-1, 1].map((step) => (
              <Button
                key={step}
                size="icon"
                aria-label={step === 1 ? "Следующий фильм" : "Предыдущий фильм"}
                variant="glass"
                onClick={() =>
                  setIndex((index + step + featured.length) % featured.length)
                }
              >
                {step === 1 ? (
                  <ChevronRight className="size-5" />
                ) : (
                  <ChevronLeft className="size-5" />
                )}
              </Button>
            ))}
          </div>
        </div>
      </section>
      <section id="cards" className="mt-9">
        <ContentRail
          heading="Карточки фильмов"
          wide={wide}
          actions={
            <ToggleGroup
              type="single"
              value={wide ? "wide" : "poster"}
              onValueChange={(v) => {
                if (v) setWide(v === "wide");
              }}
              aria-label="Вид карточек"
              className="rounded-control bg-surface p-1 @2xl:mr-3"
            >
              <ToggleGroupItem
                value="poster"
                className="rounded-md! data-[state=on]:bg-primary/10"
              >
                <RectangleVertical />
                Постеры
              </ToggleGroupItem>
              <ToggleGroupItem
                value="wide"
                className="rounded-md! data-[state=on]:bg-primary/10"
              >
                <RectangleHorizontal />
                Кадры
              </ToggleGroupItem>
            </ToggleGroup>
          }
          items={movies.map((m) => ({
            id: m.id,
            content: (
              <Card
                movie={m}
                position={positions[m.id]}
                saved={saved.includes(m.id)}
                onOpen={open}
              />
            ),
          }))}
        />
      </section>
      <PlayerDemo positions={positions} onSeek={seek} />
      <section id="catalog-demo" className="sample">
        <SectionHeading
          actions={
            <Button
              variant={onlySaved ? "default" : "secondary"}
              aria-pressed={onlySaved}
              onClick={() => setOnlySaved(!onlySaved)}
            >
              <Bookmark />
              Мой список · {saved.length}
            </Button>
          }
        >
          Поиск и фильтры
        </SectionHeading>
        <div className="grid gap-5">
          <SearchInput value={query} onChange={setQuery} />
          <GenreFilter value={filter} genres={genres} onChange={setFilter} />
          <div className="type-meta" aria-live="polite">
            Найдено фильмов: {filtered.length}
          </div>
          {filtered.length ? (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((m) => (
                <TitlePreview
                  movie={m}
                  position={positions[m.id]}
                  onOpen={open}
                  saved={saved.includes(m.id)}
                  key={m.id}
                />
              ))}
            </div>
          ) : (
            <Empty>
              <EmptyTitle>
                {onlySaved && !saved.length
                  ? "Список пока пуст"
                  : "Фильмы не найдены"}
              </EmptyTitle>
              <Button
                variant="secondary"
                onClick={() => {
                  setFilter("Все");
                  setQuery("");
                  setOnlySaved(false);
                }}
              >
                Сбросить поиск
              </Button>
            </Empty>
          )}
        </div>
      </section>
      <Dialog
        open={!!selected}
        onOpenChange={(v) => {
          if (!v) selectMovie(undefined);
        }}
      >
        {selected && (
          <DialogContent className="gap-0 overflow-x-hidden p-0 sm:max-w-xl [&_[data-slot=dialog-close]]:bg-glass">
            <div className="relative aspect-video">
              <Artwork src={selected.backdropPath} sizes="576px" />
            </div>
            <div className="grid gap-4 p-5 sm:p-7">
              <DialogTitle className="type-section">
                {selected.name}
              </DialogTitle>
              <TitleMetadata movie={selected} />
              <DialogDescription className="text-base">
                {selected.synopsis}
              </DialogDescription>
              <a
                href={"https://www.imdb.com/title/" + selected.imdb + "/"}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-fit items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"
              >
                Рейтинг IMDb <ExternalLink size={14} />
              </a>
              <div className="flex flex-wrap gap-2">
                <Trailer movie={selected} />
                {saveButton(selected)}
              </div>
            </div>
          </DialogContent>
        )}
      </Dialog>
    </>
  );
}
