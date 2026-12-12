import { getGenres, getTitles } from "@/features/catalog/api";
import { TitleTable } from "./title-table";
export const metadata = { title: "Фильмы" };
export default async function Titles() {
  const [movies, genres] = await Promise.all([getTitles(), getGenres()]);
  return <TitleTable movies={movies} genres={genres} />;
}
