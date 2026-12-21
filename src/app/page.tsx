// ============================================================
// Landing page — "blue pencil, not red pen"
//
// The hero is a student's draft paragraph being marked up the way
// an editor would: circles, carets, wavy underlines and margin
// notes in blue pencil. The rest of the page stays quiet.
// ============================================================

import Link from "next/link";
import { getSupabaseServerClient } from "@/lib/supabase/server";
import { APP_NAME } from "@/lib/constants";
import {
  Caret,
  Circled,
  MarginNote,
  StruckThrough,
  Tick,
  Wavy,
} from "@/components/pencil-marks";

async function getSignedIn(): Promise<boolean> {
  try {
    const supabase = await getSupabaseServerClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();
    return Boolean(user);
  } catch {
    return false;
  }
}

// One row of the draft: the sentence on the left, its note in the margin.
function DraftLine({
  children,
  note,
}: {
  children: React.ReactNode;
  note?: React.ReactNode;
}) {
  return (
    <div className="grid gap-x-6 md:min-h-[4rem] md:grid-cols-[minmax(0,1fr)_10.5rem]">
      <p className="font-serif text-[1.05rem] leading-[2rem] text-ink">{children}</p>
      <div className="pb-8 md:relative md:pb-0">
        <div className="md:absolute md:inset-x-0 md:top-[0.35rem]">{note}</div>
      </div>
    </div>
  );
}

const CHECKS = [
  {
    mark: <Caret />,
    title: "A fact with no source",
    body: "Numbers, dates and findings that a reader would want to look up. You get told where the citation goes and what kind of source fits.",
  },
  {
    mark: (
      <span className="font-serif text-lg">
        <Circled>&ldquo;Studies show&rdquo;</Circled>
      </span>
    ),
    title: "A claim that leans on nobody",
    body: "Phrases like “experts agree” or “research proves” that promise evidence without naming it.",
  },
  {
    mark: (
      <span className="font-serif text-lg">
        <Wavy>close wording</Wavy>
      </span>
    ),
    title: "Wording that sits too close to a source",
    body: "Sentences that follow the original’s phrasing. The note explains how to restate the idea in your own words and still credit it.",
  },
  {
    mark: <span className="font-hand text-2xl leading-none text-brand-600">[ ? ]</span>,
    title: "References that don’t line up",
    body: "In-text citations missing from your reference list, and entries in the list you never cite. Checked exactly, not guessed.",
  },
];

const STEPS = [
  {
    title: "Hand in the draft",
    body: "Paste your text or upload a .docx, .pdf or .txt. Add your reference list if it’s separate.",
  },
  {
    title: "Read the margin",
    body: "Each note quotes the sentence, says what a reader would question, and suggests a fix.",
  },
  {
    title: "Revise and check again",
    body: "Edit the text in place and run it again until the margin is quiet.",
  },
];

export default async function HomePage() {
  const signedIn = await getSignedIn();

  return (
    <div className="min-h-screen bg-desk">
      {/* ── Header ───────────────────────────── */}
      <header className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5 sm:px-8">
        <Link href="/" className="flex items-baseline gap-2 text-ink">
          <span className="font-hand text-2xl leading-none text-brand-600">✎</span>
          <span className="whitespace-nowrap text-[1.05rem] font-bold tracking-tight">{APP_NAME}</span>
        </Link>
        <nav className="flex items-center gap-1 text-sm font-medium">
          {signedIn ? (
            <Link
              href="/dashboard"
              className="whitespace-nowrap rounded-full bg-ink px-4 py-2 text-white transition-colors hover:bg-brand-800"
            >
              Go to your papers
            </Link>
          ) : (
            <>
              <Link href="/login" className="hidden whitespace-nowrap rounded-full px-4 py-2 text-ink/80 hover:text-ink sm:inline-block">
                Sign in
              </Link>
              <Link
                href="/signup"
                className="whitespace-nowrap rounded-full bg-ink px-4 py-2 text-white transition-colors hover:bg-brand-800"
              >
                Start a review
              </Link>
            </>
          )}
        </nav>
      </header>

      <main>
        {/* ── Hero ───────────────────────────── */}
        <section className="mx-auto grid max-w-6xl gap-12 px-5 pb-20 pt-10 sm:px-8 lg:pt-16 xl:grid-cols-[minmax(0,24rem)_minmax(0,1fr)] xl:gap-14">
          <div className="xl:pt-10">
            <h1 className="text-[clamp(2.75rem,5.6vw,4.6rem)] font-extrabold leading-[0.95] tracking-[-0.035em] text-ink">
              Blue pencil,
              <br />
              not red pen.
            </h1>
            <p className="mt-7 max-w-md text-lg leading-relaxed text-ink/75">
              Get your draft back with notes in the margin: where a source is
              missing, where a claim needs evidence, and where your wording
              sits too close to someone else&rsquo;s. Fix it before anyone
              grades it.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3">
              <Link
                href={signedIn ? "/analyze" : "/signup"}
                className="rounded-full bg-brand-600 px-6 py-3 text-[0.95rem] font-semibold text-white transition-colors hover:bg-brand-700"
              >
                Review a draft, free
              </Link>
              {!signedIn && (
                <Link href="/login" className="text-[0.95rem] font-medium text-ink/70 underline-offset-4 hover:text-ink hover:underline">
                  I already have an account
                </Link>
              )}
            </div>
          </div>

          {/* The marked-up draft */}
          <figure className="relative mx-auto w-full max-w-[44rem] xl:max-w-none">
            <div className="ruled-sheet relative -rotate-[0.6deg] rounded-[3px] pb-8 pl-10 pr-5 pt-8 [--margin:1.75rem] sm:pl-16 sm:pr-8 sm:[--margin:3.25rem]">
              <div className="flex h-8 items-end justify-between gap-4 pb-1">
                <span className="font-serif text-sm italic text-ink/55">
                  ENV 210 &middot; Draft 2
                </span>
                <span className="font-hand text-sm text-brand-600/80">reviewed</span>
              </div>

              <DraftLine
                note={
                  <MarginNote delay={0.95}>
                    Source? This needs one &mdash; try IRENA&rsquo;s 2023 report.
                  </MarginNote>
                }
              >
                Renewable energy adoption has grown by 40% worldwide since
                2015.
                <Caret delay={0.6} />
              </DraftLine>

              <DraftLine
                note={
                  <MarginNote delay={2.1}>Which studies? Name one or two.</MarginNote>
                }
              >
                <Circled delay={1.75}>Studies show</Circled> that solar is now the
                cheapest electricity ever produced.
              </DraftLine>

              <DraftLine
                note={
                  <MarginNote delay={3.2}>
                    Very close to Lazard (2023). Say it your way, then cite.
                  </MarginNote>
                }
              >
                <Wavy delay={2.8}>
                  The levelized cost of utility-scale solar fell by 83% over the
                  decade, making it competitive with new gas plants in most
                  markets.
                </Wavy>
              </DraftLine>

              <DraftLine
                note={
                  <span className="flex items-start gap-2">
                    <Tick delay={4.1} className="mt-1 h-4 w-5 shrink-0" />
                    <MarginNote delay={4.4}>Strong point. Keep this.</MarginNote>
                  </span>
                }
              >
                Cheaper power alone will not cut emissions unless grids can store
                it for the hours when the sun is down.
              </DraftLine>
            </div>
            <figcaption className="mt-5 pl-1 text-sm text-ink/55">
              A real kind of review, on a sample paragraph. Every note says what
              to change.
            </figcaption>
          </figure>
        </section>

        {/* ── What it looks for ───────────────── */}
        <section className="border-t border-ink/10 bg-paper">
          <div className="mx-auto grid max-w-6xl gap-12 px-5 py-20 sm:px-8 lg:grid-cols-[0.82fr_1.18fr] lg:gap-10">
            <div>
              <h2 className="text-3xl font-bold leading-tight tracking-tight text-ink sm:text-4xl">
                What gets a mark
              </h2>
              <p className="mt-4 max-w-sm text-ink/70">
                The same things a careful teacher circles. Each mark comes with
                the reason and a fix you can make in a minute.
              </p>
            </div>
            <dl className="divide-y divide-ink/10 border-y border-ink/10">
              {CHECKS.map((c) => (
                <div key={c.title} className="grid gap-3 py-7 sm:grid-cols-[9.5rem_1fr] sm:gap-8">
                  <dt className="flex items-center text-brand-600 sm:justify-center">
                    <span className="inline-flex h-10 items-center">{c.mark}</span>
                  </dt>
                  <dd>
                    <p className="font-semibold text-ink">{c.title}</p>
                    <p className="mt-1.5 max-w-prose leading-relaxed text-ink/70">{c.body}</p>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* ── How a review goes ───────────────── */}
        <section className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
          <h2 className="text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            How a review goes
          </h2>
          <ol className="mt-12 grid gap-10 md:grid-cols-3 md:gap-8">
            {STEPS.map((s, i) => (
              <li key={s.title} className="border-t-2 border-ink pt-5">
                <span className="font-hand text-3xl leading-none text-brand-600">{i + 1}.</span>
                <p className="mt-3 text-lg font-semibold text-ink">{s.title}</p>
                <p className="mt-2 leading-relaxed text-ink/70">{s.body}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* ── What you won't get ──────────────── */}
        <section className="bg-ink text-white">
          <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
            <p className="text-[clamp(1.75rem,4vw,3rem)] font-bold leading-[1.15] tracking-tight">
              No <StruckThrough color="#8eaef6">similarity score</StruckThrough>. No{" "}
              <StruckThrough color="#8eaef6">&ldquo;AI-written&rdquo; verdict</StruckThrough>. No{" "}
              <StruckThrough color="#8eaef6">grade</StruckThrough>.
            </p>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/70">
              A percentage can&rsquo;t tell you what to change. Notes can. This
              is a coaching tool, it can miss things, and it never decides
              whether your work is honest. You do.
            </p>
            <Link
              href={signedIn ? "/analyze" : "/signup"}
              className="mt-10 inline-block rounded-full bg-white px-6 py-3 text-[0.95rem] font-semibold text-ink transition-colors hover:bg-brand-100"
            >
              Review a draft, free
            </Link>
          </div>
        </section>
      </main>

      <footer className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 py-8 text-sm text-ink/60 sm:px-8">
        <span>{APP_NAME}. A student project for better drafts.</span>
        <Link href="/privacy" className="hover:text-ink">
          Privacy
        </Link>
      </footer>
    </div>
  );
}
