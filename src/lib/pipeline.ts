/**
 * Tiny shared store between the scroll choreography, the WebGL scene and the HUD.
 * `progress` runs 0..3 across the four pipeline stages and is read every frame,
 * so it lives outside React state.
 */

export const stageNames = ["raw", "clean", "model", "insight"] as const;

type Listener = () => void;

export const pipeline = {
  progress: 0,
  stage: 0,
  pointer: { x: 0, y: 0, active: false },
  lenis: null as null | {
    scrollTo: (t: HTMLElement | number, o?: { offset?: number }) => void;
  },
  listeners: new Set<Listener>(),
};

export function setProgress(p: number) {
  pipeline.progress = p;
  const s = Math.max(0, Math.min(3, Math.round(p)));
  if (s !== pipeline.stage) {
    pipeline.stage = s;
    pipeline.listeners.forEach((l) => l());
  }
}

export function subscribeStage(l: Listener) {
  pipeline.listeners.add(l);
  return () => {
    pipeline.listeners.delete(l);
  };
}
export const getStage = () => pipeline.stage;

export function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  if (pipeline.lenis) pipeline.lenis.scrollTo(el, { offset: 0 });
  else
    el.scrollIntoView({
      behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
    });
}
