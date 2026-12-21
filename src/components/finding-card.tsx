// ============================================================
// Finding card — displays a single analysis finding
//
// Sections: flagged text → why flagged → why it matters → fix
// Actions: expand/collapse, mark as reviewed, dismiss
//
// FRAMING: severity reads as "priority to address" not a grade.
// ============================================================

"use client";

import { useState } from "react";
import type { Finding, Severity, FindingSource } from "@/lib/types";

interface Props {
  finding: Finding;
  dismissed: boolean;
  reviewed: boolean;
  onDismiss: () => void;
  onReviewed: () => void;
  dotColor: string;
}

const SEVERITY_STYLES: Record<
  Severity,
  { bg: string; text: string; label: string; matterText: string }
> = {
  high: {
    bg: "bg-amber-50",
    text: "text-amber-800",
    label: "Fix this first",
    matterText:
      "This is one of the most important things to address before submission.",
  },
  medium: {
    bg: "bg-sky-50",
    text: "text-sky-800",
    label: "Worth a look",
    matterText:
      "Addressing this will noticeably strengthen your paper.",
  },
  low: {
    bg: "bg-gray-100",
    text: "text-gray-600",
    label: "If you have time",
    matterText:
      "This is a minor improvement — your paper reads fine without it, but it's worth considering.",
  },
};

const SOURCE_STYLES: Record<FindingSource, { label: string; title: string }> = {
  deterministic: {
    label: "Pattern match",
    title: "Found by exact citation/reference matching",
  },
  llm: {
    label: "Writing analysis",
    title: "Found by AI review of your writing",
  },
};

export default function FindingCard({
  finding,
  dismissed,
  reviewed,
  onDismiss,
  onReviewed,
  dotColor,
}: Props) {
  const [expanded, setExpanded] = useState(true);

  const severity = SEVERITY_STYLES[finding.severity] ?? SEVERITY_STYLES.medium;
  const source = SOURCE_STYLES[finding.source] ?? SOURCE_STYLES.llm;

  if (dismissed) return null;

  return (
    <article
      className={`ruled-sheet relative rounded-[3px] py-5 pl-9 pr-5 [--margin:1.5rem] [--rule-color:transparent] sm:pl-12 sm:pr-7 sm:[--margin:2rem] ${
        reviewed ? "opacity-60" : ""
      }`}
    >
      <div className="flex items-start justify-between gap-4">
        <p className="flex items-center gap-2 font-hand text-[1.05rem] leading-none text-brand-600">
          <span className={`h-2 w-2 shrink-0 rounded-full ${dotColor}`} aria-hidden />
          {severity.label}
        </p>
        <button
          onClick={() => setExpanded(!expanded)}
          aria-expanded={expanded}
          className="-mr-1 -mt-1 rounded-full p-1 text-ink/40 transition-colors hover:text-ink"
          title={expanded ? "Collapse note" : "Expand note"}
        >
          <svg
            className={`h-4 w-4 transition-transform ${expanded ? "rotate-180" : ""}`}
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={2}
            stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" />
          </svg>
          <span className="sr-only">{expanded ? "Collapse note" : "Expand note"}</span>
        </button>
      </div>

      {/* The sentence from the paper, as it appears on the page */}
      <blockquote className="mt-3 break-words font-serif text-[1.05rem] leading-[1.9rem] text-ink">
        <span className="mark-wavy [--wavy:#8eaef6]">{finding.flaggedText}</span>
      </blockquote>

      {expanded && (
        <div className="mt-4 space-y-4">
          <p className="max-w-prose text-[0.95rem] leading-relaxed text-ink/75">{finding.issue}</p>

          {finding.suggestedFix && (
            <div className="border-l-2 border-brand-400 pl-4">
              <p className="text-[0.8rem] font-semibold text-brand-700">Try this</p>
              <p className="mt-1 max-w-prose font-hand text-[1.08rem] leading-[1.6rem] text-brand-700">
                {finding.suggestedFix}
              </p>
            </div>
          )}

          <p className="text-xs text-ink/45" title={source.title}>
            Found by {source.label.toLowerCase()}
          </p>
        </div>
      )}

      <div className="mt-4 flex items-center gap-1 border-t border-ink/10 pt-3">
        {!reviewed ? (
          <button
            onClick={onReviewed}
            className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium text-ink/70 transition-colors hover:bg-brand-50 hover:text-brand-700"
          >
            <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
            </svg>
            I&rsquo;ve fixed this
          </button>
        ) : (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-50 px-3 py-1 text-xs font-medium text-brand-700">
            <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
            </svg>
            Fixed
          </span>
        )}
        <button
          onClick={onDismiss}
          className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium text-ink/50 transition-colors hover:bg-desk hover:text-ink"
        >
          Not relevant, hide it
        </button>
      </div>
    </article>
  );
}
