"use client";

import { m, useScroll, useSpring } from "motion/react";

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 28 });
  return (
    <m.div
      aria-hidden="true"
      style={{ scaleX, originX: 0 }}
      className="fixed inset-x-0 top-0 z-50 h-[3px] bg-gradient-to-r from-cyan via-violet to-pink"
    />
  );
}
