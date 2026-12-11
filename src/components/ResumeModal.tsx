"use client";

import { useCallback, useEffect, useRef, useState } from "react";

const FILENAME = "Vishal-Kumar-Upadhyay-Resume.pdf";

export default function ResumeModal({
  pdf,
  preview,
  name,
  onClose,
}: {
  pdf: string;
  preview: string;
  name: string;
  onClose: () => void;
}) {
  const dialog = useRef<HTMLDivElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const file = useRef<File | null>(null);
  const [status, setStatus] = useState("");
  const [loaded, setLoaded] = useState(false);
  const [closing, setClosing] = useState(false);
  const closingRef = useRef(false);

  // Leave the way we came in: play the exit, then unmount.
  const requestClose = useCallback(() => {
    if (closingRef.current) return;
    closingRef.current = true;
    setClosing(true);
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    setTimeout(onClose, reduce ? 150 : 220);
  }, [onClose]);

  // Focus management, scroll lock, Escape, focus trap.
  useEffect(() => {
    const prev = document.activeElement as HTMLElement | null;
    const html = document.documentElement;
    const prevOverflow = html.style.overflow;
    html.style.overflow = "hidden";
    closeBtn.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.stopPropagation();
        requestClose();
        return;
      }
      if (e.key !== "Tab" || !dialog.current) return;
      const items = Array.from(
        dialog.current.querySelectorAll<HTMLElement>("a[href], button:not([disabled])"),
      );
      if (!items.length) return;
      const first = items[0];
      const lastEl = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        lastEl.focus();
      } else if (!e.shiftKey && document.activeElement === lastEl) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey, true);
    return () => {
      document.removeEventListener("keydown", onKey, true);
      html.style.overflow = prevOverflow;
      prev?.focus?.();
    };
  }, [requestClose]);

  // Fetch the PDF up front so Share can hand over the real file instantly (mobile share sheets
  // need to be called right after the tap).
  useEffect(() => {
    let dead = false;
    fetch(pdf)
      .then((r) => r.blob())
      .then((b) => {
        if (!dead) file.current = new File([b], FILENAME, { type: "application/pdf" });
      })
      .catch(() => {});
    return () => {
      dead = true;
    };
  }, [pdf]);

  async function copyLink(url: string) {
    try {
      await navigator.clipboard.writeText(url);
      setStatus("Link copied to clipboard.");
    } catch {
      setStatus(`Copy this link: ${url}`);
    }
  }

  async function share() {
    const url = new URL(pdf, location.href).toString();
    const title = `${name} | Resume`;
    try {
      if (navigator.share) {
        if (file.current && navigator.canShare?.({ files: [file.current] })) {
          await navigator.share({ files: [file.current], title, text: title });
        } else {
          await navigator.share({ title, text: title, url });
        }
        return;
      }
      await copyLink(url);
    } catch (e) {
      if ((e as Error).name === "AbortError") return; // person closed the share sheet
      await copyLink(url);
    }
  }

  const action =
    "inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-white/25 px-5 text-sm font-semibold text-white transition hover:bg-white/10 active:scale-95";

  return (
    <div className="fixed inset-0 z-[130] flex items-end justify-center sm:items-center sm:p-6" data-lenis-prevent>
      <div className={`veil absolute inset-0 bg-black/55 backdrop-blur-sm ${closing ? "out" : ""}`} onClick={requestClose} aria-hidden="true" />
      <div
        ref={dialog}
        role="dialog"
        aria-modal="true"
        aria-labelledby="resume-title"
        className={`${closing ? "sheet-out" : "sheet-in"} relative flex max-h-[94svh] w-full flex-col overflow-hidden rounded-t-[2rem] border border-white/15 bg-[#0c0d11]/90 text-white shadow-2xl backdrop-blur-2xl sm:max-w-3xl sm:rounded-[2rem]`}
      >
        <div className="flex flex-wrap items-center gap-3 border-b border-white/10 px-4 py-3 sm:px-6">
          <h2 id="resume-title" className="mr-auto font-display text-lg font-bold tracking-tight">
            Resume
          </h2>
          <a
            href={pdf}
            download={FILENAME}
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[#ff6a2b] px-5 text-sm font-bold text-[#0c0d11] transition hover:brightness-110 active:scale-95"
          >
            <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M12 3v12M7 10l5 5 5-5M5 21h14" />
            </svg>
            Download
          </a>
          <button type="button" onClick={share} className={action}>
            <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M12 16V4M8 8l4-4 4 4M5 13v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6" />
            </svg>
            Share
          </button>
          <a href={pdf} target="_blank" rel="noopener" className={`${action} hidden sm:inline-flex`}>
            Open PDF
          </a>
          <button
            ref={closeBtn}
            type="button"
            onClick={requestClose}
            aria-label="Close resume preview"
            className="grid size-11 place-items-center rounded-full border border-white/25 transition hover:bg-white/10 active:scale-90"
          >
            <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>

        <div
          tabIndex={0}
          role="region"
          aria-label="Resume preview, scrollable"
          className="min-h-0 flex-1 overflow-auto overscroll-contain bg-[#1a1c23] p-3 focus-visible:outline-offset-[-3px] sm:p-6"
        >
          {!loaded && (
            <p className="py-24 text-center text-sm text-white/60" role="status">
              Loading preview
            </p>
          )}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={preview}
            alt="Preview of Vishal Kumar Upadhyay's resume. The PDF has the same content as selectable text."
            width={1241}
            height={1754}
            onLoad={() => setLoaded(true)}
            className={`mx-auto h-auto w-full max-w-[52rem] rounded-2xl bg-white shadow-xl ${loaded ? "" : "hidden"}`}
          />
        </div>

        <p role="status" aria-live="polite" className="min-h-[2.25rem] px-4 py-2 text-center text-xs text-white/70 sm:px-6">
          {status || "Preview is an image. Download or open the PDF for selectable text."}
        </p>
      </div>
    </div>
  );
}
