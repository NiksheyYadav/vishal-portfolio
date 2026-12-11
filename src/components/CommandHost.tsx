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
  jump,
  links,
  repos,
}: {
  name: string;
  resume: string | null;
  jump: PaletteLink[];
  links: PaletteLink[];
  repos: { name: string; url: string }[];
}) {
  const [mode, setMode] = useState<null | "palette" | "terminal">(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setMode((m) => (m === "palette" ? null : "palette"));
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
  }, []);

  return (
    <>
      <Hud name={name} resume={resume} onPalette={() => setMode("palette")} />
      {mode === "palette" && (
        <CommandPalette
          open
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
