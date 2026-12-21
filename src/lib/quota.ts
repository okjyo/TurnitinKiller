// ============================================================
// Daily AI usage quota (per user, rolling 24 hours)
//
// Backed by the consume_ai_quota() Postgres function
// (supabase/migrations/003_ai_usage_quota.sql), so the count
// survives restarts and is shared across server instances.
//
// Limits are set with env vars:
//   DAILY_ANALYSIS_LIMIT   — analyze + reanalyze (default 10)
//   DAILY_SIMILARITY_LIMIT — originality search  (default 5)
// ============================================================

import { NextResponse } from "next/server";
import type { SupabaseClient } from "@supabase/supabase-js";

export type QuotaKind = "analysis" | "similarity";

const DEFAULT_LIMITS: Record<QuotaKind, number> = {
  analysis: 10,
  similarity: 5,
};

const ENV_NAMES: Record<QuotaKind, string> = {
  analysis: "DAILY_ANALYSIS_LIMIT",
  similarity: "DAILY_SIMILARITY_LIMIT",
};

function getLimit(kind: QuotaKind): number {
  const value = Number(process.env[ENV_NAMES[kind]]);
  return Number.isInteger(value) && value > 0 ? value : DEFAULT_LIMITS[kind];
}

interface QuotaResult {
  allowed: boolean;
  used: number;
  limit: number;
  resets_at: string;
}

function formatWait(resetsAt: string): string {
  const ms = new Date(resetsAt).getTime() - Date.now();
  const hours = Math.floor(ms / 3_600_000);
  const minutes = Math.max(1, Math.ceil((ms % 3_600_000) / 60_000));
  return hours > 0 ? `${hours}h ${minutes}m` : `${minutes} minutes`;
}

/**
 * Use one unit of the caller's daily quota.
 * Returns null when the request may proceed, or a ready-to-send
 * error response (429 over quota, 503 if the quota can't be checked).
 *
 * Fails closed: if the quota check itself errors, the AI call is
 * blocked rather than allowed through unmetered.
 */
export async function consumeDailyQuota(
  supabase: SupabaseClient,
  kind: QuotaKind
): Promise<NextResponse | null> {
  const limit = getLimit(kind);

  const { data, error } = await supabase.rpc("consume_ai_quota", {
    p_kind: kind,
    p_limit: limit,
  });

  if (error || !data) {
    console.error("[quota] consume_ai_quota failed:", error?.message ?? "no data");
    return NextResponse.json(
      {
        error:
          "We couldn't start this review right now. Please try again in a few minutes.",
      },
      { status: 503 }
    );
  }

  const result = data as QuotaResult;
  if (result.allowed) return null;

  const what = kind === "analysis" ? "reviews" : "source checks";
  const retryAfterSec = Math.max(
    60,
    Math.ceil((new Date(result.resets_at).getTime() - Date.now()) / 1000)
  );

  return NextResponse.json(
    {
      error: `You've used all ${result.limit} ${what} for today. Take this time to work through your current feedback — you can run another in ${formatWait(result.resets_at)}.`,
    },
    { status: 429, headers: { "Retry-After": String(retryAfterSec) } }
  );
}
