"use client";
import type { ReactNode } from "react";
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

const arrow =
  "static size-11 translate-y-0 rounded-control border-border bg-surface [&_svg]:size-5";
export function ContentRail({
  heading,
  actions,
  items,
  wide = false,
}: {
  heading: string;
  actions?: ReactNode;
  items: { id: number; content: ReactNode }[];
  wide?: boolean;
}) {
  const reduced = useReducedMotion();
  return (
    <Carousel
      aria-label={heading}
      opts={{ align: "start", duration: reduced ? 0 : 24 }}
      className="@container"
    >
      <SectionHeading
        actions={
          <div className="flex items-center gap-2">
            {actions}
            <div className="hidden gap-2 @2xl:flex">
              <CarouselPrevious className={arrow} />
              <CarouselNext className={arrow} />
            </div>
          </div>
        }
      >
        {heading}
      </SectionHeading>
      <CarouselContent key={String(wide)} className="-ml-3 @2xl:-ml-4">
        {items.map((item) => (
          <CarouselItem
            key={item.id}
            className={cn(
              "pl-3 @2xl:pl-4",
              wide
                ? "basis-[84%] @md:basis-1/2 @3xl:basis-1/3 @6xl:basis-1/4"
                : "basis-[44%] @md:basis-1/3 @2xl:basis-1/4 @4xl:basis-1/5",
            )}
          >
            {item.content}
          </CarouselItem>
        ))}
      </CarouselContent>
    </Carousel>
  );
}
