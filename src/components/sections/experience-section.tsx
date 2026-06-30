import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { experience } from "@/lib/site-data";

export function ExperienceSection() {
  return (
    <section id="experiencia" className="bg-background py-8 sm:py-10">
      <Container>
        <div className="rounded-4xl border border-border/70 bg-surface px-6 py-10 lg:px-10 lg:py-14">
          <SectionHeading
            eyebrow="Experiencia profesional"
            title="Trayectoria."
            description="Línea de tiempo breve de mi experiencia profesional."
          />

          <div className="mt-10 space-y-4">
            {experience.map((item, index) => (
              <Reveal key={item.institution} delay={index * 0.05}>
                <div className="grid gap-4 rounded-3xl border border-border/70 bg-background p-5 md:grid-cols-[180px_1fr] md:items-start">
                  <p className="font-display text-xl text-foreground">
                    {item.year}
                  </p>
                  <div>
                    <h3 className="text-lg font-semibold text-foreground">
                      {item.institution}
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-muted-foreground">
                      {item.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
