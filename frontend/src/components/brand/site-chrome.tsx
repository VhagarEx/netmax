"use client";
import { useState } from "react";
import Link from "next/link";
import { Menu, Search } from "lucide-react";
import { Logo } from "./logo";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetTitle,
  SheetContent,
  SheetTrigger,
  SheetDescription,
} from "@/components/ui/sheet";

const links = [
  ["/", "Главная"],
  ["/catalog", "Каталог"],
  ["/login", "Войти"],
  ["/register", "Регистрация"],
];
type Props = { onNavigate?: (href: string) => void; active?: string };
export function Header({ onNavigate, active }: Props) {
  const [open, setOpen] = useState(false);
  const go = (href: string) => (e: React.MouseEvent) => {
    setOpen(false);
    if (onNavigate) {
      e.preventDefault();
      onNavigate(href);
    }
  };
  function link(i: number) {
    const [path, name] = links[i];
    return (
      <Link
        key={path}
        href={path}
        onClick={go(path)}
        aria-current={active === path ? "page" : undefined}
        className="inline-flex min-h-11 items-center text-sm text-muted-foreground hover:text-primary aria-[current=page]:font-semibold aria-[current=page]:text-primary"
      >
        {name}
      </Link>
    );
  }
  return (
    <header className="@container glass border-b">
      <nav
        aria-label="Навигация Netmax"
        className="flex h-14 items-center justify-between gap-2 px-2 @sm:gap-6 @sm:px-5 @3xl:h-[72px]"
      >
        <Link
          href="/"
          className="inline-flex min-h-11 items-center"
          onClick={go("/")}
        >
          <Logo className="w-20 @sm:w-24" />
        </Link>
        <span className="hidden @3xl:inline">{link(0)}</span>
        {link(1)}
        <Button size="icon" variant="ghost" className="@sm:ml-auto" asChild>
          <Link
            href="/catalog#search"
            onClick={go("/catalog#search")}
            aria-label="Найти фильм"
          >
            <Search className="size-5" />
          </Link>
        </Button>
        <div className="hidden items-center gap-6 @3xl:flex">
          {link(2)}
          <Button asChild>
            <Link href="/register" onClick={go("/register")}>
              Регистрация
            </Link>
          </Button>
        </div>
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
            <Button
              className="@3xl:hidden"
              size="icon"
              variant="ghost"
              aria-label="Меню"
            >
              <Menu className="size-5" />
            </Button>
          </SheetTrigger>
          <SheetContent>
            <SheetTitle className="p-5">Меню</SheetTitle>
            <SheetDescription className="sr-only">
              Страницы Netmax
            </SheetDescription>
            <nav className="grid p-5">{links.map((_, i) => link(i))}</nav>
          </SheetContent>
        </Sheet>
      </nav>
    </header>
  );
}
export function Footer({ onNavigate }: Props) {
  return (
    <footer className="flex flex-wrap items-center gap-x-6 border-t p-5 text-sm text-muted-foreground">
      <Logo className="mr-auto w-20" />
      {links.map(([href, label]) => (
        <Link
          className="inline-flex min-h-11 items-center hover:text-foreground"
          key={href}
          href={href}
          onClick={(e) => {
            if (onNavigate) {
              e.preventDefault();
              onNavigate(href);
            }
          }}
        >
          {label}
        </Link>
      ))}
    </footer>
  );
}
