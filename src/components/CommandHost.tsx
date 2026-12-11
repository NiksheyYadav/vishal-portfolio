"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { Hud } from "./Hud";
import type { PaletteLink } from "./CommandPalette";

// Loaded only when first opened, so they cost nothing at page load.
const CommandPalette = dynamic(() => import("./CommandPalette"), { ssr: false });
const Terminal = dynamic(() => import("./Terminal"), { ssr: false });

export function CommandHost({
  name,
  resume,
  resumePreview,
  jump,
  links,
  repos,
}: {
  name: string;
  resume: string | null;
  resumePreview: string;
  jump: PaletteLink[];
  links: PaletteLink[];
  repos: { name: string; url: string }[];
}) {
  const [mode, setMode] = useState<null | "palette" | "terminal">(null);
  const [paletteSeen, setPaletteSeen] = useState(false);

  // The menu grows out of the control that opened it (and shrinks back on close).
  const openPalette = (from?: DOMRect) => {
    const w = Math.min(608, innerWidth - 24);
    const left = (innerWidth - w) / 2;
    const top = Math.min(innerHeight * 0.14, 128);
    const cx = from ? from.left + from.width / 2 : innerWidth / 2;
    const cy = from ? from.top + from.height / 2 : 0;
    const root = document.documentElement.style;
    root.setProperty("--menu-ox", `${cx - left}px`);
    root.setProperty("--menu-oy", `${cy - top}px`);
    setPaletteSeen(true);
    setMode("palette");
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (mode === "palette") setMode(null);
        else openPalette();
        return;
      }
      const t = e.target as HTMLElement | null;
      const typing = t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.isContentEditable);
      if (e.key === "`" && !typing && !e.metaKey && !e.ctrlKey) {
        e.preventDefault();
        setMode((m) => (m === "terminal" ? null : "terminal"));
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mode]);

  return (
    <>
      <Hud name={name} resume={resume} resumePreview={resumePreview} onPalette={openPalette} />
      {paletteSeen && (
        <CommandPalette
          open={mode === "palette"}
          onClose={() => setMode(null)}
          jump={jump}
          links={links}
          onTerminal={() => setMode("terminal")}
        />
      )}
      {mode === "terminal" && <Terminal onClose={() => setMode(null)} repos={repos} />}
    </>
  );
}
