import { Badge } from "@/components/ui/badge";

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description: string;
  align?: "left" | "center";
  dark?: boolean;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  dark = false,
}: SectionHeadingProps) {
  const alignClassName =
    align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl";

  return (
    <div className={alignClassName}>
      <Badge
        className={dark ? "border-background/25 text-background/75" : undefined}
      >
        {eyebrow}
      </Badge>
      <h2 className="mt-5 font-display text-3xl leading-tight tracking-tight text-current sm:text-4xl lg:text-5xl">
        {title}
      </h2>
      <p className="mt-4 whitespace-pre-line text-base leading-7 text-current/72 sm:text-lg">
        {description}
      </p>
    </div>
  );
}
