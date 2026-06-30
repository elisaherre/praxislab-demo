import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { academic } from "@/lib/site-data";

export function EducationSection() {
  return (
    <section className="bg-background py-8 sm:py-10">
      <Container>
        <div className="rounded-4xl border border-border/70 bg-foreground px-6 py-10 text-background lg:px-10 lg:py-14">
          <SectionHeading
            eyebrow="Docencia y actualización"
            title="Formación continua como parte del estándar de atención."
            description="Cursos, diplomados y entrenamiento que refuerzan una práctica vigente, segura y bien documentada."
            dark
          />

          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {academic.map((item, index) => (
              <Reveal key={item.title} delay={index * 0.04}>
                <div className="rounded-3xl border border-background/15 bg-background/5 p-6">
                  <p className="text-xs uppercase tracking-[0.24em] text-background/70">
                    {item.year}
                  </p>
                  <h3 className="mt-4 font-display text-2xl tracking-tight text-background">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-background/72">
                    {item.provider}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
