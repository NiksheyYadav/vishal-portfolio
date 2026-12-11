"use client";

import { useSyncExternalStore } from "react";
import { getStage, scrollToId, stageNames, subscribeStage } from "@/lib/pipeline";
import { ResumeLink } from "./ResumeLink";
import { ThemeToggle } from "./ThemeToggle";

const stageIds = ["top", "stage-clean", "stage-model", "stage-insight"];

export function Hud({
  name,
  resume,
  resumePreview,
  onPalette,
}: {
  name: string;
  resume: string | null;
  resumePreview: string;
  onPalette: (from?: DOMRect) => void;
}) {
  const stage = useSyncExternalStore(subscribeStage, getStage, () => 0);

  return (
    <>
      <div
        aria-hidden="true"
        className="fixed inset-x-0 top-0 z-50 h-[3px] origin-left bg-white mix-blend-difference"
        style={{ transform: "scaleX(var(--scroll, 0))" }}
      />

      <header className="pointer-events-none fixed inset-x-0 top-0 z-40">
        <div className="mx-auto flex max-w-[88rem] items-center justify-between gap-3 px-4 py-3 sm:px-8">
          <a
            href="#top"
            className="hud-pill pointer-events-auto flex min-h-11 items-center gap-3 rounded-full py-1 pl-1 pr-4 text-sm font-medium"
          >
            <span
              aria-hidden="true"
              className="grid size-9 place-items-center rounded-full bg-[#ff6a2b] font-display text-xs font-bold text-[#0c0d11]"
            >
              VK
            </span>
            <span className="sr-only sm:not-sr-only">{name}</span>
          </a>
          <div className="pointer-events-auto flex items-center gap-2">
            <button
              type="button"
              onClick={(e) => onPalette(e.currentTarget.getBoundingClientRect())}
              className="hud-pill flex min-h-11 items-center gap-2 rounded-full px-4 text-sm font-medium transition-transform active:scale-95"
            >
              <span className="sr-only sm:not-sr-only">Menu</span>
              <span aria-hidden="true" className="kbd">
                Ctrl K
              </span>
            </button>
            {resume && (
              <ResumeLink
                href={resume}
                preview={resumePreview}
                className="hud-pill hidden min-h-11 items-center rounded-full px-4 text-sm font-semibold sm:flex"
              >
                Resume
              </ResumeLink>
            )}
            <ThemeToggle />
          </div>
        </div>
      </header>

      {/* Desktop: vertical stage rail */}
      <nav
        aria-label="Pipeline stages"
        className="hud-pill fixed left-4 top-1/2 z-30 hidden -translate-y-1/2 rounded-3xl px-4 py-4 lg:block"
      >
        <ol className="space-y-5">
          {stageNames.map((n, i) => (
            <li key={n}>
              <a
                href={`#${stageIds[i]}`}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToId(stageIds[i]);
                }}
                aria-current={stage === i ? "true" : undefined}
                className="group flex items-center gap-3 font-mono text-xs"
              >
                <span
                  className={`block h-px transition-all duration-300 ${
                    stage === i ? "w-10 bg-current" : "w-4 bg-current opacity-50 group-hover:w-7"
                  }`}
                />
                <span className={stage === i ? "font-bold" : "opacity-70"}>
                  0{i + 1} {n}
                </span>
              </a>
            </li>
          ))}
        </ol>
      </nav>

      {/* Mobile: compact stage chip */}
      <div aria-hidden="true" className="safe-bottom pointer-events-none fixed inset-x-0 z-30 flex justify-center lg:hidden">
        <p className="hud-pill rounded-full px-4 py-2 font-mono text-xs">
          stage 0{stage + 1}/04 {stageNames[stage]}
        </p>
      </div>
    </>
  );
}
