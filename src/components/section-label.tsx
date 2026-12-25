import type { PropsWithChildren } from "react";

export function SectionLabel({ children }: PropsWithChildren) {
  return (
    <p className="flex items-center gap-3 font-mono text-label text-accent">
      <span aria-hidden="true" className="h-px w-8 shrink-0 bg-accent" />
      {children}
    </p>
  );
}