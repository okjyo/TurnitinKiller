// ============================================================
// Blue-pencil marks — hand-drawn SVG strokes laid over text.
// Each mark draws itself once (see .mark-stroke in globals.css),
// staggered with the `delay` prop. Static when reduced motion is on.
// ============================================================

import type { CSSProperties, ReactNode } from "react";

const STROKE = "#3a67e3";

function delayStyle(delay: number): CSSProperties {
  return { "--delay": `${delay}s`, "--len": 1 } as CSSProperties;
}

/** A loose oval drawn around a phrase. */
export function Circled({ children, delay = 0 }: { children: ReactNode; delay?: number }) {
  return (
    <span className="relative inline-block">
      {children}
      <svg
        aria-hidden
        className="pointer-events-none absolute -inset-x-2 -inset-y-1.5 h-[calc(100%+0.75rem)] w-[calc(100%+1rem)] overflow-visible"
        viewBox="0 0 100 40"
        preserveAspectRatio="none"
      >
        <path
          className="mark-stroke"
          style={delayStyle(delay)}
          pathLength={1}
          d="M8 22 C 6 6, 70 2, 92 10 C 102 16, 96 34, 52 37 C 20 39, 2 32, 6 20 C 8 14, 18 9, 30 7"
          fill="none"
          stroke={STROKE}
          strokeWidth={2}
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </span>
  );
}

/** A wavy underline under a stretch of text (wraps across lines). */
export function Wavy({ children, delay = 0 }: { children: ReactNode; delay?: number }) {
  return (
    <span className="mark-wavy" style={{ "--delay": `${delay}s` } as CSSProperties}>
      {children}
    </span>
  );
}

/** An insertion caret: "something belongs here". */
export function Caret({ delay = 0 }: { delay?: number }) {
  return (
    <svg
      aria-hidden
      className="inline-block h-[1.1em] w-[0.9em] translate-y-[0.35em] overflow-visible"
      viewBox="0 0 20 24"
    >
      <path
        className="mark-stroke"
        style={delayStyle(delay)}
        pathLength={1}
        d="M2 22 L10 4 L18 22"
        fill="none"
        stroke={STROKE}
        strokeWidth={2.25}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** A tick in the margin for something done well. */
export function Tick({ delay = 0, className = "" }: { delay?: number; className?: string }) {
  return (
    <svg aria-hidden className={`overflow-visible ${className}`} viewBox="0 0 24 20">
      <path
        className="mark-stroke"
        style={delayStyle(delay)}
        pathLength={1}
        d="M2 11 L9 18 L22 2"
        fill="none"
        stroke={STROKE}
        strokeWidth={2.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** A single pencil stroke through a word. */
export function StruckThrough({
  children,
  delay = 0,
  color = STROKE,
}: {
  children: ReactNode;
  delay?: number;
  color?: string;
}) {
  return (
    <span className="relative inline-block">
      {children}
      <svg
        aria-hidden
        className="pointer-events-none absolute -left-[3%] top-[48%] h-[0.4em] w-[106%] overflow-visible"
        viewBox="0 0 100 10"
        preserveAspectRatio="none"
      >
        <path
          className="mark-stroke"
          style={delayStyle(delay)}
          pathLength={1}
          d="M1 7 C 30 3, 60 6, 99 2"
          fill="none"
          stroke={color}
          strokeWidth={3}
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </span>
  );
}

/** A handwritten margin note that writes itself in. */
export function MarginNote({
  children,
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <span
      className={`mark-note block font-hand text-[0.95rem] leading-[1.3rem] text-brand-600 ${className}`}
      style={{ "--delay": `${delay}s` } as CSSProperties}
    >
      {children}
    </span>
  );
}
