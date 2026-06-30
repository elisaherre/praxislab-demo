import { GraduationCap, IdCard, ShieldCheck, University } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { credentials } from "@/lib/site-data";

const icons = [IdCard, IdCard, ShieldCheck, University, GraduationCap];

export function CredentialsSection() {
  return (
    <section className="bg-background py-8 sm:py-10">
      <Container>
        <div className="rounded-4xl border border-border/70 bg-foreground px-6 py-10 text-background lg:px-10 lg:py-14">
          <SectionHeading
            eyebrow="Formación"
            title="Certificaciones."
            description="Título y certificaciones que respaldan mi práctica profesional."
            dark
          />

          <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-5">
            {credentials.map((item, index) => {
              const Icon = icons[index];
              return (
                <Reveal key={item} delay={index * 0.04}>
                  <div className="h-full rounded-3xl border border-background/15 bg-background/5 p-5">
                    <Icon className="h-5 w-5 text-accent" />
                    <p className="mt-4 text-sm font-medium leading-6 text-background">
                      {item}
                    </p>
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
