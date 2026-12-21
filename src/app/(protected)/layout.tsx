// ============================================================
// Protected layout — nav bar + session check
// ============================================================

import Link from "next/link";
import { redirect } from "next/navigation";
import { getSupabaseServerClient } from "@/lib/supabase/server";
import { APP_NAME } from "@/lib/constants";
import LogoutButton from "@/components/logout-button";

export default async function ProtectedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = await getSupabaseServerClient();

  let user = null;
  try {
    const result = await supabase.auth.getUser();
    user = result.data.user;
  } catch {
    // Supabase unreachable — redirect to login
    redirect("/login");
  }

  if (!user) {
    redirect("/login");
  }

  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <header className="border-b border-ink/10 bg-desk">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center gap-x-6 gap-y-2 px-4 py-4 sm:px-6">
          <Link href="/dashboard" className="flex items-baseline gap-2 text-ink">
            <span className="font-hand text-xl leading-none text-brand-600">✎</span>
            <span className="text-[1rem] font-bold tracking-tight">{APP_NAME}</span>
          </Link>
          <nav className="order-3 flex w-full items-center gap-5 text-sm font-medium sm:order-none sm:w-auto">
            <Link href="/dashboard" className="text-ink/70 hover:text-ink">
              Your papers
            </Link>
            <Link href="/analyze" className="text-ink/70 hover:text-ink">
              Review a draft
            </Link>
          </nav>
          <div className="ml-auto flex items-center gap-4 text-sm">
            <span className="hidden max-w-[14rem] truncate text-ink/50 md:inline">{user.email}</span>
            <Link href="/privacy" className="text-ink/50 hover:text-ink">
              Privacy
            </Link>
            <LogoutButton />
          </div>
        </div>
      </header>

      {/* Page content */}
      <main className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-14">{children}</main>
    </div>
  );
}
