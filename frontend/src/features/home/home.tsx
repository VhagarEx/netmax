import { getTitles } from "@/features/catalog/api";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ContentRail } from "@/features/catalog/content-rail";
import { TitleCard, TitlePreview } from "@/features/catalog/media";
import { Weekly } from "./weekly";

export async function Home() {
  const titles = await getTitles();
  function pick(...slugs: string[]) {
    return slugs.flatMap((slug) => titles.filter((m) => m.slug === slug));
  }
  const weekly = pick("dune", "interstellar", "batman");
  const collections = [
    {
      heading: "Кино на вечер",
      wide: true,
      movies: pick(
        "interstellar",
        "batman",
        "budapest",
        "blade",
        "lalaland",
        "madmax",
        "martian",
        "mitty",
        "parasite",
        "whiplash",
      ),
    },
    {
      heading: "С высоким рейтингом",
      wide: false,
      movies: titles
        .filter((movie) => (movie.rating ?? 0) >= 8.1)
        .sort((a, b) => (b.rating ?? 0) - (a.rating ?? 0)),
    },
    {
      heading: "До двух часов",
      wide: true,
      movies: pick(
        "drive",
        "robot",
        "whiplash",
        "arrival",
        "truman",
        "mitty",
        "budapest",
      ),
    },
  ];
  return (
    <>
      {weekly.length > 0 && <Weekly movies={weekly} />}
      <div
        id="collections"
        className="shell mt-7 grid scroll-mt-24 gap-12 md:mt-8 lg:gap-14"
      >
        {collections
          .filter((row) => row.movies.length)
          .map(({ heading, wide, movies }) => {
            const Card = wide ? TitlePreview : TitleCard;
            return (
              <div className="min-w-0" key={heading}>
                <ContentRail
                  peek
                  heading={heading}
                  wide={wide}
                  items={movies.map((movie) => ({
                    id: movie.id,
                    content: <Card movie={movie} linked />,
                  }))}
                />
              </div>
            );
          })}
      </div>
      <Link
        href="/catalog"
        className="mx-auto mt-10 flex min-h-11 w-fit items-center gap-2 font-semibold hover:underline"
      >
        Перейти в каталог <ArrowRight size={19} />
      </Link>
    </>
  );
}
