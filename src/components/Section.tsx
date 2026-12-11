import type { ReactNode } from "react";
import { SectionTitle } from "./Reveal";

export function Section({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="relative scroll-mt-16 py-20 sm:py-28"
    >
      <div aria-hidden="true" className="hairline absolute inset-x-0 top-0" />
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionTitle id={`${id}-title`}>{title}</SectionTitle>
        <div className="mt-10 sm:mt-14">{children}</div>
      </div>
    </section>
  );
}

/** Marks content the owner still has to supply. */
export function Placeholder({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`rounded-2xl border border-dashed border-muted/60 p-5 text-sm leading-relaxed text-muted ${className}`}
    >
      {children}
    </div>
  );
}
