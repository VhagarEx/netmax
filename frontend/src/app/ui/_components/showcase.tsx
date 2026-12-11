"use client";
import { useEffect, useState } from "react";
import {
  LayoutDashboard,
  PanelsTopLeft,
  Search,
  Menu,
  GalleryHorizontal,
  Clapperboard,
  Palette,
  Type,
  Shapes,
  MousePointer2,
  SlidersHorizontal,
  Navigation,
  AppWindow,
  Bell,
  TextCursorInput,
  Maximize,
  Minimize,
  SquareStack,
  type LucideIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/brand/logo";
import {
  CommandDialog,
  CommandInput,
  CommandGroup,
  CommandEmpty,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import {
  Sheet,
  SheetTrigger,
  SheetTitle,
  SheetContent,
  SheetDescription,
} from "@/components/ui/sheet";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Tooltip,
  TooltipTrigger,
  TooltipContent,
} from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";
import { Cinema } from "./cinema";
import { Foundations } from "./foundations";
import { Controls } from "./controls";
import { Patterns } from "./patterns";
import { FrameDemo } from "./frame-demo";
import "./showcase.css";

type Item = [string, string, LucideIcon, string];
const groups: { name: string; items: Item[] }[] = [
  {
    name: "Кинотеатр",
    items: [
      ["hero", "Витрина", LayoutDashboard, "hero overview трейлер баннер logo"],
      [
        "cards",
        "Карточки фильмов",
        GalleryHorizontal,
        "titlecard titlepreview poster rating contentrail carousel aspectratio sectionheading полки постеры кадры",
      ],
      [
        "player",
        "Плеер",
        Clapperboard,
        "timeline playback progress quality tags просмотр таймлайн качество прогресс 4k hdr звук",
      ],
      [
        "catalog-demo",
        "Поиск и фильтры",
        Search,
        "searchinput genrefilter togglegroup empty жанры список",
      ],
      [
        "layout-demo",
        "Шапка и футер",
        PanelsTopLeft,
        "header footer меню logo",
      ],
    ],
  },
  {
    name: "Основы",
    items: [
      ["colors", "Цвета", Palette, "colors tokens палитра"],
      ["type", "Типографика", Type, "typography fonts шрифт"],
      ["icons", "Иконки", Shapes, "icons lucide"],
    ],
  },
  {
    name: "Компоненты",
    items: [
      [
        "buttons",
        "Кнопки",
        MousePointer2,
        "button buttongroup toggle tooltip spinner",
      ],
      [
        "fields",
        "Поля ввода",
        TextCursorInput,
        "input inputgroup passwordinput textarea field label формы пароль",
      ],
      [
        "controls",
        "Переключатели",
        SlidersHorizontal,
        "select checkbox radiogroup switch slider настройки",
      ],
      [
        "navigation",
        "Навигация",
        Navigation,
        "tabs pagination breadcrumb dropdownmenu меню",
      ],
      [
        "overlays",
        "Окна и панели",
        AppWindow,
        "dialog alertdialog sheet popover command scrollarea accordion collapsible",
      ],
      [
        "feedback",
        "Состояния",
        Bell,
        "feedback sonner toast progress alert empty skeleton уведомления загрузка",
      ],
      ["data", "Данные", SquareStack, "avatar badge separator метки аватар"],
    ],
  },
];
const entries = groups.flatMap((g) => g.items);
function NavigationList({
  active,
  close,
}: {
  active: string;
  close?: () => void;
}) {
  return (
    <nav className="space-y-7 px-4 py-7" aria-label="Разделы дизайн-системы">
      {groups.map((group) => (
        <div key={group.name}>
          <h2 className="mb-2 px-3 font-sans text-[11px] font-semibold tracking-[.12em] text-muted-foreground/85 uppercase">
            {group.name}
          </h2>
          {group.items.map(([id, label, Icon]) => (
            <a
              href={"#" + id}
              onClick={close}
              key={id}
              aria-current={active === id ? "location" : undefined}
              className={cn(
                "my-0.5 flex min-h-11 items-center gap-3 rounded-media px-3 py-2 text-sm font-medium transition-colors",
                active === id
                  ? "bg-linear-to-r from-primary/10 to-transparent text-primary font-semibold"
                  : "text-muted-foreground hover:bg-surface hover:text-primary",
              )}
            >
              <Icon size={18} strokeWidth={1.75} />
              {label}
            </a>
          ))}
        </div>
      ))}
    </nav>
  );
}
function KitHeader({ active }: { active: string }) {
  const [open, setOpen] = useState(false);
  const [search, show] = useState(false);
  const [full, setFull] = useState(false);
  useEffect(() => {
    const shortcut = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.code === "KeyK") {
        e.preventDefault();
        setOpen(false);
        show((v) => !v);
      }
    };
    const fullscreen = () => setFull(Boolean(document.fullscreenElement));
    document.addEventListener("keydown", shortcut);
    document.addEventListener("fullscreenchange", fullscreen);
    return () => {
      document.removeEventListener("keydown", shortcut);
      document.removeEventListener("fullscreenchange", fullscreen);
    };
  }, []);
  return (
    <header className="kit-header glass fixed inset-x-0 top-0 z-30 flex items-center gap-3 border-b px-3 sm:gap-5 sm:px-7">
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetTrigger asChild>
          <Button
            aria-label="Открыть разделы"
            size="icon"
            variant="ghost"
            className="lg:hidden"
          >
            <Menu className="size-5" />
          </Button>
        </SheetTrigger>
        <SheetContent side="left" className="w-72 gap-0">
          <SheetTitle className="p-5">Дизайн-система</SheetTitle>
          <SheetDescription className="sr-only">
            Разделы витрины
          </SheetDescription>
          <ScrollArea className="min-h-0 flex-1">
            <NavigationList active={active} close={() => setOpen(false)} />
          </ScrollArea>
        </SheetContent>
      </Sheet>
      <a href="#hero" className="inline-flex min-h-11 items-center">
        <Logo className="w-24 sm:w-[120px]" />
      </a>
      <span className="rounded-sm border px-2 py-1 text-xs text-muted-foreground sm:hidden">
        UI Kit
      </span>
      <div className="hidden h-6 w-px bg-primary/15 sm:block" />
      <div className="hidden items-center gap-3 sm:flex">
        <span className="text-[15px] whitespace-nowrap font-medium">
          Дизайн-система
        </span>
        <span className="rounded-sm border bg-surface px-2 py-0.5 text-xs text-muted-foreground">
          v1.1
        </span>
      </div>
      <button
        type="button"
        className="ml-auto flex h-11 min-w-11 items-center justify-center gap-2.5 rounded-control text-sm text-muted-foreground transition-colors hover:bg-surface-hover md:w-[250px] md:border md:bg-surface md:px-3 lg:w-[296px]"
        onClick={() => show(true)}
        aria-keyshortcuts="Control+k Meta+k"
      >
        <Search size={18} />
        <span className="sr-only md:not-sr-only">Поиск компонентов</span>
        <kbd
          aria-hidden
          className="ml-auto hidden rounded-sm border bg-surface-hover px-1.5 py-0.5 font-sans text-xs lg:inline"
        >
          Ctrl K
        </kbd>
      </button>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button
            className="hidden sm:inline-flex"
            variant="ghost"
            size="icon"
            aria-label={full ? "Свернуть" : "Во весь экран"}
            onClick={async () => {
              if (document.fullscreenElement) await document.exitFullscreen();
              else await document.documentElement.requestFullscreen();
            }}
          >
            {full ? (
              <Minimize className="size-5" />
            ) : (
              <Maximize className="size-5" />
            )}
          </Button>
        </TooltipTrigger>
        <TooltipContent>{full ? "Свернуть" : "Во весь экран"}</TooltipContent>
      </Tooltip>
      <CommandDialog
        open={search}
        onOpenChange={show}
        title="Поиск компонентов"
        description="Выберите раздел"
        showCloseButton={false}
      >
        <CommandInput placeholder="Название компонента или раздела" />
        <CommandList>
          <CommandEmpty>Ничего не найдено</CommandEmpty>
          {groups.map((g) => (
            <CommandGroup heading={g.name} key={g.name}>
              {g.items.map(([id, label, Icon, tags]) => (
                <CommandItem
                  key={id}
                  value={label}
                  keywords={tags.split(" ")}
                  onSelect={() => {
                    show(false);
                    location.hash = id;
                    document.getElementById(id)?.scrollIntoView();
                  }}
                >
                  <Icon />
                  {label}
                </CommandItem>
              ))}
            </CommandGroup>
          ))}
        </CommandList>
      </CommandDialog>
    </header>
  );
}
export function Showcase() {
  const [active, setActive] = useState("hero");
  useEffect(() => {
    const sections = entries.map(([id]) => document.getElementById(id));
    function track() {
      const current = sections
        .filter((s) => s && s.getBoundingClientRect().top <= 134)
        .at(-1);
      setActive(
        window.innerHeight + window.scrollY >=
          document.documentElement.scrollHeight - 2
          ? "data"
          : (current?.id ?? "hero"),
      );
    }
    track();
    window.addEventListener("scroll", track, { passive: true });
    return () => window.removeEventListener("scroll", track);
  }, []);
  return (
    <div className="kit">
      <KitHeader active={active} />
      <aside className="kit-sidebar fixed bottom-0 left-0 hidden border-r bg-raised lg:block">
        <ScrollArea className="h-full">
          <NavigationList active={active} />
        </ScrollArea>
      </aside>
      <main className="kit-main">
        <div className="mx-auto max-w-[1480px] px-4 pt-5 pb-24 sm:px-7 sm:pt-8 xl:px-10 xl:pt-9 2xl:px-12">
          <Cinema />
          <FrameDemo />
          <Foundations />
          <Controls />
          <Patterns />
        </div>
      </main>
    </div>
  );
}
