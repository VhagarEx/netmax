"use client";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Hint } from "@/components/ui/tooltip";
import { useState, useTransition } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Check, Clock3, Heart, LoaderCircle } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { useViewer } from "@/features/auth/viewer";
import { write } from "@/features/auth/request";
import type { Entry } from "@/features/auth/types";

export const labels = { planned: "Буду смотреть", watched: "Посмотрел" };
function useMutation() {
  const router = useRouter();
  const [pending, start] = useTransition();
  const [busy, setBusy] = useState(false);
  async function run(
    path: string,
    method: string,
    body: unknown,
    message: string,
    removed?: Entry,
  ) {
    setBusy(true);
    try {
      const response = await write("library" + path, method, body);
      if (response.status === 401) {
        window.location.replace(
          "/login?next=" + encodeURIComponent(location.pathname),
        );
        return;
      }
      if (response.status === 409) toast.info("Уже в избранном");
      else if (!response.ok) throw new Error();
      else if (removed) {
        toast.success(message, {
          duration: 6000,
          action: {
            label: "Отменить",
            onClick: () => void run(
              "",
              "POST",
              { title_id: removed.title.id, status: removed.status },
              "Фильм возвращён в избранное",
            ),
          },
        });
      } else toast.success(message);
      start(() => router.refresh());
    } catch {
      toast.error("Не удалось обновить избранное. Попробуй ещё раз.");
    } finally {
      setBusy(false);
    }
  }
  return { busy: busy || pending, run };
}

export function SaveMovie({ titleId }: { titleId: number }) {
  const { user, entries } = useViewer();
  const { busy, run } = useMutation();
  if (!user)
    return (
      <Button asChild variant="glass">
        <Link href={"/login?next=/titles/" + titleId}>
          <Heart />В избранное
        </Link>
      </Button>
    );
  if (entries.some((e) => e.title.id === titleId))
    return (
      <Button asChild variant="glass">
        <Link href="/library">
          <Heart className="fill-current" />В избранном
        </Link>
      </Button>
    );
  return (
    <Button
      variant="glass"
      disabled={busy}
      onClick={() =>
        run(
          "",
          "POST",
          { title_id: titleId },
          "Фильм добавлен в «Буду смотреть»",
        )
      }
    >
      {busy ? <LoaderCircle className="animate-spin" /> : <Heart />}В избранное
    </Button>
  );
}

export function FavoriteHeart({ movie }: { movie: Entry["title"] }) {
  const { user, entries } = useViewer();
  const entry = entries.find((item) => item.title.id === movie.id);
  const { busy, run } = useMutation();
  const router = useRouter();
  const label = entry ? "Удалить из избранного" : "Добавить в избранное";
  return (
    <Hint label={label}>
      <button
        type="button"
        className="absolute top-0 right-0 grid size-11 cursor-pointer place-items-center rounded-full text-white disabled:cursor-wait"
        disabled={busy}
        aria-busy={busy}
        aria-label={label + " · " + movie.name}
        onClick={() => {
          if (!user) return router.push("/login?next=/titles/" + movie.id);
          if (entry) {
            void run("/" + entry.id, "DELETE", undefined, "Фильм удалён из избранного", entry);
          } else {
            void run("", "POST", { title_id: movie.id }, "Фильм добавлен в «Буду смотреть»");
          }
        }}
      >
        <span className="rounded-full bg-glass p-2 transition-colors hover:bg-black/80">
          {busy ? (
            <LoaderCircle className="size-4 animate-spin" aria-hidden />
          ) : (
            <Heart className={entry ? "size-4 fill-current" : "size-4"} aria-hidden />
          )}
        </span>
      </button>
    </Hint>
  );
}

export function EntryControls({
  entry,
  admin = false,
}: {
  entry: Entry;
  admin?: boolean;
}) {
  const { busy, run } = useMutation();
  const path = (admin ? "/all/" : "/") + entry.id;
  return (
    <div className={admin ? "flex items-center" : "mt-auto flex items-center"}>
      <Select
        disabled={busy}
        value={entry.status}
        onValueChange={(status) =>
          run(path, "PATCH", { status }, "Статус изменён")
        }
      >
        <SelectTrigger
          aria-label={"Статус · " + entry.title.name}
          className={admin
            ? "min-w-0 flex-1 px-2 data-[size=default]:h-11"
            : "min-w-0 cursor-pointer gap-1 border-0 px-0! text-xs shadow-none! data-[size=default]:h-11 sm:gap-2 sm:text-sm dark:bg-transparent"}
        >
          {!admin && (entry.status === "watched" ? (
            <Check className="size-4 text-emerald-400" aria-hidden />
          ) : (
            <Clock3 className="size-4 text-muted-foreground" aria-hidden />
          ))}
          <SelectValue />
        </SelectTrigger>
        <SelectContent position="popper">
          <SelectItem value="planned">{labels.planned}</SelectItem>
          <SelectItem value="watched">{labels.watched}</SelectItem>
        </SelectContent>
      </Select>
      {!admin && <FavoriteHeart movie={entry.title} />}
    </div>
  );
}
