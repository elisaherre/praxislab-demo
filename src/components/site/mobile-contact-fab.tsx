"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { CalendarDays, MessageCircle, Plus, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { whatsappUrl } from "@/lib/site-data";

export function MobileContactFab() {
  const [open, setOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
      }
    }

    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, []);

  return (
    <div className="fixed bottom-4 right-4 z-50 lg:hidden">
      <div className="relative flex flex-col items-end gap-3">
        <AnimatePresence>
          {open ? (
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={
                prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }
              }
              exit={
                prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }
              }
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col items-end gap-2"
            >
              <Button
                href={whatsappUrl}
                variant="secondary"
                target="_blank"
                rel="noreferrer"
                className="shadow-sm"
                onClick={() => setOpen(false)}
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp
              </Button>
              <Button
                href="#contacto"
                className="shadow-sm"
                onClick={() => setOpen(false)}
              >
                <CalendarDays className="h-4 w-4" />
                Agendar cita
              </Button>
            </motion.div>
          ) : null}
        </AnimatePresence>

        <button
          type="button"
          onClick={() => setOpen((current) => !current)}
          aria-label={
            open ? "Cerrar acciones de contacto" : "Abrir acciones de contacto"
          }
          aria-expanded={open}
          className="inline-flex h-14 w-14 items-center justify-center rounded-full border border-border/70 bg-foreground text-background shadow-[0_10px_30px_rgba(0,0,0,0.10)] transition hover:scale-[1.02]"
        >
          {open ? <X className="h-5 w-5" /> : <Plus className="h-5 w-5" />}
        </button>
      </div>
    </div>
  );
}
