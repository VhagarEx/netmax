"use client";
import { useState, type FormEvent } from "react";
import { write } from "./request";
import Link from "next/link";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { PasswordInput } from "@/components/form/inputs";
import type { RegistrationFields, Viewer } from "./types";

type Field = keyof RegistrationFields;
type Errors = Partial<Record<Field, string>>;
const fields: Record<Field, { label: string; autoComplete: string }> = {
  lastName: { label: "Фамилия", autoComplete: "family-name" },
  givenNames: {
    label: "Имя и отчество (при наличии)",
    autoComplete: "given-name",
  },
  email: { label: "Email", autoComplete: "email" },
  username: { label: "Логин", autoComplete: "username" },
  password: { label: "Пароль", autoComplete: "new-password" },
  passwordConfirmation: {
    label: "Повторите пароль",
    autoComplete: "new-password",
  },
};
const registration = Object.keys(fields) as Field[];
const login: Field[] = ["username", "password"];
const mismatch = "Пароли не совпадают";
function validate(form: HTMLFormElement) {
  const errors: Errors = {};
  const value = (field: Field) =>
    (form.elements.namedItem(field) as HTMLInputElement).value;
  for (const field of registration) {
    if (!value(field).trim()) errors[field] = "Заполните поле";
  }
  if (
    !errors.email &&
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value("email").trim())
  )
    errors.email = "Введите email в формате name@example.ru";
  if (!errors.password && value("password").length < 8)
    errors.password = "Пароль должен содержать не менее 8 символов";
  if (
    !errors.passwordConfirmation &&
    value("password") !== value("passwordConfirmation")
  )
    errors.passwordConfirmation = mismatch;
  return errors;
}

export function AccountForm({
  register = false,
  next = "/",
  created = false,
}: {
  register?: boolean;
  next?: string;
  created?: boolean;
}) {
  const [errors, setErrors] = useState<Errors>({});
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  function clearError(field: Field) {
    setErrors((previous) => {
      const clearConfirmation =
        field === "password" && previous.passwordConfirmation === mismatch;
      const clearLogin = !register && previous.password;
      if (!previous[field] && !clearConfirmation && !clearLogin) return previous;
      const updated = { ...previous };
      delete updated[field];
      if (clearConfirmation) delete updated.passwordConfirmation;
      if (clearLogin) delete updated.password;
      return updated;
    });
  }
  const suffix = next === "/" ? "" : "?next=" + encodeURIComponent(next);
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setMessage("");
    const data = Object.fromEntries(new FormData(form));
    let issues: Errors = register ? validate(form) : {};
    if (!Object.keys(issues).length) {
      setBusy(true);
      try {
        const response = await write(
          register ? "auth/register" : "auth/login",
          "POST",
          data,
        );
        if (response.ok) {
          if (register) {
            window.location.replace(
              "/login?created=1" + (suffix ? "&" + suffix.slice(1) : ""),
            );
          } else {
            const { user }: { user: Viewer } = await response.json();
            window.location.replace(user.admin ? "/admin/titles" : next);
          }
          return;
        }
        if (response.status !== 422 && response.status !== 401)
          throw new Error();
        issues = await response.json();
      } catch {
        setMessage("Не удалось отправить форму. Попробуй ещё раз.");
        return;
      } finally {
        setBusy(false);
      }
    }
    setErrors(issues);
    const first = registration.find((key) => issues[key]);
    if (first) document.getElementById(first)?.focus();
  }
  return (
    <div className="shell">
      <div className="mx-auto max-w-[440px] pt-9 sm:pt-14">
        <h1 className="type-page mb-7">{register ? "Регистрация" : "Вход"}</h1>
        <form onSubmit={submit} noValidate className="grid gap-4">
          {(register ? registration : login).map((field) => {
            const { label, autoComplete } = fields[field];
            const password =
              field === "password" || field === "passwordConfirmation";
            const error = errors[field];
            const hint = register && field === "password" && !error;
            const props = {
              id: field,
              name: field,
              onChange: () => clearError(field),
              required: true,
              autoComplete:
                password && !register ? "current-password" : autoComplete,
              "aria-invalid": !!error,
              "aria-describedby":
                error || hint ? field + "-message" : undefined,
              className: "scroll-mt-36",
            };
            return (
              <div key={field} className="grid gap-2">
                <Label htmlFor={field}>{label}</Label>
                {password ? (
                  <PasswordInput {...props} />
                ) : (
                  <Input
                    {...props}
                    type={field === "email" ? "email" : "text"}
                  />
                )}
                {error ? (
                  <p
                    id={field + "-message"}
                    className="text-sm text-destructive"
                  >
                    {error}
                  </p>
                ) : hint ? (
                  <p
                    id={field + "-message"}
                    className="text-sm text-muted-foreground"
                  >
                    Не менее 8 символов
                  </p>
                ) : null}
              </div>
            );
          })}
          {message && (
            <p role="alert" className="text-sm text-destructive">
              {message}
            </p>
          )}
          {created && !register && (
            <p role="status" className="text-sm">
              Аккаунт создан. Войди с новым логином и паролем.
            </p>
          )}
          <Button type="submit" disabled={busy}>
            {busy ? "Отправка…" : register ? "Зарегистрироваться" : "Войти"}
          </Button>
        </form>
        <Link
          className="mx-auto mt-3 flex min-h-11 w-fit items-center text-sm font-semibold underline-offset-4 hover:underline"
          onNavigate={() => window.scrollTo(0, 0)}
          href={(register ? "/login" : "/register") + suffix}
        >
          {register ? "Перейти ко входу" : "Зарегистрироваться"}
        </Link>
      </div>
    </div>
  );
}
