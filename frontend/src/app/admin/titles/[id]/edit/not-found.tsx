import Link from "next/link";
export default function Missing() {
  return (
    <>
      <h1 className="type-page mb-5">Фильм не найден</h1>
      <Link href="/admin/titles" className="underline">
        К списку фильмов
      </Link>
    </>
  );
}
