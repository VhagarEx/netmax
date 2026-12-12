"use client";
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
      if (response.status === 409) toast.info("Уже в списке");
      else if (!response.ok) throw new Error();
      else toast.success(message);
      start(() => router.refresh());
    } catch {
      toast.error("Не удалось обновить список. Попробуй ещё раз.");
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
          <Plus />В мой список
        </Link>
      </Button>
    );
  if (entries.some((e) => e.title.id === titleId))
    return (
      <Button asChild variant="glass">
        <Link href="/library">
          <Check />В списке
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
      <Plus />В мой список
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
      <select
        className="h-11 min-w-0 flex-1 rounded-control border border-input bg-surface px-2 text-sm"
        disabled={busy}
        aria-label={"Статус · " + entry.title.name}
        value={entry.status}
        onChange={(event) =>
          run(path, "PATCH", { status: event.target.value }, "Статус изменён")
        }
      >
        <option value="planned">{labels.planned}</option>
        <option value="watched">{labels.watched}</option>
      </select>
      {!admin && (
        <Button
          disabled={busy}
          variant="ghost"
          size="icon"
          aria-label={"Удалить из списка · " + entry.title.name}
          title="Удалить из списка"
          onClick={() =>
            run(path, "DELETE", undefined, "Фильм удалён из списка")
          }
        >
          <Trash2 />
        </Button>
      )}
    </div>
  );
}
