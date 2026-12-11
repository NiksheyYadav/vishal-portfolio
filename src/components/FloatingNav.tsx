"use client";

import { useEffect, useState } from "react";

/** Glass pill navigation floating along the bottom edge. */
export function FloatingNav({ tabs }: { tabs: { id: string; label: string }[] }) {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const els = tabs
      .map((t) => document.getElementById(t.id))
      .filter((el): el is HTMLElement => !!el);
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );
    els.forEach((el) => io.observe(el));
    const onScroll = () => {
      if (window.scrollY < 200) setActive(null);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, [tabs]);

  return (
    <nav
      aria-label="Sections"
      className="fixed bottom-4 left-1/2 z-40 w-[calc(100vw-1.5rem)] max-w-fit -translate-x-1/2 rounded-full border border-line bg-paper shadow-2xl shadow-black/30"
    >
      <ul className="no-scrollbar flex items-center gap-1 overflow-x-auto p-1.5">
        {tabs.map((t) => {
          const on = active === t.id;
          return (
            <li key={t.id} className="shrink-0">
              <a
                href={`#${t.id}`}
                aria-current={on ? "location" : undefined}
                className={`block rounded-full px-3.5 py-2.5 text-sm transition-all duration-300 sm:px-4 ${
                  on
                    ? "bg-gradient-to-r from-[#6d3df0] to-[#c026d3] font-semibold text-white shadow-lg shadow-violet/40"
                    : "text-muted hover:bg-line hover:text-ink"
                }`}
              >
                {t.label}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
