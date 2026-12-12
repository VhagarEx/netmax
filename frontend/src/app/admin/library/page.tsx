import { privateRead, requireAdmin } from "@/features/auth/server";
import { EntryControls } from "@/features/library/controls";
import type { Entry } from "@/features/auth/types";
export const metadata = { title: "Списки пользователей" };
export default async function Watchlists() {
  await requireAdmin();
  const entries = await privateRead<Entry[]>("library/all");
  return (
    <>
      <h1 className="type-page mb-7">Списки пользователей</h1>
      {entries.length === 0 && (
        <p className="text-muted-foreground">
          Пользователи пока не добавили фильмы.
        </p>
      )}
      {entries.map((entry) => (
        <div
          key={entry.id}
          className="grid items-center gap-3 border-t border-border py-4 sm:grid-cols-[minmax(0,1fr)_minmax(0,2fr)_170px]"
        >
          <p className="text-sm text-muted-foreground wrap-anywhere">
            {entry.owner}
          </p>
          <p className="font-medium wrap-anywhere">{entry.title.name}</p>
          <EntryControls admin entry={entry} />
        </div>
      ))}
    </>
  );
}
