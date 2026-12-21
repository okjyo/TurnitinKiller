import Link from "next/link";

export const metadata = {
  title: "Privacy Policy — Originality Assistant",
};

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-[#f8f6f1] px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-2xl">
        <Link
          href="/"
          className="inline-flex items-center gap-1 text-sm text-brand-600 hover:text-brand-800 mb-8"
        >
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5 8.25 12l7.5-7.5" />
          </svg>
          Back to home
        </Link>

        <h1 className="font-sans tracking-tight text-3xl font-bold text-ink">
          Privacy Policy
        </h1>
        <p className="mt-2 text-sm text-gray-500">
          Last updated: September 28, 2026
        </p>

        <p className="mt-6 text-gray-700 leading-relaxed">
          Originality Assistant (&ldquo;the app,&rdquo; &ldquo;we,&rdquo; &ldquo;us&rdquo;) is an independent student
          project built to help students review their academic writing before submission.
          This policy explains what data we collect and how it is used.
        </p>

        <section className="mt-8">
          <h2 className="font-sans tracking-tight text-xl font-bold text-ink">What we collect</h2>
          <ul className="mt-3 space-y-2 text-gray-700 leading-relaxed list-disc pl-5">
            <li>
              <span className="font-medium">Account information:</span> your email address and password.
              Authentication is handled by Supabase, and we never see or store your raw password.
            </li>
            <li>
              <span className="font-medium">Documents you submit:</span> the text of assignments you paste
              or upload (.docx, .pdf, .txt), plus any bibliography or reference text you provide.
            </li>
            <li>
              <span className="font-medium">Analysis reports:</span> the findings generated from analyzing
              your documents.
            </li>
          </ul>
        </section>

        <section className="mt-8">
          <h2 className="font-sans tracking-tight text-xl font-bold text-ink">How we use it</h2>
          <ul className="mt-3 space-y-2 text-gray-700 leading-relaxed list-disc pl-5">
            <li>
              Your document text is sent to a third-party AI provider (currently Google Gemini) to generate
              the coaching feedback shown in your report. This includes the optional &ldquo;Check
              originality&rdquo; feature, which uses AI analysis of your text.
            </li>
            <li>
              We do not currently send your text to any web search service. If that changes, this
              policy will be updated to say so.
            </li>
            <li>
              We do not sell your data, and we do not use your documents for anything other than
              generating your own analysis reports.
            </li>
          </ul>
        </section>

        <section className="mt-8">
          <h2 className="font-sans tracking-tight text-xl font-bold text-ink">Data storage</h2>
          <ul className="mt-3 space-y-2 text-gray-700 leading-relaxed list-disc pl-5">
            <li>
              Your documents and reports are stored in our database (Supabase) and are only
              accessible from your own account, protected by row-level security.
            </li>
            <li>
              You can delete any document and its report at any time from your dashboard.
            </li>
          </ul>
        </section>

        <section className="mt-8">
          <h2 className="font-sans tracking-tight text-xl font-bold text-ink">Third parties</h2>
          <ul className="mt-3 space-y-2 text-gray-700 leading-relaxed list-disc pl-5">
            <li>Supabase (authentication and database hosting)</li>
            <li>Google Gemini (AI text analysis)</li>
          </ul>
        </section>

        <section className="mt-8">
          <h2 className="font-sans tracking-tight text-xl font-bold text-ink">Limits of this tool</h2>
          <p className="mt-3 text-gray-700 leading-relaxed">
            This app is not affiliated with Turnitin or your school or university. Its checks are
            coaching aids, not official plagiarism or AI-detection results, and they may differ
            from your institution&apos;s own tools.
          </p>
        </section>

        <section className="mt-8">
          <h2 className="font-sans tracking-tight text-xl font-bold text-ink">Contact</h2>
          <p className="mt-3 text-gray-700 leading-relaxed">
            This is an independent project, not a commercial service with a dedicated support
            team. Questions about your data:{" "}
            <a href="mailto:[YOUR EMAIL HERE]" className="text-brand-600 underline hover:text-brand-800">
              [YOUR EMAIL HERE]
            </a>
          </p>
        </section>

        <div className="mt-12 border-t border-gray-200 pt-6">
          <Link href="/" className="text-sm text-brand-600 hover:text-brand-800">
            &larr; Back to Originality Assistant
          </Link>
        </div>
      </div>
    </div>
  );
}