import { connection } from "next/server";
import { Catalog } from "@/features/catalog/catalog";
export const metadata = { title: "Каталог" };
export default async function CatalogPage() {
  await connection();
  return (
    <div className="shell">
      <div className="mx-auto max-w-[1120px] pt-8 md:pt-12">
        <h1 className="type-page mb-6">Каталог</h1>
        <Catalog />
      </div>
    </div>
  );
}
