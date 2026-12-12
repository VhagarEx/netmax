import { requireAdmin } from "@/features/auth/server";
import type { ReactNode } from "react";
import { AdminNav } from "./nav";
export const metadata = {
  title: { default: "Netmax Admin", template: "%s | Netmax Admin" },
  robots: { index: false, follow: false },
};
export default async function AdminLayout({
  children,
}: {
  children: ReactNode;
}) {
  await requireAdmin();
  return (
    <div className="min-h-dvh md:grid md:grid-cols-[220px_minmax(0,1fr)] xl:grid-cols-[260px_minmax(0,1fr)]">
      <AdminNav />
      <main className="mx-auto w-full max-w-[1440px] min-w-0 px-4 py-7 sm:px-7 md:py-12 xl:px-14">
        {children}
      </main>
    </div>
  );
}
