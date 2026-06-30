import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type ButtonProps = {
  href?: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  className?: string;
  target?: string;
  rel?: string;
  type?: "button" | "submit" | "reset";
  onClick?: () => void;
};

const variants = {
  primary: "bg-accent text-accent-foreground hover:bg-accent/90 border-accent",
  secondary:
    "bg-foreground text-background hover:bg-foreground/90 border-foreground",
  ghost:
    "bg-transparent text-foreground border-border hover:border-foreground/40",
};

export function Button({
  href,
  children,
  variant = "primary",
  className,
  target,
  rel,
  type = "button",
  onClick,
}: ButtonProps) {
  const baseClassName = cn(
    "inline-flex items-center justify-center gap-2 rounded-full border px-5 py-3 text-sm font-semibold tracking-tight transition duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background",
    variants[variant],
    className,
  );

  if (href) {
    return (
      <Link
        className={baseClassName}
        href={href}
        target={target}
        rel={rel}
        onClick={onClick}
      >
        {children}
      </Link>
    );
  }

  return (
    <button className={baseClassName} type={type} onClick={onClick}>
      {children}
    </button>
  );
}
