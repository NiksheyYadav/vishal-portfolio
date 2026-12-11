"use client";

import { useEffect } from "react";

/** Starts the scroll choreography once the page is idle. Renders nothing. */
export function Choreo() {
  useEffect(() => {
    let dead = false;
    let cleanup = () => {};
    const run = () =>
      import("@/lib/choreo").then((m) => {
        if (!dead) cleanup = m.initChoreo();
      });
    const t = window.setTimeout(() => {
      if ("requestIdleCallback" in window) requestIdleCallback(run, { timeout: 2000 });
      else run();
    }, 300);
    return () => {
      dead = true;
      clearTimeout(t);
      cleanup();
    };
  }, []);
  return null;
}
