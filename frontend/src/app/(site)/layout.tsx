import type { ReactNode } from "react";
import { Header, Footer } from "@/components/brand/site-chrome";

import { viewer, privateRead } from "@/features/auth/server";
import { ViewerProvider } from "@/features/auth/viewer";
import type { Entry } from "@/features/auth/types";
export default async function SiteLayout({
  children,
}: {
  children: ReactNode;
}) {
  const user = await viewer();
  const entries = user ? await privateRead<Entry[]>("library") : [];
  return (
    <ViewerProvider user={user} entries={entries}>
      <div className="flex min-h-dvh flex-col">
        <a
          href="#main"
          className="sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:not-sr-only focus:bg-background focus:p-3"
        >
          К содержанию
        </a>
        <Header />
        <main id="main" className="flex-1 pt-16 md:pt-20">
          {children}
        </main>
        <Footer />
      </div>
    </ViewerProvider>
  );
}
