"use client";
import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ContentRail } from "@/features/catalog/content-rail";
import { TitleCard, TitlePreview } from "@/features/catalog/media";
import { TitleDialog } from "@/features/catalog/title-dialog";
import { titles, type Title } from "@/features/catalog/titles";
import { Weekly } from "./weekly";

function pick(...slugs: string[]) {
  return slugs.map((slug) => {
    const movie = titles.find((m) => m.slug === slug);
    if (!movie) throw new Error("Unknown film: " + slug);
    return movie;
  });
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
      .filter((movie) => movie.rating >= 8.1)
      .sort((a, b) => b.rating - a.rating),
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
export function Home() {
  const [selected, selectMovie] = useState<Title>();
  return (
    <>
      <Weekly movies={weekly} onOpen={selectMovie} />
      <div
        id="collections"
        className="shell mt-7 grid scroll-mt-24 gap-12 md:mt-8 lg:gap-14"
      >
        {collections.map(({ heading, wide, movies }) => {
          const Card = wide ? TitlePreview : TitleCard;
          return (
            <div className="min-w-0" key={heading}>
              <ContentRail
                peek
                heading={heading}
                wide={wide}
                items={movies.map((movie) => ({
                  id: movie.id,
                  content: <Card movie={movie} onOpen={selectMovie} />,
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
      <TitleDialog selected={selected} onClose={() => selectMovie(undefined)} />
    </>
  );
}
