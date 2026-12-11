import { pipeline, setProgress } from "./pipeline";

/**
 * Scroll choreography, loaded after first paint and started in small steps so no single
 * task blocks the main thread:
 * - stage progress that morphs the WebGL cloud (ScrollTrigger)
 * - Lenis smooth scroll (off for reduced motion)
 * - text decode and staggered reveals (IntersectionObserver, cheap)
 * - parallax, drifting numerals and a velocity marquee
 * Returns a cleanup function immediately; setup continues asynchronously.
 */
const tick = () => new Promise<void>((r) => setTimeout(r, 24));

export function initChoreo(): () => void {
  let dead = false;
  const kills: (() => void)[] = [];
  const cleanup = () => {
    dead = true;
    kills.forEach((k) => k());
  };

  (async () => {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const root = document.documentElement;

    const { default: gsap } = await import("gsap");
    await tick();
    const { ScrollTrigger } = await import("gsap/ScrollTrigger");
    if (dead) return;
    gsap.registerPlugin(ScrollTrigger);

    // 1. Stage progress: each stage after the first morphs in as it slides into view.
    const stages = Array.from(document.querySelectorAll<HTMLElement>("[data-stage]"));
    const part = [0, 0, 0, 0];
    const recompute = () => setProgress(part[1] + part[2] + part[3]);
    stages.forEach((el, i) => {
      if (i === 0) return;
      const st = ScrollTrigger.create({
        trigger: el,
        start: "top 80%",
        end: "top 20%",
        onUpdate: (self) => {
          part[i] = self.progress;
          recompute();
        },
        onRefresh: (self) => {
          part[i] = self.progress;
          recompute();
        },
      });
      kills.push(() => st.kill());
    });
    const bar = ScrollTrigger.create({
      start: 0,
      end: "max",
      onUpdate: (self) => root.style.setProperty("--scroll", self.progress.toFixed(4)),
    });
    kills.push(() => bar.kill());

    if (!reduce) {
      await tick();
      if (dead) return;
      // 2. Smooth scroll, driven by the GSAP ticker.
      const { default: Lenis } = await import("lenis");
      const lenis = new Lenis({ duration: 1.1, smoothWheel: true, anchors: true });
      pipeline.lenis = lenis;
      lenis.on("scroll", ScrollTrigger.update);
      const raf = (t: number) => lenis.raf(t * 1000);
      gsap.ticker.add(raf);
      gsap.ticker.lagSmoothing(0);
      kills.push(() => {
        gsap.ticker.remove(raf);
        lenis.destroy();
        pipeline.lenis = null;
      });

      await tick();
      if (dead) return;
      // 3. Staggered reveals: CSS does the motion, an observer flips the class.
      const vh = innerHeight;
      const below = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]")).filter(
        (el) => el.getBoundingClientRect().top > vh * 0.92,
      );
      below.forEach((el) => el.classList.add("rv"));
      const revealIO = new IntersectionObserver(
        (entries) => {
          let n = 0;
          for (const e of entries) {
            if (!e.isIntersecting) continue;
            const el = e.target as HTMLElement;
            el.style.setProperty("--d", `${n++ * 90}ms`);
            el.classList.add("rv-in");
            revealIO.unobserve(el);
            setTimeout(() => el.classList.remove("rv", "rv-in"), 1400 + n * 90);
          }
        },
        { rootMargin: "0px 0px -8% 0px", threshold: 0.05 },
      );
      below.forEach((el) => revealIO.observe(el));
      kills.push(() => revealIO.disconnect());

      // 4. Text decode when headings enter view.
      const { ScrambleTextPlugin } = await import("gsap/ScrambleTextPlugin");
      if (dead) return;
      gsap.registerPlugin(ScrambleTextPlugin);
      const glyphs = "01<>/{}[]#%&*+=";
      const decodeIO = new IntersectionObserver(
        (entries) => {
          for (const e of entries) {
            if (!e.isIntersecting) continue;
            const el = e.target as HTMLElement;
            decodeIO.unobserve(el);
            const text = el.textContent ?? "";
            gsap.to(el, {
              duration: Math.min(1.6, 0.5 + text.length * 0.035),
              ease: "none",
              scrambleText: { text, chars: glyphs, speed: 0.7, revealDelay: 0.2 },
            });
          }
        },
        { rootMargin: "0px 0px -8% 0px" },
      );
      document.querySelectorAll<HTMLElement>("[data-scramble]").forEach((el) => decodeIO.observe(el));
      kills.push(() => decodeIO.disconnect());

      await tick();
      if (dead) return;
      // 5. Parallax on the portrait, drifting stage numerals.
      gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
        gsap.fromTo(
          el,
          { yPercent: -7, scale: 1.18 },
          {
            yPercent: 7,
            scale: 1.18,
            ease: "none",
            scrollTrigger: { trigger: el.parentElement!, start: "top bottom", end: "bottom top", scrub: true },
          },
        );
      });
      gsap.utils.toArray<HTMLElement>("[data-drift]").forEach((el) => {
        gsap.to(el, {
          yPercent: -30,
          ease: "none",
          scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true },
        });
      });

      // 6. Marquee that speeds up and flips with scroll velocity.
      gsap.utils.toArray<HTMLElement>("[data-marquee]").forEach((track) => {
        const tween = gsap.to(track, { xPercent: -50, repeat: -1, duration: 38, ease: "none" });
        const st = ScrollTrigger.create({
          start: 0,
          end: "max",
          onUpdate: (self) => {
            const v = Math.abs(self.getVelocity());
            gsap.to(tween, {
              timeScale: self.direction * (1 + Math.min(7, v / 220)),
              duration: 0.25,
              overwrite: true,
            });
          },
        });
        const settle = () => gsap.to(tween, { timeScale: 1, duration: 1.2, overwrite: true });
        ScrollTrigger.addEventListener("scrollEnd", settle);
        kills.push(() => {
          st.kill();
          tween.kill();
          ScrollTrigger.removeEventListener("scrollEnd", settle);
        });
      });
    }

    await tick();
    if (dead) return;
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);
    document.fonts?.ready.then(refresh);
    kills.push(() => {
      window.removeEventListener("load", refresh);
      ScrollTrigger.getAll().forEach((t) => t.kill());
    });
    refresh();
  })();

  return cleanup;
}
