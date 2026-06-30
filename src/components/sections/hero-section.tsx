import { CalendarDays, MessageCircle } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { QuickStatsCarousel } from "@/components/sections/quick-stats-carousel";
import { doctor, quickStats, whatsappUrl } from "@/lib/site-data";

export function HeroSection() {
  return (
    <section id="inicio" className="border-b border-border/60 bg-surface">
      <Container>
        <div className="py-14 sm:py-16 lg:py-20">
          <Reveal className="mx-auto max-w-5xl">
            <div className="flex flex-col gap-12 text-center sm:gap-14 lg:gap-16">
              <div className="space-y-6 sm:space-y-7">
                <div className="flex justify-center">
                  <Badge>Anestesióloga Certificada</Badge>
                </div>
                <h1 className="mx-auto max-w-4xl font-display text-5xl leading-[0.95] tracking-tight text-foreground sm:text-6xl lg:text-7xl">
                  {doctor.name}
                </h1>
                <p className="mx-auto max-w-3xl text-base leading-8 text-foreground/76 sm:text-lg">
                  {doctor.tagline}
                </p>
              </div>

              <QuickStatsCarousel items={quickStats} />
              <p className="mx-auto max-w-2xl rounded-full border border-accent/50 bg-accent/20 px-5 py-2 text-sm font-semibold tracking-wide text-accent-foreground sm:text-base">
                  Agenda tu cita ahora y obtén un 30% de descuento en tu primer
                  consulta.
              </p>

              <div className="flex flex-col justify-center gap-3 sm:flex-row">
                <Button href="#contacto">
                  <CalendarDays className="h-4 w-4" />
                  Agendar cita
                </Button>
                <Button
                  href={whatsappUrl}
                  variant="secondary"
                  target="_blank"
                  rel="noreferrer"
                >
                  <MessageCircle className="h-4 w-4" />
                  Contactar por WhatsApp
                </Button>
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
