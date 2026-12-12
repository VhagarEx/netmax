import { requireAdmin } from "@/features/auth/server";
import { getGenres, getTitle } from "@/features/catalog/api";
import { TitleForm } from "@/features/catalog/title-form";
export const metadata = { title: "Изменить фильм" };
export default async function Edit({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  await requireAdmin();
  const [movie, genres] = await Promise.all([
    getTitle((await params).id),
    getGenres(),
  ]);
  return <TitleForm genres={genres} movie={movie} />;
}
