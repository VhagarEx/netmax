"use client";
import { useEffect, useRef, type ReactNode } from "react";
import { useReducedMotion } from "framer-motion";
import { SectionHeading } from "@/components/section-heading";
import {
  Carousel,
  CarouselItem,
  CarouselContent,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { cn } from "@/lib/utils";
import styles from "./content-rail.module.css";

const arrow =
  "static size-11 translate-y-0 rounded-control border-border bg-surface [&_svg]:size-5";
const visibleFraction = 0.9;
export function ContentRail({
  heading,
  actions,
  items,
  wide = false,
  peek = false,
}: {
  heading: string;
  actions?: ReactNode;
  items: { id: number; content: ReactNode }[];
  wide?: boolean;
  peek?: boolean;
}) {
  const reduced = useReducedMotion();
  const rail = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!peek || !rail.current) return;
    const root = rail.current.querySelector('[data-slot="carousel-content"]');
    if (!root) return;

    // Measure the card itself, excluding the gap on the left of each slide.
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          entry.target.toggleAttribute(
            "data-preview",
            entry.intersectionRatio < visibleFraction,
          );
        }
      },
      { root, threshold: visibleFraction },
    );
    root
      .querySelectorAll('[data-slot="carousel-item"] > *')
      .forEach((card) => observer.observe(card));
    return () => observer.disconnect();
  }, [peek, wide, items]);

  return (
    <Carousel
      aria-label={heading}
      opts={{ align: "start", duration: reduced ? 0 : 20 }}
      className="@container"
    >
      <SectionHeading
        actions={
          <div className="flex items-center gap-2">
            {actions}
            <div className="hidden gap-2 @2xl:flex">
              <CarouselPrevious
                className={cn(
                  arrow,
                  peek && "rounded-full border-0 bg-transparent",
                )}
              />
              <CarouselNext
                className={cn(
                  arrow,
                  peek && "rounded-full border-0 bg-transparent",
                )}
              />
            </div>
          </div>
        }
      >
        {heading}
      </SectionHeading>
      <div ref={rail} className={peek ? styles.bleed : undefined}>
        <CarouselContent key={String(wide)} className="-ml-3 @2xl:-ml-4">
          {items.map((item) => (
            <CarouselItem
              key={item.id}
              className={cn(
                "pl-3 @2xl:pl-4",
                peek
                  ? wide
                    ? "basis-[82%] @md:basis-[46%] @3xl:basis-1/3 @6xl:basis-1/4"
                    : "basis-[45%] @md:basis-[31%] @2xl:basis-1/4 @4xl:basis-1/5 @6xl:basis-1/6"
                  : wide
                    ? "basis-[84%] @md:basis-1/2 @3xl:basis-1/3 @6xl:basis-1/4"
                    : "basis-[44%] @md:basis-1/3 @2xl:basis-1/4 @4xl:basis-1/5",
              )}
            >
              {item.content}
            </CarouselItem>
          ))}
        </CarouselContent>
      </div>
    </Carousel>
  );
}
