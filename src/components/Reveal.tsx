"use client";

import type { ReactNode } from "react";
import { m, type Variants } from "motion/react";

const ease = [0.22, 1, 0.36, 1] as const;
const viewport = { once: true, margin: "0px 0px -10% 0px" } as const;

type Tag = "div" | "li" | "article" | "p";
const tags = { div: m.div, li: m.li, article: m.article, p: m.p } as const;

/** Fades and lifts content in once as it scrolls into view. */
export function Reveal({
  children,
  as = "div",
  delay = 0,
  y = 28,
  className,
}: {
  children: ReactNode;
  as?: Tag;
  delay?: number;
  y?: number;
  className?: string;
}) {
  const Comp = tags[as] as typeof m.div;
  return (
    <Comp
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={viewport}
      transition={{ duration: 0.75, delay, ease }}
    >
      {children}
    </Comp>
  );
}

const group: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07 } },
};
const item: Variants = {
  hidden: { opacity: 0, y: 20, scale: 0.94 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { type: "spring", stiffness: 260, damping: 22 },
  },
};

export function StaggerGroup({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <m.ul
      className={className}
      variants={group}
      initial="hidden"
      whileInView="show"
      viewport={viewport}
    >
      {children}
    </m.ul>
  );
}

export function StaggerItem({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <m.li className={className} variants={item}>
      {children}
    </m.li>
  );
}

/** Section heading with a gradient bar that draws itself in. */
export function SectionTitle({ id, children }: { id: string; children: ReactNode }) {
  return (
    <m.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={viewport}
      transition={{ duration: 0.7, ease }}
    >
      <h2
        id={id}
        className="font-display text-4xl font-semibold tracking-tight sm:text-6xl"
      >
        {children}
      </h2>
      <m.span
        aria-hidden="true"
        className="mt-4 block h-1 w-24 rounded-full bg-gradient-to-r from-cyan via-violet to-pink"
        style={{ originX: 0 }}
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={viewport}
        transition={{ duration: 0.9, delay: 0.2, ease }}
      />
    </m.div>
  );
}
