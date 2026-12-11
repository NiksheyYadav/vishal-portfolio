"use client";

import { useEffect, useRef, useState } from "react";
import {
  achievements,
  education,
  experience,
  featuredProjects,
  profile,
  skills,
} from "@/data/profile";
import { scrollToId } from "@/lib/pipeline";

type Line = { kind: "in" | "out"; text: string };

const HELP = [
  "commands:",
  "  whoami        who is this",
  "  about         short bio",
  "  skills        toolkit",
  "  experience    where he has worked",
  "  projects      featured and GitHub",
  "  achievements  wins",
  "  education     degrees",
  "  contact       how to reach him",
  "  resume        open the resume",
  "  goto <part>   about | skills | education | experience | projects | achievements | contact",
  "  theme         toggle light / dark",
  "  clear, exit",
];

export default function Terminal({
  onClose,
  repos,
}: {
  onClose: () => void;
  repos: { name: string; url: string }[];
}) {
  const [lines, setLines] = useState<Line[]>([
    { kind: "out", text: `vishal-os 1.0  type 'help' to see what I can do.` },
  ]);
  const [value, setValue] = useState("");
  const input = useRef<HTMLInputElement>(null);
  const end = useRef<HTMLDivElement>(null);
  const history = useRef<string[]>([]);
  const hi = useRef(-1);

  useEffect(() => {
    input.current?.focus();
    const prev = document.activeElement as HTMLElement | null;
    return () => prev?.focus?.();
  }, []);
  useEffect(() => {
    end.current?.scrollIntoView({ block: "end" });
  }, [lines]);

  function exec(raw: string): string[] | "clear" | "exit" {
    const [cmd, ...rest] = raw.trim().toLowerCase().split(/\s+/);
    const arg = rest.join(" ");
    switch (cmd) {
      case "":
        return [];
      case "help":
        return HELP;
      case "whoami":
        return [profile.name, profile.headline];
      case "about":
        return profile.about ?? ["No bio yet."];
      case "skills":
        return skills.map((s) => `- ${s.name}${s.note ? ` (${s.note})` : ""}`);
      case "experience":
      case "ls":
        return experience.flatMap((e) => [
          `${e.period}  ${e.role}${e.org ? `, ${e.org}` : ""}`,
          ...e.points.map((p) => `    ${p}`),
        ]);
      case "projects":
        return [
          ...featuredProjects.map((p) => `- ${p.title} [${p.stack.join(", ")}]`),
          ...repos.map((r) => `- github: ${r.name}  ${r.url}`),
        ];
      case "achievements":
        return achievements.map((a) => `${a.year}  ${a.title}${a.detail ? `: ${a.detail}` : ""}`);
      case "education":
        return education.map((e) => `${e.period}  ${e.degree}, ${e.school}`);
      case "contact":
        return [
          `email     ${profile.links.email}`,
          `linkedin  ${profile.links.linkedinLabel}`,
          `github    ${profile.links.githubLabel}`,
        ];
      case "resume":
      case "cat":
        if (!profile.showResume) return ["resume is not available right now."];
        window.open(profile.resume, "_blank", "noopener");
        return ["opening resume.pdf ..."];
      case "goto": {
        const ok = ["about", "skills", "education", "experience", "projects", "achievements", "contact"];
        if (!ok.includes(arg)) return [`usage: goto <${ok.join(" | ")}>`];
        onClose();
        setTimeout(() => scrollToId(arg), 80);
        return [];
      }
      case "theme": {
        const root = document.documentElement;
        const light = !root.classList.contains("light");
        root.classList.toggle("light", light);
        try {
          localStorage.setItem("theme", light ? "light" : "dark");
        } catch {}
        return [`theme: ${light ? "light" : "dark"}`];
      }
      case "sudo":
        if (/hire/.test(arg)) {
          setTimeout(() => (window.location.href = `mailto:${profile.links.email}`), 600);
          return ["[sudo] permission granted. good call.", "opening your mail app ..."];
        }
        return ["nice try."];
      case "clear":
        return "clear";
      case "exit":
      case "quit":
        return "exit";
      default:
        return [`command not found: ${cmd}. try 'help'.`];
    }
  }

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const raw = value;
    setValue("");
    hi.current = -1;
    if (raw.trim()) history.current.unshift(raw);
    const out = exec(raw);
    if (out === "clear") return setLines([]);
    if (out === "exit") return onClose();
    setLines((l) => [
      ...l,
      { kind: "in", text: raw },
      ...out.map((t) => ({ kind: "out" as const, text: t })),
    ]);
  }

  function onKey(e: React.KeyboardEvent) {
    if (e.key === "Escape") onClose();
    if (e.key === "ArrowUp") {
      e.preventDefault();
      hi.current = Math.min(history.current.length - 1, hi.current + 1);
      setValue(history.current[hi.current] ?? "");
    }
    if (e.key === "ArrowDown") {
      e.preventDefault();
      hi.current = Math.max(-1, hi.current - 1);
      setValue(history.current[hi.current] ?? "");
    }
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Terminal"
      className="fixed inset-0 z-[120] grid place-items-center bg-black/70 p-3 backdrop-blur-sm"
      onClick={onClose}
      onKeyDown={onKey}
    >
      <div
        className="term flex h-[min(34rem,85svh)] w-full max-w-3xl flex-col overflow-hidden rounded-xl border border-white/20 shadow-2xl"
        onClick={(e) => {
          e.stopPropagation();
          input.current?.focus();
        }}
      >
        <div className="flex items-center gap-2 border-b border-white/15 px-4 py-2 text-xs text-white/60">
          <span className="size-2.5 rounded-full bg-[#ff5f56]" />
          <span className="size-2.5 rounded-full bg-[#ffbd2e]" />
          <span className="size-2.5 rounded-full bg-[#27c93f]" />
          <span className="ml-2">vishal@portfolio: ~</span>
          <button
            type="button"
            onClick={onClose}
            className="ml-auto rounded px-2 py-1 hover:bg-white/10"
            aria-label="Close terminal"
          >
            esc
          </button>
        </div>
        <div className="flex-1 overflow-auto p-4 text-sm leading-relaxed" aria-live="polite">
          {lines.map((l, i) => (
            <p key={i} className={`whitespace-pre-wrap break-words ${l.kind === "in" ? "text-white" : "text-[#9be8b4]"}`}>
              {l.kind === "in" ? `$ ${l.text}` : l.text}
            </p>
          ))}
          <div ref={end} />
        </div>
        <form onSubmit={submit} className="flex items-center gap-2 border-t border-white/15 px-4 py-3 text-sm">
          <label htmlFor="term-input" className="text-[#ff8a4d]">
            $
          </label>
          <input
            id="term-input"
            ref={input}
            value={value}
            onChange={(e) => setValue(e.target.value)}
            autoComplete="off"
            autoCapitalize="off"
            spellCheck={false}
            className="w-full bg-transparent text-white outline-none"
            placeholder="type help"
          />
        </form>
      </div>
    </div>
  );
}
