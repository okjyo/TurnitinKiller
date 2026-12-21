// ============================================================
// Dashboard — lists uploaded documents + "New Analysis" button
// ============================================================

import Link from "next/link";
import { getSupabaseServerClient } from "@/lib/supabase/server";
import DeleteDocumentButton from "@/components/delete-document-button";
import RetryAnalysisButton from "@/components/retry-analysis-button";
import PaperStatusBadge from "@/components/paper-status-badge";
import type { ReportData } from "@/lib/analysis/schema";

export const dynamic = "force-dynamic";

/** Severity tier — matches the report page's "Fix this first / Worth a look / If you have time" language */
type SeverityTier = "address" | "review" | "polish" | "clean";

function getReportSummary(reportData: unknown): {
  findingCount: number;
  categories: string[];
  tier: SeverityTier;
} | null {
  if (!reportData || typeof reportData !== "object") return null;
  const data = reportData as Partial<ReportData>;
  if (!Array.isArray(data.findings)) return null;

  const findings = data.findings;
  const categories = findings.map((f) => f.category);
  const highCount = findings.filter((f) => f.severity === "high").length;
  const mediumCount = findings.filter((f) => f.severity === "medium").length;

  if (findings.length === 0) {
    return { findingCount: 0, categories, tier: "clean" };
  }
  if (highCount > 0) {
    return { findingCount: findings.length, categories, tier: "address" };
  }
  if (mediumCount > 0) {
    return { findingCount: findings.length, categories, tier: "review" };
  }
  return { findingCount: findings.length, categories, tier: "polish" };
}

export default async function DashboardPage() {
  const supabase = await getSupabaseServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  // Fetch documents with their latest report (for finding counts)
  const { data: documents, error: fetchError } = await supabase
    .from("documents")
    .select("id, title, created_at, status, reports(id, report_data)")
    .eq("user_id", user!.id)
    .order("created_at", { ascending: false })
    .limit(50);

  return (
    <div>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-3xl font-extrabold tracking-[-0.03em] text-ink sm:text-4xl">
            Your papers
          </h1>
          <p className="mt-2 text-[0.95rem] text-ink/60">
            Open a review to read the notes, or hand in a new draft.
          </p>
        </div>
        <Link
          href="/analyze"
          className="inline-flex items-center justify-center rounded-full bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-700"
        >
          Review a draft
        </Link>
      </div>

      {fetchError ? (
        <div className="mt-8 rounded-md bg-red-50 p-4 text-sm text-red-700">
          <p className="font-medium">Could not load your papers.</p>
          <p className="mt-1 text-red-600">
            Please refresh the page. If this keeps happening, try signing out and back in.
          </p>
        </div>
      ) : documents && documents.length > 0 ? (
        <>
          {/* Severity legend */}
          <div className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-1 text-xs text-ink/55">
            <span className="inline-flex items-center gap-1.5">
              <span className="inline-block h-2 w-2 rounded-full bg-amber-400" />
              Fix this first
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="inline-block h-2 w-2 rounded-full bg-sky-400" />
              Worth a look
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="inline-block h-2 w-2 rounded-full bg-gray-300" />
              If you have time
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="inline-block h-2 w-2 rounded-full bg-green-400" />
              Ready to submit
            </span>
          </div>

          {/* Paper cards */}
          <div className="mt-3 divide-y divide-ink/10 rounded-[3px] bg-paper shadow-[0_1px_0_rgba(23,32,51,0.04),0_18px_40px_-28px_rgba(30,50,104,0.35)]">
            {documents.map((doc) => {
              const status = doc.status as string;
              const reports = doc.reports as unknown;
              const latestReport = Array.isArray(reports) ? reports[0] : reports;
              const reportData = latestReport && typeof latestReport === "object"
                ? (latestReport as { report_data?: unknown }).report_data
                : undefined;
              const summary = getReportSummary(reportData);
              // Extract the actual report UUID (not the document UUID)
              const reportId = latestReport && typeof latestReport === "object"
                ? (latestReport as { id?: string }).id
                : undefined;

              return (
                <div
                  key={doc.id}
                  className="group px-5 py-5 sm:px-7"
                >
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                    <div className="min-w-0 flex-1">
                      <h3 className="truncate font-serif text-[1.15rem] text-ink">
                        {status === "completed" ? (
                          <Link href={`/report/${doc.id}`} className="hover:text-brand-700 hover:underline hover:decoration-brand-300 hover:underline-offset-4">
                            {doc.title}
                          </Link>
                        ) : (
                          doc.title
                        )}
                      </h3>
                      <div className="mt-1.5 flex items-center gap-3">
                        <p className="text-xs text-ink/50">
                          {new Date(doc.created_at).toLocaleDateString("en-US", {
                            month: "short",
                            day: "numeric",
                            year: "numeric",
                          })}
                        </p>
                        {status === "completed" && summary && reportId && (
                          <PaperStatusBadge
                            reportId={reportId}
                            categories={summary.categories}
                            findingCount={summary.findingCount}
                            tier={summary.tier}
                          />
                        )}
                        {status === "failed" && (
                          <span className="inline-flex items-center gap-1.5">
                            <span className="inline-block h-2.5 w-2.5 rounded-full bg-red-400" />
                            <span className="inline-flex items-center rounded-full bg-red-50 px-2 py-0.5 text-xs font-medium text-red-600">
                              Analysis failed
                            </span>
                          </span>
                        )}
                        {status !== "completed" && status !== "failed" && (
                          <span className="inline-flex items-center gap-1.5">
                            <span className="inline-block h-2.5 w-2.5 rounded-full bg-gray-300 animate-pulse" />
                            <span className="text-xs text-gray-400">Analyzing…</span>
                          </span>
                        )}
                      </div>
                    </div>
                    <div className="flex items-center gap-2 pl-[18px] sm:pl-0 sm:gap-3">
                      {status === "completed" ? (
                        <Link
                          href={`/report/${doc.id}`}
                          className="rounded-full border border-brand-200 px-4 py-1.5 text-sm font-medium text-brand-700 transition-colors hover:border-brand-400 hover:bg-brand-50"
                        >
                          Read the notes
                        </Link>
                      ) : status === "failed" ? (
                        <RetryAnalysisButton documentId={doc.id} />
                      ) : (
                        <span className="flex items-center gap-1.5 text-xs text-gray-400">
                          <svg
                            className="h-3 w-3 animate-spin"
                            viewBox="0 0 24 24"
                            fill="none"
                          >
                            <circle
                              className="opacity-25"
                              cx="12"
                              cy="12"
                              r="10"
                              stroke="currentColor"
                              strokeWidth="4"
                            />
                            <path
                              className="opacity-75"
                              fill="currentColor"
                              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                            />
                          </svg>
                          Analyzing
                        </span>
                      )}
                      <DeleteDocumentButton documentId={doc.id} />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </>
      ) : (
        <div className="mt-16 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-brand-50">
            <svg
              className="h-6 w-6 text-brand-700"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25m3.75 9v6m3-3H9m1.5-12H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 0 0-9-9Z"
              />
            </svg>
          </div>
          <h2 className="mt-4 text-lg font-bold tracking-tight text-ink">
            Nothing reviewed yet
          </h2>
          <p className="mt-1 text-sm text-ink/60">
            Paste or upload a draft and you&rsquo;ll get it back with notes in the margin.
          </p>
          <Link
            href="/analyze"
            className="mt-6 inline-block rounded-full bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-brand-700 transition"
          >
            Review your first draft
          </Link>
        </div>
      )}
    </div>
  );
}
