"use client";

import { useEffect, useState } from "react";

/** Section navigation styled as worksheet tabs along the bottom edge. */
export function SheetTabs({ tabs }: { tabs: { id: string; label: string }[] }) {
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
      className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-paper/90 backdrop-blur"
    >
      <ul className="no-scrollbar mx-auto flex max-w-6xl overflow-x-auto px-2 sm:px-6">
        {tabs.map((t) => {
          const on = active === t.id;
          return (
            <li key={t.id} className="shrink-0">
              <a
                href={`#${t.id}`}
                aria-current={on ? "location" : undefined}
                className={`block border-x border-b-2 px-4 py-3 text-sm transition-colors sm:px-5 ${
                  on
                    ? "border-x-line border-b-accent bg-cell font-semibold text-ink"
                    : "border-x-transparent border-b-transparent text-muted hover:text-ink"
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
