import type { ComponentPropsWithoutRef } from "react";

type ActionLinkVariant = "primary" | "secondary";

type ActionLinkProps = Omit<ComponentPropsWithoutRef<"a">, "href"> & {
  href: string;
  variant?: ActionLinkVariant;
};

const variantClasses: Record<ActionLinkVariant, string> = {
  primary:
    "border-transparent bg-accent text-background hover:bg-accent/90 active:bg-accent/80",
  secondary:
    "border-border bg-surface text-foreground hover:border-accent/70 hover:bg-surface/80 active:border-accent active:bg-background",
};

export function ActionLink({
  children,
  className = "",
  href,
  variant = "primary",
  ...props
}: ActionLinkProps) {
  return (
    <a
      className={`inline-flex min-h-11 items-center justify-center rounded-control border px-5 py-3 text-supporting font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background motion-reduce:transition-none ${variantClasses[variant]} ${className}`}
      href={href}
      {...props}
    >
      {children}
    </a>
  );
}