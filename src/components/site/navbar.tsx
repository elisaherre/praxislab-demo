"use client";

import { Menu, X } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { doctor, navigation, whatsappUrl } from "@/lib/site-data";

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-background/90 backdrop-blur-md">
      <Container>
        <div className="flex h-20 items-center justify-between gap-4">
          <a
            href="#inicio"
            className="font-display text-lg tracking-tight text-foreground"
          >
            {doctor.name}
          </a>

          <nav
            className="hidden items-center gap-6 lg:flex"
            aria-label="Navegación principal"
          >
            {navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm font-medium text-muted-foreground transition hover:text-foreground"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <Button
              href={whatsappUrl}
              variant="ghost"
              target="_blank"
              rel="noreferrer"
            >
              WhatsApp
            </Button>
            <Button href="#contacto">Agendar cita</Button>
          </div>

          <div className="flex items-center gap-3 lg:hidden">
            <button
              type="button"
              className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-border/70 bg-background text-foreground lg:hidden"
              aria-label={open ? "Cerrar menú" : "Abrir menú"}
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((current) => !current)}
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        <div
          id="mobile-menu"
          className={`grid overflow-hidden border-t border-border/60 transition-all duration-300 lg:hidden ${open ? "grid-rows-[1fr] pb-4" : "grid-rows-[0fr]"}`}
          aria-hidden={!open}
        >
          <div className="min-h-0 pt-4">
            <nav className="grid gap-3" aria-label="Navegación móvil">
              {navigation.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="rounded-2xl border border-border/70 bg-surface px-4 py-3 text-sm font-medium text-foreground"
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>
        </div>
      </Container>
    </header>
  );
}
