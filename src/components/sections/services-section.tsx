import {
  Activity,
  Baby,
  BriefcaseMedical,
  HandHeart,
  Scale,
  Shield,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { services } from "@/lib/site-data";

const iconMap = {
  shield: Shield,
  activity: Activity,
  baby: Baby,
  scale: Scale,
  "hand-heart": HandHeart,
  "briefcase-medical": BriefcaseMedical,
};

export function ServicesSection() {
  return (
    <section id="servicios" className="bg-surface py-8 sm:py-10">
      <Container>
        <div className="rounded-4xl border border-border/70 bg-background px-6 py-10 lg:px-10 lg:py-14">
          <SectionHeading
            eyebrow="Servicios"
            title="Catálogo de procedimientos anestésicos para diversas especialidades."
            description="Cada servicio prioriza seguridad, confort y colaboración con el equipo quirúrgico."
          />

          <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {services.map((service, index) => {
              const Icon = iconMap[service.icon as keyof typeof iconMap];
              return (
                <Reveal key={service.title} delay={index * 0.04}>
                  <Card className="h-full p-6 transition duration-200 hover:-translate-y-1 hover:border-foreground/30">
                    <Icon className="h-5 w-5 text-accent" />
                    <h3 className="mt-5 font-display text-2xl tracking-tight text-foreground">
                      {service.title}
                    </h3>
                    <p className="mt-3 text-sm leading-6 text-muted-foreground">
                      {service.description}
                    </p>
                  </Card>
                </Reveal>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
