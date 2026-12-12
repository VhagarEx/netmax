"use client";
import { Button } from "@/components/ui/button";
export default function ErrorPage() {
  return (
    <>
      <h1 className="type-page mb-5">Не удалось загрузить каталог</h1>
      <Button onClick={() => location.reload()}>Повторить</Button>
    </>
  );
}
