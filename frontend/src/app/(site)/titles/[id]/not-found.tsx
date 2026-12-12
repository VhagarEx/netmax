import Link from "next/link";
export default function Missing() {
  return (
    <div className="shell py-20">
      <h1 className="type-page mb-5">Фильм не найден</h1>
      <Link className="underline" href="/catalog">
        Вернуться в каталог
      </Link>
    </div>
  );
}
