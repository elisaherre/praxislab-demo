import Image from "next/image";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { doctor } from "@/lib/site-data";

export function AboutSection() {
  return (
    <section id="sobre-mi" className="bg-background py-8 sm:py-10">
      <Container>
        <div className="grid gap-10 rounded-4xl border border-border/70 bg-surface px-6 py-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center lg:px-10 lg:py-14">
          <Reveal>
            <div className="relative aspect-4/5 overflow-hidden rounded-3xl border border-border/70 bg-background">
              <Image
                src="/images/demo-portrait.jpg"
                alt={doctor.imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <SectionHeading
              eyebrow="Sobre mí"
              title="Precisión médica y procedimientos seguros."
              description={doctor.bio}
            />
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
