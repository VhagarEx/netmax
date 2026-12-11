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
      opts={{
        align: "start",
        duration: reduced ? 0 : 22,
        containScroll: "trimSnaps",
      }}
      className="@container"
    >
      <SectionHeading actions={actions}>{heading}</SectionHeading>
      <div
        ref={rail}
        className={cn(styles.track, wide && styles.wide, peek && styles.bleed)}
      >
        <CarouselPrevious
          variant="glass"
          className={styles.arrow}
          aria-label={"Назад · " + heading}
        />
        <CarouselContent key={String(wide)} className={styles.slides}>
          {items.map((item) => (
            <CarouselItem key={item.id} className={styles.item}>
              {item.content}
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselNext
          variant="glass"
          className={styles.arrow}
          aria-label={"Вперёд · " + heading}
        />
      </div>
    </Carousel>
  );
}
