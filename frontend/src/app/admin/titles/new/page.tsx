import { getGenres } from "@/features/catalog/api";
import { TitleForm } from "@/features/catalog/title-form";
export const metadata = { title: "Добавить фильм" };
export default async function Create() {
  return <TitleForm genres={await getGenres()} />;
}
