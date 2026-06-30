import { Container } from "@/components/ui/container";
import { doctor } from "@/lib/site-data";

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-foreground py-14 text-background sm:py-16 lg:py-20">

      <Container>
        <div className="relative z-10 grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
          <div>
            <p className="mt-4 font-display text-4xl leading-[0.95] tracking-tight text-background sm:text-5xl lg:text-6xl">
              {doctor.name}
            </p>
            <p className="mt-4 max-w-xl text-sm leading-7 text-background/72 sm:text-base">
              Atención anestésica con enfoque humano, comunicación clara y
              estándares de seguridad en cada etapa del proceso quirúrgico.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:justify-end">
            <a
              href="https://instagram.com"
              className="inline-flex items-center justify-center rounded-full bg-background/10 px-4 py-2 text-sm font-medium text-background transition hover:bg-background/20"
            >
              Instagram
            </a>
            <a
              href="https://facebook.com"
              className="inline-flex items-center justify-center rounded-full bg-background/10 px-4 py-2 text-sm font-medium text-background transition hover:bg-background/20"
            >
              Facebook
            </a>
            <a
              href="https://linkedin.com"
              className="inline-flex items-center justify-center rounded-full bg-background/10 px-4 py-2 text-sm font-medium text-background transition hover:bg-background/20"
            >
              LinkedIn
            </a>
            <a
              href="#"
              className="inline-flex items-center justify-center rounded-full bg-background/10 px-4 py-2 text-sm font-medium text-background transition hover:bg-background/20"
            >
              Aviso de privacidad
            </a>
          </div>
        </div>

        <div className="relative z-10 mt-10 flex flex-col gap-4 sm:mt-12 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-background/65">
            © 2026 {doctor.name}. Todos los derechos reservados.
          </p>
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-accent" />
            <p className="text-xs uppercase tracking-[0.18em] text-background/65">
              Mérida, Yucatán
            </p>
          </div>
        </div>
      </Container>
    </footer>
  );
}
