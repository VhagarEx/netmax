"use client";
import { Button } from "@/components/ui/button";
export default function ErrorPage() {
  return (
    <div className="shell py-20">
      <h1 className="type-page">Не удалось загрузить данные</h1>
      <p className="my-4">Проверь соединение и попробуй ещё раз.</p>
      <Button onClick={() => location.reload()}>Повторить</Button>
    </div>
  );
}
