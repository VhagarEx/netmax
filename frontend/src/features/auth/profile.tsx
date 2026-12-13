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
  const initials = (
    (user.firstName[0] ?? "") + (user.lastName[0] ?? "") ||
    user.username.slice(0, 2)
  ).toUpperCase();
  return (
    <DropdownMenu modal={false}>
      <DropdownMenuTrigger
        aria-label={"Профиль · " + user.username}
        className="flex min-h-11 items-center gap-2 rounded-control text-sm font-medium"
      >
        <span className="grid size-9 place-items-center rounded-full bg-primary text-primary-foreground">
          {initials}
        </span>
        <span className="hidden max-w-32 truncate @5xl:inline">
          {user.username}
        </span>
        <ChevronDown size={16} />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-56">
        <p className="truncate px-2 py-2 text-sm text-muted-foreground">
          {user.username}
        </p>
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
