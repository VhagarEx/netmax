import type { Metadata } from "next";
import type { ReactNode } from "react";
import "@fontsource-variable/inter";
import "@fontsource-variable/oswald";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Toaster } from "@/components/ui/sonner";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "Netmax", template: "%s | Netmax" },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ru" className="dark">
      <body>
        <TooltipProvider delayDuration={350}>{children}</TooltipProvider>
        <Toaster
          position="top-right"
          closeButton
          toastOptions={{ closeButtonAriaLabel: "Закрыть уведомление" }}
          offset={{ top: "6rem", right: "1rem" }}
          mobileOffset={{ top: "5rem", right: "1rem", left: "1rem" }}
        />
      </body>
    </html>
  );
}
