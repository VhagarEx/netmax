"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Profile } from "@/features/auth/profile";
import { useViewer } from "@/features/auth/viewer";
import { Menu, Search } from "lucide-react";
import { cn } from "@/lib/utils";
import { Logo } from "./logo";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetTitle,
  SheetContent,
  SheetTrigger,
  SheetDescription,
} from "@/components/ui/sheet";

const browse = [
  ["/", "Главная"],
  ["/catalog", "Каталог"],
  ["/#collections", "Подборки"],
] as const;
const account = [
  ["/login", "Войти"],
  ["/register", "Регистрация"],
] as const;
const mine = ["/library", "Избранное"] as const;
type Props = { onNavigate?: (href: string) => void; active?: string };
export function Header({ onNavigate, active }: Props) {
  const user = useViewer().user;
  const links = user ? [...browse, mine] : [...browse, ...account];
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const current = active ?? pathname;
  const returnTo =
    !onNavigate && /^\/titles\/\d+$/.test(pathname) ? "?next=" + pathname : "";
  useEffect(() => {
    if (onNavigate) return;
    function update() {
      setScrolled(window.scrollY > 8);
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [onNavigate]);
  const go = (href: string) => (event: React.MouseEvent) => {
    setOpen(false);
    if (onNavigate) {
      event.preventDefault();
      onNavigate(href);
    } else if (href === "/catalog#search" && pathname === "/catalog") {
      event.preventDefault();
      document.getElementById("search")?.focus();
    }
  };
  function link([href, label]: (typeof links)[number]) {
    return (
      <Link
        key={href}
        href={
          href === "/login" || href === "/register" ? href + returnTo : href
        }
        onClick={go(href)}
        aria-current={current === href ? "page" : undefined}
        className="inline-flex min-h-11 items-center text-[15px] font-medium text-foreground/75 transition-colors hover:text-primary aria-[current=page]:font-semibold aria-[current=page]:text-primary"
      >
        {label}
      </Link>
    );
  }
  return (
    <header
      className={cn(
        "@container border-b border-transparent transition-[background-color,border-color,backdrop-filter] duration-200",
        !onNavigate && "fixed inset-x-0 top-0 z-30",
        (scrolled || current !== "/" || onNavigate) && "glass border-border",
      )}
    >
      <nav
        aria-label="Навигация Netmax"
        className={cn(
          "flex h-16 items-center gap-2 @3xl:h-20 @2xl:gap-6",
          onNavigate ? "px-3 @sm:px-5" : "shell",
        )}
      >
        <Link
          href="/"
          className="mr-3 inline-flex min-h-11 items-center @2xl:mr-5"
          onClick={go("/")}
        >
          <Logo className="w-[94px] @sm:w-28 @4xl:w-[126px]" />
        </Link>
        <div className="hidden items-center gap-7 @3xl:flex @5xl:gap-9">
          {browse.map(link)}
          {user && link(mine)}
        </div>
        <span className={user ? "hidden @md:block @3xl:hidden" : "@3xl:hidden"}>
          {link(browse[1])}
        </span>
        <Button size="icon" variant="ghost" className="ml-auto" asChild>
          <Link
            href="/catalog#search"
            onClick={go("/catalog#search")}
            aria-label="Найти фильм"
          >
            <Search className="size-[22px]" />
          </Link>
        </Button>
        {user ? (
          <Profile user={user} />
        ) : (
          <div className="hidden items-center gap-6 @3xl:flex">
            <span className="h-5 w-px bg-primary/20" />
            {link(account[0])}
            <Button
              asChild
              variant="glass"
              className="border border-primary/15 shadow-none"
            >
              <Link
                href={"/register" + returnTo}
                aria-current={current === "/register" ? "page" : undefined}
                onClick={go("/register")}
              >
                Регистрация
              </Link>
            </Button>
          </div>
        )}
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
            <Button
              className="@3xl:hidden"
              size="icon"
              variant="ghost"
              aria-label="Меню"
            >
              <Menu className="size-6" />
            </Button>
          </SheetTrigger>
          <SheetContent className="overflow-y-auto">
            <SheetTitle className="p-5">Меню</SheetTitle>
            <SheetDescription className="sr-only">
              Страницы Netmax
            </SheetDescription>
            <nav className="grid gap-1 px-5 pb-6">{links.map(link)}</nav>
          </SheetContent>
        </Sheet>
      </nav>
    </header>
  );
}
export function Footer({ onNavigate }: Props) {
  const links = useViewer().user ? [...browse, mine] : [...browse, ...account];
  return (
    <footer
      className={cn(
        "mt-14 border-t text-sm text-muted-foreground",
        onNavigate && "mt-0",
      )}
    >
      <div
        className={cn(
          "flex flex-wrap items-center justify-between gap-5 py-7",
          onNavigate ? "px-5" : "shell",
        )}
      >
        <div className="flex flex-col gap-2">
          <Logo className="w-24" />
          <p>Кинотеатр с авторскими подборками фильмов</p>
        </div>
        <nav
          aria-label="В нижней части страницы"
          className="flex flex-wrap items-center gap-x-6"
        >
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
        </nav>
      </div>
    </footer>
  );
}
