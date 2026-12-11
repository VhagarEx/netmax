import { useState } from "react";
import {
  Search,
  Bookmark,
  Play,
  Plus,
  Menu,
  UserRound,
  Star,
  Heart,
  Pause,
  Volume2,
  Captions,
  Maximize,
  ArrowRight,
  House,
  Clapperboard,
  SlidersHorizontal,
  EyeOff,
  X,
  ChevronRight,
  CircleCheck,
  Info,
  Film,
  Clock,
  Copy,
} from "lucide-react";
import { toast } from "sonner";
import { SectionHeading } from "@/components/section-heading";

const palette = [
  "background",
  "background-raised",
  "surface",
  "surface-hover",
  "primary",
  "rating",
  "foreground",
  "muted-foreground",
  "destructive",
  "glass",
  "divider",
  "scrim",
  "input",
];
const icons = {
  Search,
  Bookmark,
  Play,
  Plus,
  Menu,
  UserRound,
  Star,
  Heart,
  Pause,
  Volume2,
  Captions,
  Maximize,
  ArrowRight,
  House,
  Clapperboard,
  SlidersHorizontal,
  EyeOff,
  X,
  ChevronRight,
  CircleCheck,
  Info,
  Film,
  Clock,
  Copy,
};
async function copy(value: string) {
  try {
    await navigator.clipboard.writeText(value);
    toast.success("Скопировано", { description: value });
  } catch {
    toast.error("Скопируйте вручную", { description: value });
  }
}
function Swatch({ token }: { token: string }) {
  const [value, setValue] = useState("");
  return (
    <button
      ref={(node) => {
        if (node)
          setValue(
            getComputedStyle(node)
              .getPropertyValue("--" + token)
              .trim(),
          );
      }}
      type="button"
      className="group min-w-0 text-left"
      onClick={() => copy(value)}
      title="Скопировать цвет"
    >
      <span
        className="mb-2 flex h-20 items-center justify-center rounded-control border"
        style={{ background: "var(--" + token + ")" }}
      >
        <Copy
          size={18}
          className="text-primary opacity-0 mix-blend-difference group-hover:opacity-100"
        />
      </span>
      <span className="block truncate text-sm font-medium">{token}</span>
      <span className="hint font-mono uppercase">{value}</span>
    </button>
  );
}
export function Foundations() {
  return (
    <>
      <section className="sample" id="colors">
        <SectionHeading
          actions={
            <span className="hint">Нажмите на цвет, чтобы скопировать HEX</span>
          }
        >
          Цвета
        </SectionHeading>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 xl:grid-cols-6">
          {palette.map((t) => (
            <Swatch token={t} key={t} />
          ))}
        </div>
        <div className="mt-8 flex flex-wrap gap-4">
          {["media", "control", "panel", "tag"].map((r) => (
            <span
              className="bg-surface px-6 py-3 text-sm"
              style={{ borderRadius: "var(--radius-" + r + ")" }}
              key={r}
            >
              {r}
            </span>
          ))}
        </div>
      </section>
      <section className="sample" id="type">
        <SectionHeading>Типографика</SectionHeading>
        {[
          ["type-hero", "Интерстеллар", "Oswald · 36–64"],
          ["type-page", "Каталог", "Oswald · 30–44"],
          ["type-section", "Выбор редакции", "Oswald · 22–26"],
          ["type-title", "Бегущий по лезвию 2049", "Inter · 16–18"],
          ["text-base", "Перелёт за пределы Солнечной системы", "Inter · 16"],
          ["type-meta", "2014 · 2 ч 49 мин · Фантастика", "Inter · 14"],
        ].map(([cls, text, desc]) => (
          <div
            key={cls}
            className="flex flex-wrap items-baseline justify-between gap-3 border-b py-4"
          >
            <span className={cls}>{text}</span>
            <span className="hint">{desc}</span>
          </div>
        ))}
      </section>
      <section className="sample" id="icons">
        <SectionHeading
          actions={
            <span className="hint">
              Lucide · Нажмите, чтобы скопировать имя
            </span>
          }
        >
          Иконки
        </SectionHeading>
        <div className="grid grid-cols-4 gap-1 sm:grid-cols-6 xl:grid-cols-8">
          {Object.entries(icons).map(([name, Icon]) => (
            <button
              className="flex min-w-0 flex-col items-center gap-2 rounded-control py-4 hover:bg-surface"
              title={name}
              onClick={() => copy(name)}
              key={name}
            >
              <Icon size={22} />
              <span className="w-full truncate text-xs text-muted-foreground">
                {name}
              </span>
            </button>
          ))}
        </div>
      </section>
    </>
  );
}
