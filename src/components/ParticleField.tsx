"use client";

import { useEffect, useRef } from "react";

type P = { x: number; y: number; vx: number; vy: number; r: number; c: number };

/**
 * Connected-particle background for the hero. Pointer-reactive, pauses when
 * off screen or the tab is hidden, draws a single still frame for reduced motion.
 */
export function ParticleField() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const host = canvas?.parentElement;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !host || !ctx) return;

    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const pointer = { x: -9999, y: -9999 };
    let w = 0;
    let h = 0;
    let link = 130;
    let ps: P[] = [];
    let colors: string[] = [];
    let raf = 0;
    let inView = true;
    let startTimer = 0;

    const readColors = () => {
      const s = getComputedStyle(document.documentElement);
      colors = ["--a2", "--a1", "--a3"].map((v) => s.getPropertyValue(v).trim());
    };

    const resize = () => {
      const r = host.getBoundingClientRect();
      w = r.width;
      h = r.height;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      link = w < 640 ? 100 : 135;
      const n = Math.round(Math.min(w < 640 ? 30 : 80, Math.max(22, (w * h) / 17000)));
      ps = Array.from({ length: n }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        r: Math.random() * 1.6 + 0.8,
        c: Math.floor(Math.random() * 3),
      }));
    };

    const draw = (step: boolean) => {
      ctx.clearRect(0, 0, w, h);
      for (const p of ps) {
        if (step) {
          const dx = p.x - pointer.x;
          const dy = p.y - pointer.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < 120 * 120 && d2 > 1) {
            const d = Math.sqrt(d2);
            p.vx += (dx / d) * 0.04;
            p.vy += (dy / d) * 0.04;
          }
          p.vx *= 0.985;
          p.vy *= 0.985;
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < 0 || p.x > w) p.vx *= -1;
          if (p.y < 0 || p.y > h) p.vy *= -1;
        }
        ctx.globalAlpha = 0.85;
        ctx.fillStyle = colors[p.c];
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.lineWidth = 1;
      for (let i = 0; i < ps.length; i++) {
        for (let j = i + 1; j < ps.length; j++) {
          const dx = ps[i].x - ps[j].x;
          const dy = ps[i].y - ps[j].y;
          const d2 = dx * dx + dy * dy;
          if (d2 < link * link) {
            ctx.globalAlpha = (1 - Math.sqrt(d2) / link) * 0.35;
            ctx.strokeStyle = colors[1];
            ctx.beginPath();
            ctx.moveTo(ps[i].x, ps[i].y);
            ctx.lineTo(ps[j].x, ps[j].y);
            ctx.stroke();
          }
        }
        const mx = ps[i].x - pointer.x;
        const my = ps[i].y - pointer.y;
        const md = Math.sqrt(mx * mx + my * my);
        if (md < 150) {
          ctx.globalAlpha = (1 - md / 150) * 0.6;
          ctx.strokeStyle = colors[0];
          ctx.beginPath();
          ctx.moveTo(ps[i].x, ps[i].y);
          ctx.lineTo(pointer.x, pointer.y);
          ctx.stroke();
        }
      }
    };

    const loop = () => {
      if (inView && !document.hidden) draw(true);
      raf = requestAnimationFrame(loop);
    };

    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      pointer.x = e.clientX - r.left;
      pointer.y = e.clientY - r.top;
    };
    const onLeave = () => {
      pointer.x = pointer.y = -9999;
    };

    readColors();
    resize();
    draw(false);

    const ro = new ResizeObserver(() => {
      resize();
      draw(false);
    });
    ro.observe(host);
    const themeObs = new MutationObserver(() => {
      readColors();
      if (reduce) draw(false);
    });
    themeObs.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    let io: IntersectionObserver | undefined;
    if (!reduce) {
      io = new IntersectionObserver(([e]) => {
        inView = e.isIntersecting;
      });
      io.observe(host);
      window.addEventListener("pointermove", onMove, { passive: true });
      document.addEventListener("pointerleave", onLeave);
      // Start moving only after first paint and idle time, so it never competes with load.
      startTimer = window.setTimeout(() => {
        const go = () => (raf = requestAnimationFrame(loop));
        if ("requestIdleCallback" in window) requestIdleCallback(go, { timeout: 1500 });
        else go();
      }, 1500);
    }

    return () => {
      clearTimeout(startTimer);
      cancelAnimationFrame(raf);
      ro.disconnect();
      io?.disconnect();
      themeObs.disconnect();
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className="absolute inset-0 size-full"
    />
  );
}
