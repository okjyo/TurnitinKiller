// ============================================================
// Report section — expandable card grouping findings by category
//
// Accepts children (rendered inside the section body) so the
// parent can pass whatever card layout it needs.
// ============================================================

"use client";

import { useState, type ReactNode } from "react";

interface Props {
  title: string;
  description: string;
  count: number;
  icon: string;
  bgClass: string;
  borderClass: string;
  textClass: string;
  children: ReactNode;
}

// icon/bgClass/borderClass/textClass are accepted for compatibility but no longer drawn.
export default function ReportSection({
  title,
  description,
  count,
  icon,
  bgClass,
  borderClass,
  textClass,
  children,
}: Props) {
  const [expanded, setExpanded] = useState(true);

  return (
    <section>
      <button
        onClick={() => setExpanded(!expanded)}
        aria-expanded={expanded}
        className="group flex w-full items-end justify-between gap-4 border-b-2 border-ink pb-2 text-left"
      >
        <div>
          <h3 className="text-lg font-bold tracking-tight text-ink">
            {title}{" "}
            <span className="ml-1 font-hand text-lg font-normal text-brand-600">
              {count} {count === 1 ? "note" : "notes"}
            </span>
          </h3>
          <p className="mt-0.5 text-sm text-ink/60">{description}</p>
        </div>
        <svg
          className={`mb-1 h-5 w-5 shrink-0 text-ink/40 transition-transform group-hover:text-ink ${
            expanded ? "rotate-180" : ""
          }`}
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={2}
          stroke="currentColor"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" />
        </svg>
      </button>

      {expanded && <div className="pt-5">{children}</div>}
    </section>
  );
}
