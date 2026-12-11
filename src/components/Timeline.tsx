"use client";

import { useRef } from "react";
import { m, useScroll, useSpring } from "motion/react";

type Item = {
  role: string;
  org: string | null;
  points: string[];
  period: string;
  current: boolean;
};

const ease = [0.22, 1, 0.36, 1] as const;

/** Experience timeline: the line fills as you scroll, nodes pop, cards slide in. */
export function Timeline({ items }: { items: Item[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 70%", "end 60%"],
  });
  const scaleY = useSpring(scrollYProgress, { stiffness: 110, damping: 24 });

  return (
    <div ref={ref} className="relative">
      <div
        aria-hidden="true"
        className="absolute bottom-2 left-[11px] top-2 w-0.5 bg-line md:left-1/2 md:-translate-x-1/2"
      />
      <m.div
        aria-hidden="true"
        style={{ scaleY, originY: 0 }}
        className="absolute bottom-2 left-[11px] top-2 w-0.5 bg-gradient-to-b from-cyan via-violet to-pink md:left-1/2 md:-translate-x-1/2"
      />
      <ol className="space-y-10 md:space-y-14">
        {items.map((e, i) => {
          const left = i % 2 === 0;
          return (
            <li
              key={e.role}
              className={`relative pl-12 md:w-1/2 md:pl-0 ${
                left ? "md:pr-14" : "md:ml-auto md:pl-14"
              }`}
            >
              <m.span
                aria-hidden="true"
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true, margin: "0px 0px -20% 0px" }}
                transition={{ type: "spring", stiffness: 300, damping: 16 }}
                className={`absolute top-7 left-0 grid size-6 place-items-center rounded-full border-2 border-violet bg-paper ${
                  left ? "md:left-auto md:-right-3" : "md:-left-3"
                }`}
              >
                <span
                  className={`size-2 rounded-full bg-gradient-to-br from-cyan to-pink ${
                    e.current ? "pulse-dot" : ""
                  }`}
                />
              </m.span>
              <m.div
                initial={{ opacity: 0, x: left ? -48 : 48, y: 12 }}
                whileInView={{ opacity: 1, x: 0, y: 0 }}
                viewport={{ once: true, margin: "0px 0px -12% 0px" }}
                transition={{ duration: 0.8, ease }}
                className="tilt p-6 sm:p-7"
              >
                <div className="relative z-10">
                  <p className="flex flex-wrap items-center gap-3 font-mono text-sm text-muted">
                    {e.period}
                    {e.current && (
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#6d3df0] to-[#c026d3] px-2.5 py-0.5 text-xs font-semibold text-white">
                        <span className="pulse-dot size-1.5 rounded-full bg-white" />
                        Current
                      </span>
                    )}
                  </p>
                  <h3 className="mt-3 font-display text-2xl font-semibold leading-snug">
                    {e.role}
                  </h3>
                  {e.org && <p className="mt-1 text-muted">{e.org}</p>}
                  <ul className="mt-4 space-y-2 leading-relaxed">
                    {e.points.map((p) => (
                      <li key={p} className="flex gap-3">
                        <span
                          aria-hidden="true"
                          className="mt-2.5 size-1.5 shrink-0 rounded-full bg-gradient-to-br from-cyan to-pink"
                        />
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
              </m.div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
