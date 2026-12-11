"use client";

import { Command } from "cmdk";
import { scrollToId } from "@/lib/pipeline";

export type PaletteLink = { label: string; id?: string; href?: string; hint?: string };

export default function CommandPalette({
  open,
  onClose,
  jump,
  links,
  onTerminal,
}: {
  open: boolean;
  onClose: () => void;
  jump: PaletteLink[];
  links: PaletteLink[];
  onTerminal: () => void;
}) {
  const run = (fn: () => void) => () => {
    onClose();
    // let the dialog unmount before we move the page
    setTimeout(fn, 60);
  };

  return (
    <Command.Dialog
      open={open}
      onOpenChange={(o) => !o && onClose()}
      label="Command menu"
      loop
    >
      <Command.Input placeholder="Jump to a section or run a command" autoFocus />
      <Command.List>
        <Command.Empty>Nothing matches. Try &quot;skills&quot; or &quot;resume&quot;.</Command.Empty>
        <Command.Group heading="Jump to">
          {jump.map((j) => (
            <Command.Item
              key={j.id}
              value={j.label}
              onSelect={run(() => j.id && scrollToId(j.id))}
            >
              {j.label}
              {j.hint && <span className="font-mono text-xs opacity-70">{j.hint}</span>}
            </Command.Item>
          ))}
        </Command.Group>
        <Command.Group heading="Do">
          {links.map((l) => (
            <Command.Item
              key={l.label}
              value={l.label}
              onSelect={run(() => {
                if (l.href) window.open(l.href, l.href.startsWith("mailto:") ? "_self" : "_blank", "noopener");
              })}
            >
              {l.label}
              {l.hint && <span className="font-mono text-xs opacity-70">{l.hint}</span>}
            </Command.Item>
          ))}
          <Command.Item value="Open terminal" onSelect={run(onTerminal)}>
            Open terminal
            <span className="font-mono text-xs opacity-70">`</span>
          </Command.Item>
          <Command.Item
            value="Toggle light dark theme"
            onSelect={run(() => {
              const root = document.documentElement;
              const light = !root.classList.contains("light");
              root.classList.toggle("light", light);
              try {
                localStorage.setItem("theme", light ? "light" : "dark");
              } catch {}
            })}
          >
            Toggle light / dark theme
          </Command.Item>
        </Command.Group>
      </Command.List>
    </Command.Dialog>
  );
}
