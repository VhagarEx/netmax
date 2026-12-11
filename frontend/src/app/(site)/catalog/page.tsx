import { Catalog } from "@/features/catalog/catalog";
export const metadata = { title: "Каталог" };
export default async function CatalogPage({
  searchParams,
}: PageProps<"/catalog">) {
  const { q, genre } = await searchParams;
  return (
    <div className="shell">
      <div className="mx-auto max-w-[1120px] pt-8 md:pt-12">
        <h1 className="type-page mb-6">Каталог</h1>
        <Catalog
          key={JSON.stringify([q, genre])}
          initialQuery={typeof q === "string" ? q : ""}
          initialGenre={typeof genre === "string" ? genre : "Все"}
        />
      </div>
    </div>
  );
}
