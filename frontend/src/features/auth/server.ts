import "server-only";
import { cache } from "react";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import type { Viewer } from "./types";

export async function privateRead<T>(path: string): Promise<T> {
  const session = (await cookies()).get("sessionid");
  const res = await fetch(
    (process.env.API_ORIGIN ?? "http://127.0.0.1:8000") + "/api/" + path,
    {
      cache: "no-store",
      headers: session
        ? { Cookie: "sessionid=" + encodeURIComponent(session.value) }
        : {},
    },
  );
  if (res.status === 401) redirect("/login");
  if (res.status === 403) redirect("/");
  if (!res.ok) throw new Error("Сервис аккаунтов недоступен");
  return res.json();
}

export const viewer = cache(async () => {
  if (!(await cookies()).has("sessionid")) return null;
  return (await privateRead<{ user: Viewer | null }>("auth/session")).user;
});

export async function requireAdmin() {
  const user = await viewer();
  if (!user) redirect("/login?next=/admin");
  if (!user.admin) redirect("/");
}
