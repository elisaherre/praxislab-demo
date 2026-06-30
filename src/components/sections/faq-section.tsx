"use client";

import { ChevronDown } from "lucide-react";
import { useState } from "react";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { faq } from "@/lib/site-data";
import { cn } from "@/lib/utils";

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="bg-surface py-8 sm:py-10">
      <Container>
        <div className="rounded-4xl border border-border/70 bg-background px-6 py-10 lg:px-10 lg:py-14">
          <SectionHeading
            eyebrow="Preguntas frecuentes"
            title="Respuestas claras a las dudas más comunes sobre anestesia."
            description="Información breve y útil para disminuir incertidumbre antes de una valoración preanestésica."
          />

          <div className="mt-8 space-y-3">
            {faq.map((item, index) => {
              const open = openIndex === index;
              return (
                <Reveal key={item.question} delay={index * 0.03}>
                  <div className="rounded-3xl border border-border/70 bg-surface">
                    <button
                      type="button"
                      className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left"
                      aria-expanded={open}
                      aria-controls={`faq-panel-${index}`}
                      onClick={() => setOpenIndex(open ? -1 : index)}
                    >
                      <span className="text-base font-semibold text-foreground">
                        {item.question}
                      </span>
                      <ChevronDown
                        className={cn(
                          "h-4 w-4 text-muted-foreground transition duration-200",
                          open && "rotate-180",
                        )}
                      />
                    </button>
                    <div
                      id={`faq-panel-${index}`}
                      role="region"
                      aria-hidden={!open}
                      className={cn(
                        "grid overflow-hidden px-5 transition-all duration-300",
                        open ? "grid-rows-[1fr] pb-5" : "grid-rows-[0fr] pb-0",
                      )}
                    >
                      <div className="min-h-0 text-sm leading-7 text-muted-foreground">
                        {item.answer}
                      </div>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
