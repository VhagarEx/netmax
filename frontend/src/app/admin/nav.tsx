"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Users,
  Bookmark,
  Clapperboard,
  LogOut,
  Plus,
  ArrowUpRight,
} from "lucide-react";
import { logout } from "@/features/auth/profile";
import { Logo } from "@/components/brand/logo";
export function AdminNav() {
  const path = usePathname();
  const adding = path === "/admin/titles/new";
  return (
    <aside className="border-b border-border bg-surface/60 px-4 py-4 md:sticky md:top-0 md:flex md:h-dvh md:flex-col md:border-r md:border-b-0 md:py-9">
      <div className="flex items-center justify-between md:pl-2">
        <Link className="inline-flex items-center gap-2" href="/admin/titles">
          <Logo className="w-24" />
          <span className="border-l border-border pl-2 text-xs font-semibold tracking-widest text-rating">
            ADMIN
          </span>
        </Link>
        <Link
          className="flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground md:hidden"
          href="/"
        >
          На сайт <ArrowUpRight size={16} />
        </Link>
      </div>
      <nav
        aria-label="Управление каталогом"
        className="mt-4 flex flex-wrap gap-1 text-sm font-medium md:mt-12 md:flex-col"
      >
        {[
          {
            href: "/admin/titles",
            label: "Фильмы",
            Icon: Clapperboard,
            active: path.startsWith("/admin/titles") && !adding,
          },
          {
            href: "/admin/titles/new",
            label: "Добавить фильм",
            Icon: Plus,
            active: adding,
          },
          {
            href: "/admin/users",
            label: "Пользователи",
            Icon: Users,
            active: path === "/admin/users",
          },
          {
            href: "/admin/library",
            label: "Списки пользователей",
            Icon: Bookmark,
            active: path === "/admin/library",
          },
        ].map(({ href, label, Icon, active }) => (
          <Link
            key={href}
            href={href}
            aria-current={active ? "page" : undefined}
            className="flex min-h-11 items-center gap-2 rounded-control px-2 text-muted-foreground transition-colors hover:bg-surface-hover/60 hover:text-foreground aria-[current=page]:bg-surface-hover aria-[current=page]:text-foreground sm:gap-3 sm:px-3"
          >
            <Icon size={18} />
            {label}
          </Link>
        ))}
        <button
          type="button"
          className="flex min-h-11 items-center gap-2 rounded-control px-2 text-muted-foreground hover:bg-surface-hover hover:text-foreground sm:gap-3 sm:px-3"
          onClick={() => void logout()}
        >
          <LogOut size={18} />
          Выйти
        </button>
      </nav>
      <Link
        className="mt-auto hidden items-center justify-between border-t border-border px-3 pt-5 text-sm text-muted-foreground hover:text-foreground md:flex"
        href="/"
      >
        Перейти на сайт <ArrowUpRight size={17} />
      </Link>
    </aside>
  );
}
