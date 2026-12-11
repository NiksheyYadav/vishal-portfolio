/**
 * Theme switch with a liquid "ripple": the new theme is revealed through a wavy circle that
 * grows from the control you pressed, trailed by three thin colour wakes. Built on the View
 * Transitions API; browsers without it switch instantly. Reduced motion gets a soft cross-fade.
 */
type VT = { ready: Promise<void>; finished: Promise<void>; skipTransition: () => void };

const NS = "http://www.w3.org/2000/svg";
const DURATION = 1000;
const WAVES = 8;
const POINTS = 96;
const FRAMES = 60;

const last = { x: -1, y: -1 };
if (typeof window !== "undefined") {
  window.addEventListener(
    "pointerdown",
    (e) => {
      last.x = e.clientX;
      last.y = e.clientY;
    },
    { passive: true, capture: true },
  );
}

let active: VT | null = null;

const ease = (p: number) => (p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2);

function wave(cx: number, cy: number, r: number, p: number): [number, number][] {
  const amp = r > 2 ? r * 0.045 * (1 - p * 0.55) + 3 : 0;
  const phase = p * 11;
  return Array.from({ length: POINTS }, (_, i) => {
    const a = (i / POINTS) * Math.PI * 2;
    const rr = r + amp * Math.sin(WAVES * a + phase);
    return [cx + rr * Math.cos(a), cy + rr * Math.sin(a)];
  });
}
const polygon = (pts: [number, number][]) =>
  `polygon(${pts.map(([x, y]) => `${x.toFixed(1)}px ${y.toFixed(1)}px`).join(",")})`;
const pathD = (pts: [number, number][]) =>
  "M" + pts.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join("L") + "Z";

function apply(light: boolean) {
  document.documentElement.classList.toggle("light", light);
  try {
    localStorage.setItem("theme", light ? "light" : "dark");
  } catch {}
}

function makeWakes() {
  const svg = document.createElementNS(NS, "svg");
  svg.setAttribute("aria-hidden", "true");
  Object.assign(svg.style, {
    position: "fixed",
    inset: "0",
    width: "100%",
    height: "100%",
    pointerEvents: "none",
    zIndex: "2147483000",
  });
  const paths = [
    ["#ff6a2b", 4],
    ["#ff5ca8", 2.5],
    ["#ffe14d", 1.5],
  ].map(([color, width]) => {
    const p = document.createElementNS(NS, "path");
    p.setAttribute("fill", "none");
    p.setAttribute("stroke", String(color));
    p.setAttribute("stroke-width", String(width));
    p.setAttribute("stroke-linejoin", "round");
    svg.appendChild(p);
    return p;
  });
  document.body.appendChild(svg);
  return { svg, paths };
}

export function toggleTheme(origin?: { x: number; y: number }) {
  const root = document.documentElement;
  const toLight = !root.classList.contains("light");
  const doc = document as Document & { startViewTransition?: (cb: () => void) => VT };

  if (!doc.startViewTransition) {
    apply(toLight);
    return;
  }
  active?.skipTransition(); // interruptible: a second press takes over immediately

  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const x = origin?.x ?? (last.x >= 0 ? last.x : innerWidth / 2);
  const y = origin?.y ?? (last.y >= 0 ? last.y : innerHeight / 2);
  root.dataset.vt = reduce ? "fade" : "ripple";

  let wakes: ReturnType<typeof makeWakes> | null = null;
  let raf = 0;
  const t = doc.startViewTransition(() => {
    apply(toLight);
    if (!reduce) wakes = makeWakes(); // created in the new state, so it is part of the reveal
  });
  active = t;
  const cleanup = () => {
    cancelAnimationFrame(raf);
    (wakes as ReturnType<typeof makeWakes> | null)?.svg.remove();
    delete root.dataset.vt;
    if (active === t) active = null;
  };
  t.finished.then(cleanup, cleanup);
  if (reduce) return;

  t.ready
    .then(() => {
      const maxR = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y)) * 1.1;
      const frames: Keyframe[] = [];
      for (let i = 0; i <= FRAMES; i++) {
        const p = i / FRAMES;
        frames.push({
          clipPath: polygon(wave(x, y, maxR * ease(p), p)),
          opacity: Math.min(1, p / 0.1), // soft start, no abrupt brightness jump
        });
      }
      root.animate(frames, {
        duration: DURATION,
        easing: "linear",
        fill: "forwards",
        pseudoElement: "::view-transition-new(root)",
      });

      const lags = [0.025, 0.065, 0.105];
      const t0 = performance.now();
      const tick = (now: number) => {
        const p = Math.min(1, (now - t0) / DURATION);
        (wakes as ReturnType<typeof makeWakes> | null)?.paths.forEach((el, k) => {
          const pp = Math.max(0, p - lags[k]);
          el.setAttribute("d", pathD(wave(x, y, maxR * ease(pp), pp)));
          el.style.opacity = String(Math.pow(1 - p, 0.8));
        });
        if (p < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    })
    .catch(() => {});
}
