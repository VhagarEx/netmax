"use client";
import { useRef, type ReactNode } from "react";
import { Play, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Artwork, TitleMetadata } from "./media";
import type { Title } from "./titles";

export function Trailer({ movie }: { movie: Title }) {
  return movie.trailer ? (
    <Button asChild className="px-3 sm:px-6">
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

export function TitleDialog({
  selected,
  onClose,
  children,
}: {
  selected?: Title;
  onClose: () => void;
  children?: ReactNode;
}) {
  const opener = useRef<HTMLElement | null>(null);
  return (
    <Dialog
      open={!!selected}
      onOpenChange={(v) => {
        if (!v) onClose();
      }}
    >
      {selected && (
        <DialogContent
          onOpenAutoFocus={() => {
            opener.current =
              document.activeElement instanceof HTMLElement
                ? document.activeElement
                : null;
          }}
          onCloseAutoFocus={(event) => {
            event.preventDefault();
            opener.current?.focus({ preventScroll: true });
          }}
          className="gap-0 overflow-x-hidden p-0 sm:max-w-xl [&_[data-slot=dialog-close]]:bg-glass"
        >
          <div className="relative aspect-video">
            <Artwork src={selected.backdropPath} sizes="576px" />
          </div>
          <div className="grid gap-4 p-5 sm:p-7">
            <DialogTitle className="type-section">{selected.name}</DialogTitle>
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
              {children}
            </div>
          </div>
        </DialogContent>
      )}
    </Dialog>
  );
}
