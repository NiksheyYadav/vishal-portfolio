"use client";

import { m } from "motion/react";

/** Decorative, abstract illustration per featured project. Carries no data. */
export function ProjectArt({ kind }: { kind: "bars" | "scan" }) {
  if (kind === "bars") {
    const heights = [38, 62, 48, 80, 58, 92, 70];
    return (
      <svg viewBox="0 0 140 100" className="h-28 w-full" aria-hidden="true">
        <defs>
          <linearGradient id="bar-g" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="var(--a2)" />
            <stop offset="1" stopColor="var(--a1)" />
          </linearGradient>
        </defs>
        {[20, 40, 60, 80].map((y) => (
          <line key={y} x1="6" x2="134" y1={y} y2={y} stroke="var(--line)" />
        ))}
        {heights.map((h, i) => (
          <m.rect
            key={i}
            x={12 + i * 18}
            width="11"
            rx="3"
            fill="url(#bar-g)"
            initial={{ height: 0, y: 92 }}
            whileInView={{ height: h, y: 92 - h }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, delay: 0.1 + i * 0.08, ease: [0.22, 1, 0.36, 1] }}
          />
        ))}
        <m.polyline
          points="17,60 35,42 53,50 71,22 89,38 107,12 125,28"
          fill="none"
          stroke="var(--a3)"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.4, delay: 0.5 }}
        />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 140 100" className="h-28 w-full" aria-hidden="true">
      <g transform="translate(70 50)" fill="none" stroke="var(--a2)">
        {[18, 30, 42].map((r, i) => (
          <circle
            key={r}
            r={r}
            strokeOpacity={0.9 - i * 0.2}
            strokeDasharray={i === 1 ? "3 5" : undefined}
          />
        ))}
        <circle
          r="42"
          stroke="var(--a3)"
          style={{
            transformOrigin: "center",
            animation: "ring 2.6s ease-out infinite",
          }}
        />
        <path d="M-6 0h12M0 -6v12" stroke="var(--a1)" strokeWidth="2" strokeLinecap="round" />
      </g>
      <rect x="22" y="-4" width="96" height="3" rx="1.5" fill="var(--a2)" opacity="0.8">
        <animateTransform
          attributeName="transform"
          type="translate"
          values="0 8;0 96;0 8"
          dur="4.5s"
          repeatCount="indefinite"
        />
      </rect>
    </svg>
  );
}
