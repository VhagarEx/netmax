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
import { Plus, Check, Trash2 } from "lucide-react";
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
      else toast.success(message);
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
          <Plus />В избранное
        </Link>
      </Button>
    );
  if (entries.some((e) => e.title.id === titleId))
    return (
      <Button asChild variant="glass">
        <Link href="/library">
          <Check />В избранном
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
      <Plus />В избранное
    </Button>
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
    <div className="flex items-center gap-1">
      <Select
        disabled={busy}
        value={entry.status}
        onValueChange={(status) =>
          run(path, "PATCH", { status }, "Статус изменён")
        }
      >
        <SelectTrigger
          aria-label={"Статус · " + entry.title.name}
          className="min-w-0 flex-1 px-2 data-[size=default]:h-11"
        >
          <SelectValue />
        </SelectTrigger>
        <SelectContent position="popper">
          <SelectItem value="planned">{labels.planned}</SelectItem>
          <SelectItem value="watched">{labels.watched}</SelectItem>
        </SelectContent>
      </Select>
      {!admin && (
        <Hint label="Удалить из избранного">
          <Button
            disabled={busy}
            variant="ghost"
            size="icon"
            aria-label={"Удалить из избранного · " + entry.title.name}
            onClick={() =>
              run(path, "DELETE", undefined, "Фильм удалён из избранного")
            }
          >
            <Trash2 />
          </Button>
        </Hint>
      )}
    </div>
  );
}
