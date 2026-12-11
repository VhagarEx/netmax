import type { ReactNode } from "react";
import { Header, Footer } from "@/components/brand/site-chrome";

export default function SiteLayout({ children }: { children: ReactNode }) {
  return (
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
  );
}
