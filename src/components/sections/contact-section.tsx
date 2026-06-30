"use client";

import type { FormEvent } from "react";
import { useMemo, useState } from "react";
import {
  ArrowRight,
  Mail,
  MapPin,
  MessageSquareText,
  Phone,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { contactDetails, whatsappUrl } from "@/lib/site-data";

type FormState = {
  name: string;
  phone: string;
  email: string;
  message: string;
};

type FormErrors = Partial<Record<keyof FormState, string>>;

const initialState: FormState = {
  name: "",
  phone: "",
  email: "",
  message: "",
};

export function ContactSection() {
  const [form, setForm] = useState<FormState>(initialState);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const hasErrors = useMemo(() => Object.keys(errors).length > 0, [errors]);

  function validate(nextForm: FormState) {
    const nextErrors: FormErrors = {};

    if (!nextForm.name.trim()) nextErrors.name = "Ingresa tu nombre.";
    if (!nextForm.phone.trim())
      nextErrors.phone = "Ingresa un teléfono de contacto.";
    if (!nextForm.email.trim() || !nextForm.email.includes("@"))
      nextErrors.email = "Ingresa un correo válido.";
    if (nextForm.message.trim().length < 10)
      nextErrors.message = "Describe brevemente tu consulta.";

    return nextErrors;
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validate(form);
    setErrors(nextErrors);
    setSubmitted(Object.keys(nextErrors).length === 0);
  }

  return (
    <section id="contacto" className="bg-background py-8 sm:py-10">
      <Container>
        <div className="rounded-4xl border border-border/70 bg-surface px-4 py-10 sm:px-6 lg:px-10 lg:py-14">
          <SectionHeading
            eyebrow="Contacto"
            title="Contáctame para consultas, dudas o solicitudes de servicio."
            description="Ingresa tus datos y un mensaje breve."
          />

          <div className="mt-8 grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
            <Reveal>
              <form
                className="rounded-3xl border border-border/70 bg-background p-4 sm:p-6"
                onSubmit={handleSubmit}
                noValidate
              >
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field
                    label="Nombre"
                    value={form.name}
                    onChange={(value) =>
                      setForm((current) => ({ ...current, name: value }))
                    }
                    error={errors.name}
                    placeholder="Tu nombre completo"
                  />
                  <Field
                    label="Teléfono"
                    value={form.phone}
                    onChange={(value) =>
                      setForm((current) => ({ ...current, phone: value }))
                    }
                    error={errors.phone}
                    placeholder="55 0000 0000"
                  />
                  <Field
                    label="Correo"
                    value={form.email}
                    onChange={(value) =>
                      setForm((current) => ({ ...current, email: value }))
                    }
                    error={errors.email}
                    placeholder="correo@ejemplo.com"
                  />
                  <div className="sm:col-span-2">
                    <Field
                      label="Mensaje"
                      value={form.message}
                      onChange={(value) =>
                        setForm((current) => ({ ...current, message: value }))
                      }
                      error={errors.message}
                      placeholder="Cuéntanos sobre el procedimiento o consulta"
                      textarea
                    />
                  </div>
                </div>

                <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
                  <Button type="submit">
                    Enviar solicitud
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                  <Button
                    href={whatsappUrl}
                    variant="ghost"
                    target="_blank"
                    rel="noreferrer"
                  >
                    <MessageSquareText className="h-4 w-4" />
                    WhatsApp directo
                  </Button>
                </div>

                <p className="mt-4 text-sm text-muted-foreground">
                  {submitted && !hasErrors
                    ? "Mensaje enviado. Nos pondremos en contacto contigo pronto."
                    : "Nos comunicaremos contigo a la brevedad."}
                </p>
              </form>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="space-y-5 rounded-3xl border border-border/70 bg-background p-4 sm:p-6">
                <div className="grid gap-4">
                  {contactDetails.map((item) => {
                    const Icon =
                      item.label === "Consultorio"
                        ? MapPin
                        : item.label === "Teléfono"
                          ? Phone
                          : Mail;
                    return (
                      <a
                        key={item.label}
                        href={item.href}
                        className="flex min-w-0 items-start gap-4 rounded-2xl border border-border/70 bg-surface p-4 transition hover:border-foreground/30"
                      >
                        <span className="mt-0.5 shrink-0 rounded-full border border-border/70 bg-background p-2 text-foreground">
                          <Icon className="h-4 w-4" />
                        </span>
                        <span className="min-w-0">
                          <span className="block text-xs uppercase tracking-[0.22em] text-muted-foreground">
                            {item.label}
                          </span>
                          <span className="mt-1 block wrap-break-word text-sm font-medium text-foreground">
                            {item.value}
                          </span>
                        </span>
                      </a>
                    );
                  })}
                </div>

                <div className="overflow-hidden rounded-3xl border border-border/70 bg-background">
                  <div className="relative aspect-4/3">
                    <iframe
                      title="Mapa de ubicación en Mérida, Yucatán"
                      src="https://maps.google.com/maps?q=Merida%2C%20Yucatan%2C%20Mexico&t=&z=12&ie=UTF8&iwloc=&output=embed"
                      className="h-full w-full border-0"
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      aria-label="Ubicación de consultorio en Mérida, Yucatán"
                    />
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}

function Field({
  label,
  value,
  onChange,
  error,
  placeholder,
  textarea = false,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  placeholder: string;
  textarea?: boolean;
}) {
  const id = label.toLowerCase();

  return (
    <label className="block">
      <span className="mb-2 block text-sm font-medium text-foreground">
        {label}
      </span>
      {textarea ? (
        <textarea
          id={id}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder={placeholder}
          rows={5}
          className="w-full rounded-2xl border border-border/70 bg-background px-4 py-3 text-sm text-foreground outline-none transition placeholder:text-muted-foreground focus:border-foreground/35"
        />
      ) : (
        <input
          id={id}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder={placeholder}
          className="w-full rounded-2xl border border-border/70 bg-background px-4 py-3 text-sm text-foreground outline-none transition placeholder:text-muted-foreground focus:border-foreground/35"
        />
      )}
      {error ? (
        <span className="mt-2 block text-xs text-red-700">{error}</span>
      ) : null}
    </label>
  );
}
