"use client";

import { useEffect, useRef } from "react";
import { pipeline } from "@/lib/pipeline";

/* One point cloud, four shapes: raw scatter, clean lattice, three clusters, a trend line.
   Scroll progress morphs between them on the GPU. */

const vertex = /* glsl */ `
attribute vec3 position;
attribute vec3 aClean;
attribute vec3 aModel;
attribute vec3 aInsight;
attribute vec4 aMisc; // x rand, y size, z cluster, w hot
uniform mat4 modelViewMatrix;
uniform mat4 projectionMatrix;
uniform float uStage;
uniform float uTime;
uniform float uScale;
uniform float uMotion;
uniform vec2 uMouse;
uniform float uMouseOn;
uniform vec3 uCol0;
uniform vec3 uCol1;
uniform vec3 uCol3;
uniform vec3 uHot;
uniform vec3 uCl0;
uniform vec3 uCl1;
uniform vec3 uCl2;
varying vec3 vColor;
varying float vAlpha;

float seg(float s, float a) {
  float t = clamp(s - (a - 1.0), 0.0, 1.0);
  t = clamp((t - aMisc.x * 0.45) / 0.55, 0.0, 1.0);
  return t * t * (3.0 - 2.0 * t);
}

void main() {
  float s = clamp(uStage, 0.0, 3.0);
  float t1 = seg(s, 1.0);
  float t2 = seg(s, 2.0);
  float t3 = seg(s, 3.0);
  vec3 p = mix(position, aClean, t1);
  p = mix(p, aModel, t2);
  p = mix(p, aInsight, t3);

  float life = mix(1.0, 0.1, t1);
  life = mix(life, 0.35, t2);
  life = mix(life, 0.18, t3);
  float ph = aMisc.x * 6.2831;
  p += life * 0.24 * vec3(sin(uTime * 0.6 + ph), cos(uTime * 0.5 + ph * 1.3), sin(uTime * 0.4 + ph * 0.7)) * uMotion;

  vec2 d = p.xy - uMouse;
  float f = exp(-dot(d, d) * 0.8) * uMouseOn;
  p.xy += normalize(d + vec2(0.0001)) * f * 0.6;
  p.z += f * 0.6;

  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * mv;
  gl_PointSize = max(1.5, aMisc.y * uScale / -mv.z) * (1.0 + f * 0.8);

  vec3 cl = aMisc.z < 0.5 ? uCl0 : (aMisc.z < 1.5 ? uCl1 : uCl2);
  vec3 c = mix(uCol0, uHot, aMisc.w * (1.0 - t1));
  c = mix(c, uCol1, t1);
  c = mix(c, cl, t2);
  c = mix(c, uCol3, t3);
  vColor = c;
  vAlpha = mix(0.8, 0.95, t1) + f * 0.2;
}
`;

const fragment = /* glsl */ `
precision highp float;
varying vec3 vColor;
varying float vAlpha;
void main() {
  float r = length(gl_PointCoord - 0.5);
  float a = smoothstep(0.5, 0.2, r);
  gl_FragColor = vec4(vColor, a * vAlpha);
}
`;

function mulberry32(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function buildCloud(N: number) {
  const r = mulberry32(2027);
  const g = () => r() + r() + r() - 1.5; // soft gaussian-ish
  const raw = new Float32Array(N * 3);
  const clean = new Float32Array(N * 3);
  const model = new Float32Array(N * 3);
  const insight = new Float32Array(N * 3);
  const misc = new Float32Array(N * 4);

  const nz = 6;
  const nxy = Math.ceil(N / nz);
  const nx = Math.ceil(Math.sqrt(nxy * 1.7));
  const ny = Math.ceil(nxy / nx);
  const centers = [
    [-2.6, 0.9, 0.2],
    [2.5, 1.1, -0.6],
    [0.1, -1.9, 0.5],
  ];

  for (let i = 0; i < N; i++) {
    const k = i * 3;
    raw[k] = g() * 7.2;
    raw[k + 1] = g() * 4.6;
    raw[k + 2] = (r() - 0.5) * 4.5;

    const ix = i % nx;
    const iy = Math.floor(i / nx) % ny;
    const iz = Math.floor(i / (nx * ny));
    clean[k] = (ix / Math.max(1, nx - 1) - 0.5) * 9.4;
    clean[k + 1] = (iy / Math.max(1, ny - 1) - 0.5) * 5.6;
    clean[k + 2] = (iz / Math.max(1, nz - 1) - 0.5) * 2.6 - 0.4;

    const c = i % 3;
    model[k] = centers[c][0] + g() * 1.6;
    model[k + 1] = centers[c][1] + g() * 1.3;
    model[k + 2] = centers[c][2] + g() * 1.4;

    const t = r();
    const x = (t - 0.5) * 9.6;
    const trend = 0.52 * x + 0.32 * Math.sin(x * 1.25);
    const resid = g() * (0.95 - t * 0.7);
    insight[k] = x;
    insight[k + 1] = trend + resid * 0.55;
    insight[k + 2] = g() * 0.9;

    misc[i * 4] = r();
    misc[i * 4 + 1] = 0.016 + r() * 0.02;
    misc[i * 4 + 2] = c;
    misc[i * 4 + 3] = r() < 0.09 ? 1 : 0;
  }
  return { raw, clean, model, insight, misc };
}

type Pal = Record<string, [number, number, number]>;
const dark: Pal = {
  uCol0: [0.6, 0.63, 0.7],
  uHot: [1, 0.42, 0.12],
  uCol1: [0.62, 0.72, 1],
  uCl0: [1, 0.42, 0.17],
  uCl1: [0.22, 0.85, 1],
  uCl2: [1, 0.82, 0.25],
  uCol3: [0.05, 0.05, 0.07],
};
const light: Pal = {
  ...dark,
  uCol0: [0.17, 0.21, 0.4],
  uCol1: [0.11, 0.17, 1],
  uHot: [0.9, 0.28, 0.04],
  uCl0: [0.85, 0.27, 0.04],
  uCl1: [0.02, 0.45, 0.62],
  uCl2: [0.55, 0.4, 0.0],
};

export function Scene() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean } })
      .connection;
    if (conn?.saveData) return;

    let disposed = false;
    let raf = 0;
    let cleanup = () => {};

    const start = async () => {
      try {
        const probe = document.createElement("canvas");
        if (!probe.getContext("webgl") && !probe.getContext("webgl2")) return;
        const { Renderer, Camera, Geometry, Program, Mesh } = await import("ogl");
        if (disposed) return;
        await new Promise((r) => setTimeout(r, 30)); // keep startup in short tasks
        if (disposed) return;

        const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
        const small = innerWidth < 700;
        const renderer = new Renderer({
          canvas,
          alpha: true,
          depth: false,
          antialias: false,
          dpr: Math.min(devicePixelRatio || 1, small ? 1.5 : 1.75),
        });
        const gl = renderer.gl;
        gl.clearColor(0, 0, 0, 0);

        const fov = 45;
        const camera = new Camera(gl, { fov, near: 0.1, far: 50 });
        camera.position.z = 7.5;

        const N = small ? 1900 : 4800;
        const cloud = buildCloud(N);
        await new Promise((r) => setTimeout(r, 30));
        if (disposed) return;
        const geometry = new Geometry(gl, {
          position: { size: 3, data: cloud.raw },
          aClean: { size: 3, data: cloud.clean },
          aModel: { size: 3, data: cloud.model },
          aInsight: { size: 3, data: cloud.insight },
          aMisc: { size: 4, data: cloud.misc },
        });

        const isLight = () => document.documentElement.classList.contains("light");
        const uniforms: Record<string, { value: any }> = { // eslint-disable-line @typescript-eslint/no-explicit-any
          uStage: { value: 0 },
          uTime: { value: 0 },
          uScale: { value: 1000 },
          uMotion: { value: reduce ? 0 : 1 },
          uMouse: { value: [9999, 9999] },
          uMouseOn: { value: 0 },
        };
        const applyPalette = () => {
          const pal = isLight() ? light : dark;
          for (const key of Object.keys(pal)) uniforms[key] = { value: pal[key] };
        };
        applyPalette();

        const program = new Program(gl, {
          vertex,
          fragment,
          uniforms,
          transparent: true,
          depthTest: false,
          depthWrite: false,
        });
        const mesh = new Mesh(gl, { mode: gl.POINTS, geometry, program });

        let aspect = 1;
        let meshScale = 1;
        const resize = () => {
          renderer.setSize(innerWidth, innerHeight);
          aspect = innerWidth / innerHeight;
          camera.perspective({ aspect });
          meshScale = Math.max(0.42, Math.min(1, aspect / 1.75));
          mesh.scale.set(meshScale, meshScale, meshScale);
          uniforms.uScale.value =
            (gl.canvas.height / (2 * Math.tan((fov * Math.PI) / 360))) * 1.0;
          if (reduce) draw(0);
        };

        const halfH = Math.tan((fov * Math.PI) / 360) * camera.position.z;
        let eased = 0;
        const draw = (time: number) => {
          const target = reduce ? Math.round(pipeline.progress) : pipeline.progress;
          eased += (target - eased) * (reduce ? 1 : 0.085);
          uniforms.uStage.value = eased;
          // calmer cloud behind the denser stages so text stays easy to read
          const e = Math.min(3, Math.max(0, eased));
          const cloud = e < 1 ? 1 - e * 0.5 : e < 2 ? 0.5 - (e - 1) * 0.06 : 0.44 - (e - 2) * 0.1;
          canvas.style.setProperty("--cloud", cloud.toFixed(3));
          uniforms.uTime.value = time * 0.001;

          const px = pipeline.pointer.x;
          const py = pipeline.pointer.y;
          uniforms.uMouse.value = [
            (px * halfH * aspect) / meshScale,
            (py * halfH) / meshScale,
          ];
          uniforms.uMouseOn.value +=
            ((pipeline.pointer.active && !reduce ? 1 : 0) - uniforms.uMouseOn.value) * 0.08;

          const heroShift = innerWidth > 900 ? 1.35 : 0;
          mesh.position.x = heroShift * (1 - Math.min(1, eased * 1.4)) * meshScale;
          mesh.rotation.y = px * 0.14 + eased * 0.3 + (reduce ? 0 : time * 0.00003);
          mesh.rotation.x = -py * 0.07;
          renderer.render({ scene: mesh, camera });
        };

        const loop = (t: number) => {
          raf = requestAnimationFrame(loop);
          if (document.hidden) return;
          draw(t);
        };

        resize();
        draw(0);
        canvas.dataset.ready = "true";
        window.addEventListener("resize", resize);
        const themeObs = new MutationObserver(() => {
          applyPalette();
          if (reduce) draw(0);
        });
        themeObs.observe(document.documentElement, {
          attributes: true,
          attributeFilter: ["class"],
        });

        const onMove = (e: PointerEvent) => {
          if (e.pointerType === "touch") return;
          pipeline.pointer.x = (e.clientX / innerWidth) * 2 - 1;
          pipeline.pointer.y = -((e.clientY / innerHeight) * 2 - 1);
          pipeline.pointer.active = true;
        };
        const onLeave = () => {
          pipeline.pointer.active = false;
        };
        window.addEventListener("pointermove", onMove, { passive: true });
        document.addEventListener("pointerleave", onLeave);

        let scrollRaf = 0;
        const onScroll = () => {
          if (!reduce) return;
          cancelAnimationFrame(scrollRaf);
          scrollRaf = requestAnimationFrame(() => draw(0));
        };
        if (reduce) window.addEventListener("scroll", onScroll, { passive: true });
        else raf = requestAnimationFrame(loop);

        cleanup = () => {
          cancelAnimationFrame(raf);
          cancelAnimationFrame(scrollRaf);
          window.removeEventListener("resize", resize);
          window.removeEventListener("pointermove", onMove);
          window.removeEventListener("scroll", onScroll);
          document.removeEventListener("pointerleave", onLeave);
          themeObs.disconnect();
          gl.getExtension("WEBGL_lose_context")?.loseContext();
        };
      } catch {
        /* CSS fallback stays */
      }
    };

    // Never compete with first paint: start once the page is idle.
    const kick = () => {
      if ("requestIdleCallback" in window)
        requestIdleCallback(start, { timeout: 2500 });
      else setTimeout(start, 600);
    };
    const t = window.setTimeout(kick, 400);

    return () => {
      disposed = true;
      clearTimeout(t);
      cleanup();
    };
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className="scene-canvas pointer-events-none fixed inset-0 z-[1] size-full"
    />
  );
}
