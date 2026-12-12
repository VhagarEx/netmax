import { notFound } from "next/navigation";
import type { Title } from "./titles";

export type Genre = { id: number; name: string };

async function read<T>(path: string, signal?: AbortSignal): Promise<T> {
  const origin =
    typeof window === "undefined"
      ? (process.env.API_ORIGIN ?? "http://127.0.0.1:8000")
      : "";
  const response = await fetch(origin + "/api/" + path, {
    cache: "no-store",
    signal,
  });
  if (response.status === 404 && path.startsWith("titles/")) notFound();
  if (!response.ok) throw new Error("Сервис каталога недоступен");
  return response.json();
}

export function getTitles(query = "", genre = "", signal?: AbortSignal) {
  const params = new URLSearchParams();
  if (query.trim()) params.set("q", query.trim());
  if (genre && genre !== "Все") params.set("genre", genre);
  return read<Title[]>("titles" + (params.size ? "?" + params : ""), signal);
}
export function getGenres(signal?: AbortSignal) {
  return read<Genre[]>("genres", signal);
}
export function getTitle(id: string) {
  if (!/^[1-9]\d{0,9}$/.test(id) || Number(id) > 2147483647) notFound();
  return read<Title>("titles/" + id);
}
