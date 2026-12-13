import { connection } from "next/server";
import { Catalog } from "@/features/catalog/catalog";
export const metadata = { title: "Каталог" };
export default async function CatalogPage() {
  await connection();
  return (
    <div className="shell">
      <div className="mx-auto max-w-[1500px] pt-8 md:pt-12">
        <Catalog />
      </div>
    </div>
  );
}
