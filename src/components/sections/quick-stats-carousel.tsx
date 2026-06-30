"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import type { QuickStat } from "@/types/site";
import { cn } from "@/lib/utils";

type QuickStatsCarouselProps = {
  items: QuickStat[];
};

export function QuickStatsCarousel({ items }: QuickStatsCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion || items.length <= 1) {
      return;
    }

    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % items.length);
    }, 4200);

    return () => window.clearInterval(timer);
  }, [items.length, prefersReducedMotion]);

  const current = items[activeIndex];

  return (
    <div className="mx-auto flex max-w-2xl flex-col items-center text-center">
      <div className="flex min-h-[7rem] items-center overflow-hidden">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={current.label}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            animate={
              prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }
            }
            exit={
              prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -12 }
            }
            transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
            className="flex w-full flex-col items-center justify-center"
          >
            <p className="text-xs uppercase tracking-[0.24em] text-muted-foreground">
              {current.label}
            </p>
            <p className="mt-3 font-display text-2xl leading-tight text-foreground sm:text-3xl">
              {current.value}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="mt-5 flex items-center gap-2">
        {items.map((item, index) => (
          <button
            key={item.label}
            type="button"
            aria-label={`Ir a ${item.label}`}
            aria-pressed={index === activeIndex}
            onClick={() => setActiveIndex(index)}
            className={cn(
              "h-1.5 rounded-full transition-all duration-300",
              index === activeIndex
                ? "w-8 bg-accent"
                : "w-3 bg-border/70 hover:bg-border",
            )}
          />
        ))}
      </div>
    </div>
  );
}
