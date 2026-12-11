"use client";
import { useState, type FormEvent } from "react";
import Link from "next/link";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { PasswordInput } from "@/components/form/inputs";
import type { RegistrationFields } from "./types";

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
    errors.passwordConfirmation = "Пароли не совпадают";
  return errors;
}

export function AccountForm({ register = false }: { register?: boolean }) {
  const [errors, setErrors] = useState<Errors>({});
  const [success, setSuccess] = useState(false);
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!register) return;
    const issues = validate(event.currentTarget);
    setErrors(issues);
    const first = registration.find((field) => issues[field]);
    setSuccess(!first);
    if (first) document.getElementById(first)?.focus();
  }
  return (
    <div className="shell">
      <div className="mx-auto max-w-[440px] pt-9 sm:pt-14">
        <h1 className="type-page mb-7">{register ? "Регистрация" : "Вход"}</h1>
        <form
          onSubmit={submit}
          noValidate
          className="grid gap-4"
          onChange={() => setSuccess(false)}
        >
          {(register ? registration : login).map((field) => {
            const { label, autoComplete } = fields[field];
            const password =
              field === "password" || field === "passwordConfirmation";
            const error = errors[field];
            const hint = register && field === "password" && !error;
            const props = {
              id: field,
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
          <p className="mt-1 text-sm text-muted-foreground">
            {register
              ? "Проверка проходит в браузере. Аккаунт пока не создаётся."
              : "Вход станет доступен после подключения аккаунтов."}
          </p>
          <Button type="submit" disabled={!register}>
            {register ? "Проверить данные" : "Войти"}
          </Button>
          <p
            role="status"
            className="text-center text-sm font-medium empty:hidden"
          >
            {success && "Данные прошли проверку"}
          </p>
        </form>
        <Link
          className="mx-auto mt-3 flex min-h-11 w-fit items-center text-sm font-semibold underline-offset-4 hover:underline"
          onNavigate={() => window.scrollTo(0, 0)}
          href={register ? "/login" : "/register"}
        >
          {register ? "Перейти ко входу" : "Зарегистрироваться"}
        </Link>
      </div>
    </div>
  );
}
