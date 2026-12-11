"use client";

import { FastForward, Rewind, Play, Pause } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";

function time(seconds: number) {
  return [
    Math.floor(seconds / 3600),
    Math.floor(seconds / 60) % 60,
    Math.floor(seconds) % 60,
  ]
    .map((n) => String(n).padStart(2, "0"))
    .join(":");
}

export function MediaTags({ values }: { values: readonly string[] }) {
  return (
    <span className="inline-flex items-center gap-1.5">
      {values.map((tag) => (
        <span
          key={tag}
          className="rounded-tag border border-primary/40 px-1.5 py-0.5 text-[11px] leading-3.5 font-bold tracking-wider tabular-nums text-primary"
        >
          {tag}
        </span>
      ))}
    </span>
  );
}

type TimelineProps = {
  duration: number;
  position: number;
  playing: boolean;
  onSeek: (value: number) => void;
  onToggle: () => void;
};
export function PlaybackTimeline({
  duration,
  position,
  playing,
  onSeek,
  onToggle,
}: TimelineProps) {
  return (
    <div className="@container">
      <Slider
        min={0}
        max={duration}
        value={[position]}
        step={1}
        aria-label="Позиция просмотра"
        aria-valuetext={time(position)}
        className="h-11 cursor-pointer [&_[data-slot=slider-track]]:h-1 [&_[data-slot=slider-track]]:bg-track [&_[data-slot=slider-thumb]]:size-3"
        onValueChange={([next]) => onSeek(next)}
      />
      <div className="flex items-center gap-x-1 gap-y-2 flex-wrap">
        <Button
          size="icon"
          variant="ghost"
          aria-label="Назад на 10 секунд"
          disabled={!position}
          onClick={() => onSeek(Math.max(0, position - 10))}
        >
          <Rewind className="size-5" />
        </Button>
        <Button
          size="icon"
          variant="glass"
          aria-label={playing ? "Пауза" : "Запустить таймлайн"}
          onClick={onToggle}
        >
          {playing ? (
            <Pause className="size-5 fill-current" />
          ) : (
            <Play className="size-5 fill-current" />
          )}
        </Button>
        <Button
          size="icon"
          variant="ghost"
          aria-label="Вперёд на 10 секунд"
          disabled={position >= duration}
          onClick={() => onSeek(Math.min(duration, position + 10))}
        >
          <FastForward className="size-5" />
        </Button>
        <div className="ml-auto flex items-center gap-2 text-sm tabular-nums">
          <span>{time(position)}</span>
          <span className="text-muted-foreground">/</span>
          <span className="text-primary/75">{time(duration)}</span>
        </div>
      </div>
    </div>
  );
}
