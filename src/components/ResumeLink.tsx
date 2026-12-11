"use client";

import type { ReactNode } from "react";
import { openResume } from "@/lib/resume";

let warmed = false;
function warm(preview: string) {
  if (warmed) return;
  warmed = true;
  const img = new window.Image();
  img.src = preview;
}

/**
 * A normal link to the PDF (so it still works without JavaScript or with a modified click),
 * which opens the preview sheet on a plain click.
 */
export function ResumeLink({
  href,
  preview,
  className,
  children,
}: {
  href: string;
  preview: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <a
      href={href}
      className={className}
      onPointerEnter={() => warm(preview)}
      onFocus={() => warm(preview)}
      onClick={(e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
        e.preventDefault();
        openResume();
      }}
    >
      {children}
    </a>
  );
}
