"use client";

import { useEffect } from "react";

/** Feeds the cursor position into glass surfaces so their highlight follows it (mouse only). */
export function GlassFx() {
  useEffect(() => {
    if (
      matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !matchMedia("(pointer: fine)").matches
    )
      return;
    let raf = 0;
    let ev: PointerEvent | null = null;
    const run = () => {
      raf = 0;
      const el = (ev?.target as Element | null)?.closest<HTMLElement>(".tile, .panel");
      if (!el || !ev) return;
      const r = el.getBoundingClientRect();
      el.style.setProperty("--mx", `${ev.clientX - r.left}px`);
      el.style.setProperty("--my", `${ev.clientY - r.top}px`);
    };
    const on = (e: PointerEvent) => {
      ev = e;
      if (!raf) raf = requestAnimationFrame(run);
    };
    window.addEventListener("pointermove", on, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", on);
    };
  }, []);
  return null;
}
