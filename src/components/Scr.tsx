import type { ElementType } from "react";

/**
 * Text that decodes (scrambles in) when scrolled into view. The real text is always in the
 * DOM: screen readers get the sr-only copy, the animated copy is aria-hidden, and without
 * JavaScript the plain text just shows.
 */
export function Scr({
  as: Tag = "span",
  children,
  className,
}: {
  as?: ElementType;
  children: string;
  className?: string;
}) {
  return (
    <Tag className={className}>
      <span className="sr-only">{children}</span>
      <span aria-hidden="true" data-scramble>
        {children}
      </span>
    </Tag>
  );
}
