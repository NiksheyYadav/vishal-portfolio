/** Decorative, abstract illustration per featured project. Carries no data. */
export function ProjectArt({ kind }: { kind: "bars" | "scan" }) {
  if (kind === "bars") {
    const h = [34, 58, 44, 76, 52, 88, 66];
    return (
      <svg viewBox="0 0 140 100" className="h-32 w-full" aria-hidden="true">
        {[22, 42, 62, 82].map((y) => (
          <line key={y} x1="4" x2="136" y1={y} y2={y} stroke="currentColor" strokeOpacity="0.25" />
        ))}
        {h.map((v, i) => (
          <rect
            key={i}
            className="art-bar"
            style={{ "--i": i } as React.CSSProperties}
            x={10 + i * 18}
            y={92 - v}
            width="11"
            height={v}
            fill="currentColor"
          />
        ))}
        <polyline
          points="15.5,60 33.5,42 51.5,50 69.5,22 87.5,38 105.5,12 123.5,28"
          fill="none"
          stroke="var(--ac)"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 140 100" className="h-32 w-full" aria-hidden="true">
      <g transform="translate(70 50)" fill="none" stroke="currentColor">
        {[16, 28, 40].map((r, i) => (
          <circle
            key={r}
            r={r}
            strokeOpacity={0.9 - i * 0.22}
            strokeDasharray={i === 1 ? "3 5" : undefined}
          />
        ))}
        <circle className="art-ring" r="40" stroke="var(--ac)" strokeWidth="2" />
        <path d="M-6 0h12M0 -6v12" stroke="var(--ac)" strokeWidth="2.5" strokeLinecap="round" />
      </g>
      <rect className="art-scan" x="24" y="10" width="92" height="3" rx="1.5" fill="var(--ac)" />
    </svg>
  );
}
