export async function write(path: string, method: string, data?: unknown) {
  const csrf = await fetch("/api/auth/csrf", { cache: "no-store" });
  if (!csrf.ok) throw new Error("Не удалось получить токен");
  const { token } = await csrf.json();
  return fetch("/api/" + path, {
    method,
    headers: { "X-CSRFToken": token, "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
}

export function destination(value: string | null) {
  return value && /^\/(?:titles\/[1-9]\d*|library|admin|catalog)$/.test(value)
    ? value
    : "/";
}
