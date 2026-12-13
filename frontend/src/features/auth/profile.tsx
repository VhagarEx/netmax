"use client";
import Link from "next/link";
import { Bookmark, ChevronDown, LogOut, Settings } from "lucide-react";
import { toast } from "sonner";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import { write } from "./request";
import type { Viewer } from "./types";

export async function logout() {
  try {
    const res = await write("auth/logout", "POST");
    if (!res.ok && res.status !== 401) throw new Error();
    window.location.replace("/");
  } catch {
    toast.error("Не удалось выйти. Повтори попытку.");
  }
}
export function Profile({ user }: { user: Viewer }) {
  const fullName = [user.firstName, user.lastName].filter(Boolean).join(" ");
  const initials = (
    (user.firstName[0] ?? "") + (user.lastName[0] ?? "") ||
    user.username.slice(0, 2)
  ).toUpperCase();
  const avatar = (
    <span
      aria-hidden
      className="grid size-10 shrink-0 place-items-center rounded-full bg-primary text-sm font-medium text-primary-foreground"
    >
      {initials}
    </span>
  );
  return (
    <DropdownMenu modal={false}>
      <DropdownMenuTrigger
        aria-label={"Профиль · " + user.username}
        className="flex min-h-11 items-center gap-2 rounded-control text-sm font-medium"
      >
        {avatar}
        <ChevronDown size={16} />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-72 max-w-[calc(100vw-2rem)]">
        <div className="flex items-center gap-3 px-2 py-3">
          {avatar}
          <div className="min-w-0 text-sm wrap-anywhere">
            <p className="font-medium">{fullName || user.username}</p>
            {fullName && (
              <p className="mt-0.5 text-muted-foreground">{user.username}</p>
            )}
          </div>
        </div>
        <DropdownMenuSeparator />
        <DropdownMenuItem asChild>
          <Link href="/library">
            <Bookmark />
            Избранное
          </Link>
        </DropdownMenuItem>
        {user.admin && (
          <DropdownMenuItem asChild>
            <Link href="/admin">
              <Settings />
              Панель управления
            </Link>
          </DropdownMenuItem>
        )}
        <DropdownMenuSeparator />
        <DropdownMenuItem onSelect={() => void logout()}>
          <LogOut />
          Выйти
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
