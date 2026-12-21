// ============================================================
// Auth layout — the form sits on a sheet of ruled paper
// ============================================================

import Link from "next/link";
import { APP_NAME } from "@/lib/constants";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <main className="flex min-h-screen flex-col items-center bg-desk px-4 py-10 sm:justify-center">
      <Link href="/" className="mb-8 flex items-baseline gap-2 text-ink">
        <span className="font-hand text-2xl leading-none text-brand-600">✎</span>
        <span className="text-lg font-bold tracking-tight">{APP_NAME}</span>
      </Link>
      <div className="ruled-sheet w-full max-w-md rounded-[3px] px-7 pb-8 pt-8 [--margin:1.25rem] [--rule-color:transparent] sm:px-10">
        {children}
      </div>
    </main>
  );
}
