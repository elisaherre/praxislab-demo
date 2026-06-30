import {
  GraduationCap,
  MessagesSquare,
  MonitorUp,
  ShieldCheck,
  UsersRound,
  UserRound,
} from "lucide-react";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { differentiators } from "@/lib/site-data";

const iconMap = {
  "user-round": UserRound,
  "shield-check": ShieldCheck,
  "messages-square": MessagesSquare,
  "monitor-up": MonitorUp,
  "users-round": UsersRound,
  "graduation-cap": GraduationCap,
};

export function DifferentiatorsSection() {
  return (
    <section className="bg-surface py-8 sm:py-10">
      <Container>
        <div className="rounded-4xl border border-border/70 bg-background px-6 py-10 lg:px-10 lg:py-14">
          <SectionHeading
            eyebrow="Diferenciadores"
            title="¿Por qué elegir mi atención?"
            description="Estoy comprometida con mi profesión y vocación, priorizando la seguridad, el confort y la comunicación clara con mis pacientes."
          />

          <div className="mt-8 grid gap-4 md:auto-rows-fr md:grid-cols-2 xl:grid-cols-3">
            {differentiators.map((item, index) => {
              const Icon = iconMap[item.icon as keyof typeof iconMap];
              return (
                <Reveal
                  key={item.title}
                  delay={index * 0.04}
                  className="h-full"
                >
                  <div className="flex h-full flex-col rounded-3xl border border-border/70 bg-surface p-6">
                    <Icon className="h-5 w-5 text-accent" />
                    <h3 className="mt-5 font-display text-2xl tracking-tight text-foreground">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-sm leading-6 text-muted-foreground">
                      {item.description}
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
