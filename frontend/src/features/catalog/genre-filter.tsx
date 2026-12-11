"use client";
import { Check } from "lucide-react";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
export function GenreFilter({
  genres,
  value,
  onChange,
}: {
  genres: string[];
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <div className="-m-1.5 overflow-x-auto p-1.5">
      <ToggleGroup
        type="single"
        spacing={2}
        value={value}
        onValueChange={(v) => {
          if (v) onChange(v);
        }}
        aria-label="Жанр"
      >
        {["Все", ...new Set(genres)].map((g) => (
          <ToggleGroupItem
            key={g}
            value={g}
            className="h-11 rounded-control bg-surface px-4 shadow-glint data-[state=on]:bg-primary data-[state=on]:text-primary-foreground"
          >
            {g === value && <Check />}
            {g}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
    </div>
  );
}
