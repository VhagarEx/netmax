import { SaveMovie } from "@/features/library/controls";
import Link from "next/link";
import { ChevronLeft, ExternalLink } from "lucide-react";
import { getTitle, getTitles } from "@/features/catalog/api";
import { Artwork, TitleMetadata, TitlePreview } from "@/features/catalog/media";
import { Trailer } from "@/features/catalog/title-dialog";
import { ContentRail } from "@/features/catalog/content-rail";
import { Button } from "@/components/ui/button";

type Props = { params: Promise<{ id: string }> };
export async function generateMetadata({ params }: Props) {
  const film = await getTitle((await params).id);
  return { title: film.name };
}
export default async function TitlePage({ params }: Props) {
  const film = await getTitle((await params).id);
  const similar = (await getTitles("", film.genre)).filter(
    (item) => item.id !== film.id && item.backdropPath,
  );
  const image = ["dune", "batman", "interstellar"].includes(film.slug)
    ? "/weekly/" + film.slug + ".jpg"
    : film.backdropPath;
  return (
    <>
      <section className="relative isolate overflow-hidden">
        {image && (
          <div className="absolute inset-x-0 top-0 -z-10 h-[66vw] md:left-[20%] md:h-full md:[mask-image:linear-gradient(to_right,transparent,#000_18%)]">
            <Artwork src={image} priority sizes="100vw" />
            <div className="absolute inset-0 bg-linear-to-t from-background via-background/5 to-transparent md:via-background/20" />
            <div className="absolute inset-0 hidden bg-linear-to-r from-background via-background/55 to-transparent md:block" />
          </div>
        )}
        <div className="shell">
          <div className="flex items-center pt-4 md:pt-7">
            <Button asChild variant="glass" className="bg-black/45 px-3">
              <Link href="/catalog">
                <ChevronLeft />
                Каталог
              </Link>
            </Button>
          </div>
          <div
            className={
              "max-w-[42rem] pb-10 md:w-[51%] md:pb-16 " +
              (image ? "pt-[35vw] md:pt-[clamp(7rem,13vw,18rem)]" : "pt-16")
            }
          >
            <h1 className="type-hero mb-5 text-balance wrap-anywhere">
              {film.name}
            </h1>
            <TitleMetadata movie={film} />
            <p className="mt-5 max-w-[54ch] text-base/7 whitespace-pre-line text-foreground/90 wrap-anywhere lg:text-lg/8">
              {film.synopsis}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <SaveMovie titleId={film.id} />
              <Trailer movie={film} />
              {film.imdb && (
                <Button asChild variant="glass">
                  <a
                    href={"https://www.imdb.com/title/" + film.imdb + "/"}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    IMDb <ExternalLink />
                  </a>
                </Button>
              )}
            </div>
          </div>
        </div>
      </section>
      {similar.length > 0 && (
        <div className="shell">
          <ContentRail
            wide
            peek
            heading="Похожие фильмы"
            items={similar.map((movie) => ({
              id: movie.id,
              content: <TitlePreview movie={movie} linked />,
            }))}
          />
        </div>
      )}
    </>
  );
}
