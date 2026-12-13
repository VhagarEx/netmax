"use client";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useState, type FormEvent } from "react";
import { write } from "@/features/auth/request";
import Link from "next/link";
import { ArrowLeft, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import type { Genre } from "./api";
import type { Title } from "./titles";

const messages: Record<string, string> = {
  name: "Укажи название до 180 символов",
  year: "Введи целый год от 1888 до " + new Date().getFullYear(),
  genre_id: "Выбери жанр",
  trailer: "Вставь ссылку на видео YouTube или его ID из 11 символов",
  imdb: "Вставь ссылку на фильм на IMDb или его ID, например tt0816692",
  description: "Добавь описание до 5000 символов",
  poster_path: "Укажи путь вида /posters/dune.jpg или оставь поле пустым",
};

export function TitleForm({
  movie,
  genres,
}: {
  movie?: Title;
  genres: Genre[];
}) {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false);
  const apiPath = movie ? "titles/" + movie.id : "titles";
  async function send(method: string, body?: unknown) {
    setBusy(true);
    setErrors({});
    try {
      const response = await write(apiPath, method, body);
      if (response.status === 422) {
        const data = await response.json();
        const issues: Record<string, string> = {};
        if (Array.isArray(data.detail)) {
          for (const issue of data.detail) {
            const field = issue.loc.at(-1);
            issues[field] = messages[field] ?? "Проверь значение";
          }
        } else Object.assign(issues, data);
        setErrors(issues);
        document.getElementById(Object.keys(issues)[0])?.focus();
        return;
      }
      if (!response.ok) throw new Error();
      location.replace(
        method === "DELETE"
          ? "/admin/titles?deleted=1"
          : "/admin/titles?saved=" + (await response.json()).id,
      );
    } catch {
      setErrors({ form: "Не удалось сохранить изменения. Попробуй ещё раз." });
    } finally {
      setBusy(false);
    }
  }
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const values = Object.fromEntries(new FormData(event.currentTarget));
    send(movie ? "PUT" : "POST", {
      ...values,
      year: Number(values.year),
      genre_id: Number(values.genre_id),
    });
  }
  function props(id: string) {
    return {
      id,
      name: id,
      onChange: errors[id] ? () => setErrors((previous) => {
        const next = { ...previous };
        delete next[id];
        return next;
      }) : undefined,
      "aria-invalid": !!errors[id],
      "aria-describedby": errors[id] ? id + "-error" : undefined,
    };
  }
  const { name: genreName, onChange: clearGenreError, ...genreTrigger } = props("genre_id");
  function error(id: string) {
    return (
      errors[id] && (
        <p role="alert" id={id + "-error"} className="text-sm text-destructive">
          {errors[id]}
        </p>
      )
    );
  }
  return (
    <div className="max-w-3xl">
      <Link
        href="/admin/titles"
        className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft size={16} />
        Все фильмы
      </Link>
      <form noValidate onSubmit={submit} className="grid min-w-0 gap-6 py-6">
        <h1 className="type-page">
          {movie ? "Изменить фильм" : "Добавить фильм"}
        </h1>
        <div className="grid gap-2">
          <Label htmlFor="name">Название</Label>
          <Input {...props("name")} defaultValue={movie?.name} />
          {error("name")}
        </div>
        <div className="grid items-start gap-5 sm:grid-cols-[1fr_2fr]">
          <div className="grid gap-2">
            <Label htmlFor="year">Год выхода</Label>
            <Input
              {...props("year")}
              inputMode="numeric"
              type="number"
              defaultValue={movie?.year}
            />
            {error("year")}
          </div>
          <div className="grid gap-2">
            <Label htmlFor="genre_id">Жанр</Label>
            <Select
              name={genreName}
              onValueChange={clearGenreError}
              defaultValue={genres.find((g) => g.name === movie?.genre)?.id.toString()}
            >
              <SelectTrigger
                {...genreTrigger}
                className="w-full text-base data-[size=default]:h-11"
              >
                <SelectValue placeholder="Выбери жанр" />
              </SelectTrigger>
              <SelectContent position="popper">
                {genres.map((g) => (
                  <SelectItem key={g.id} value={String(g.id)}>{g.name}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            {error("genre_id")}
          </div>
        </div>
        <div className="grid gap-2">
          <Label htmlFor="description">Описание</Label>
          <Textarea
            className="min-h-32"
            {...props("description")}
            defaultValue={movie?.synopsis}
          />
          {error("description")}
        </div>
        <div className="grid gap-2">
          <Label htmlFor="poster_path">Путь к постеру (необязательно)</Label>
          <Input
            {...props("poster_path")}
            defaultValue={movie?.posterPath ?? ""}
            placeholder="/posters/dune.jpg"
          />
          {error("poster_path")}
        </div>
        <div className="grid gap-5 md:grid-cols-2">
          <div className="grid content-start gap-2">
            <Label htmlFor="trailer">Трейлер на YouTube (необязательно)</Label>
            <Input
              {...props("trailer")}
              inputMode="url"
              spellCheck={false}
              defaultValue={movie?.trailer ? "https://www.youtube.com/watch?v=" + movie.trailer : ""}
              placeholder="https://youtu.be/zSWdZVtXT7E"
            />
            {error("trailer")}
          </div>
          <div className="grid content-start gap-2">
            <Label htmlFor="imdb">Фильм на IMDb (необязательно)</Label>
            <Input
              {...props("imdb")}
              inputMode="url"
              spellCheck={false}
              defaultValue={movie?.imdb ? "https://www.imdb.com/title/" + movie.imdb + "/" : ""}
              placeholder="https://www.imdb.com/title/tt0816692/"
            />
            {error("imdb")}
          </div>
        </div>
        {error("form")}
        <div className="flex flex-wrap gap-2">
          <Button disabled={busy} type="submit">
            {movie ? "Сохранить" : "Добавить фильм"}
          </Button>
          <Button asChild variant="secondary">
            <Link href="/admin/titles">Отмена</Link>
          </Button>
          {movie && (
            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button
                  disabled={busy}
                  type="button"
                  variant="ghost"
                  className="text-destructive sm:ml-auto"
                >
                  <Trash2 />
                  Удалить
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogTitle>Удалить фильм?</AlertDialogTitle>
                <AlertDialogDescription className="wrap-anywhere">
                  «{movie.name}» исчезнет из каталога. Отменить удаление нельзя.
                </AlertDialogDescription>
                <AlertDialogFooter>
                  <AlertDialogCancel>Отмена</AlertDialogCancel>
                  <AlertDialogAction
                    variant="destructive"
                    onClick={() => send("DELETE")}
                  >
                    Удалить
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          )}
        </div>
      </form>
    </div>
  );
}
