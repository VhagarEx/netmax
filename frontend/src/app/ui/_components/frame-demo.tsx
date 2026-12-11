import { useState } from "react";
import { Header, Footer } from "@/components/brand/site-chrome";
import { SectionHeading } from "@/components/section-heading";
import { toast } from "sonner";
export function FrameDemo() {
  const [active, setActive] = useState("/");
  function navigate(path: string) {
    if (path === "/catalog#search") {
      document.getElementById("catalog-demo")?.querySelector("input")?.focus();
      return;
    }
    setActive(path);
    toast("Предпросмотр перехода", { description: path });
  }
  return (
    <section id="layout-demo" className="sample">
      <SectionHeading>Шапка и футер</SectionHeading>
      <div className="overflow-hidden rounded-panel border">
        <Header onNavigate={navigate} active={active} />
        <div className="py-5 text-center text-sm text-muted-foreground">
          Предпросмотр · {active}
        </div>
        <Footer onNavigate={navigate} />
      </div>
    </section>
  );
}
