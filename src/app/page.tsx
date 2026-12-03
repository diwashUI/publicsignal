import SnapshotDemo from "./demo";
import {
  COMPETITORS,
  DIFF_EXAMPLE,
  EVAL_CASES,
  EVAL_SCORE,
  FETCHED_LABEL,
  LAST_CHECK_LABEL,
  SAMPLE_BRIEF,
} from "./seed-data";

function Eyebrow({ children }: { children: string }) {
  return (
    <p className="text-xs font-semibold uppercase tracking-widest text-amber-700">
      {children}
    </p>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen bg-[#fafaf7] text-zinc-900 antialiased">
      <header className="sticky top-0 z-10 border-b border-zinc-200/60 bg-[#fafaf7]/85 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <a href="#" className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-amber-500 text-sm font-bold text-white">
              P
            </span>
            <span className="text-lg font-semibold tracking-tight">PublicSignal</span>
          </a>
          <nav className="hidden items-center gap-7 text-sm text-zinc-600 sm:flex">
            <a href="#demo" className="hover:text-zinc-900">Live demo</a>
            <a href="#sample" className="hover:text-zinc-900">Sample brief</a>
            <a href="#evals" className="hover:text-zinc-900">Evals</a>
            <a href="#pricing" className="hover:text-zinc-900">Pricing</a>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6">
        {/* Hero */}
        <section className="grid items-center gap-12 py-20 sm:py-24 lg:grid-cols-2">
          <div>
            <p className="inline-block rounded-full bg-amber-100/80 px-3 py-1 text-xs font-medium text-amber-800">
              Day 1 build, early prototype
            </p>
            <h1 className="mt-6 text-4xl font-semibold leading-[1.1] tracking-tight sm:text-5xl lg:text-[3.4rem]">
              Know what your competitors changed, and what to do about it.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-zinc-600">
              PublicSignal watches your competitors public pricing, changelog,
              docs, and blog pages. When something changes, an agent
              classifies it, pulls the exact before and after passages, and
              writes a cited weekly brief plus a battlecard. No screenshots to
              squint at. No alerts without an answer.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <a
                href="#demo"
                className="rounded-full bg-zinc-900 px-6 py-3 text-sm font-medium text-white hover:bg-zinc-700"
              >
                Try the live demo
              </a>
              <a
                href="#sample"
                className="rounded-full border border-zinc-300 bg-white px-6 py-3 text-sm font-medium hover:border-zinc-500"
              >
                See a sample brief
              </a>
            </div>
            <p className="mt-6 text-sm text-zinc-500">
              Public data only. No logins, no paywalls, no private data.
            </p>
          </div>

          <div className="rounded-3xl border border-zinc-200/70 bg-white p-7 shadow-sm sm:p-8">
            <div className="flex items-center justify-between">
              <p className="text-xs font-semibold uppercase tracking-widest text-zinc-400">
                Last check
              </p>
              <span className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700">
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                All quiet
              </span>
            </div>
            <p className="mt-3 text-3xl font-semibold tracking-tight">
              6 pages watched, 0 changed
            </p>
            <p className="mt-2 text-sm leading-relaxed text-zinc-600">
              Last check {LAST_CHECK_LABEL}. Unchanged pages cost no AI calls,
              so a quiet day costs $0.
            </p>
            <div className="mt-6 space-y-3">
              {COMPETITORS.map((c) => (
                <div
                  key={c.id}
                  className="flex items-center justify-between rounded-2xl bg-zinc-50 px-4 py-3 text-sm"
                >
                  <span className="font-medium">{c.company}</span>
                  <span className="text-zinc-500">pricing + changelog</span>
                  <span className="font-medium text-emerald-700">No change</span>
                </div>
              ))}
            </div>
            <div className="mt-6 grid grid-cols-2 gap-3 text-center">
              <div className="rounded-2xl bg-amber-50/70 px-4 py-4">
                <p className="text-2xl font-semibold text-amber-800">{EVAL_SCORE}</p>
                <p className="mt-1 text-xs leading-relaxed text-amber-700/80">
                  classifier correct on the test suite
                </p>
              </div>
              <div className="rounded-2xl bg-zinc-50 px-4 py-4">
                <p className="text-2xl font-semibold">0 AI calls</p>
                <p className="mt-1 text-xs leading-relaxed text-zinc-500">
                  on the last check, thanks to the hash gate
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* How it works */}
        <section id="how" className="border-t border-zinc-200/60 py-20 sm:py-24">
          <Eyebrow>How it works</Eyebrow>
          <h2 className="mt-3 max-w-xl text-3xl font-semibold tracking-tight">
            Three steps, no dashboards to babysit.
          </h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-3">
            <div className="rounded-3xl border border-zinc-200/70 bg-white p-7 shadow-sm">
              <p className="flex h-9 w-9 items-center justify-center rounded-full bg-amber-100 text-sm font-semibold text-amber-800">
                1
              </p>
              <h3 className="mt-5 text-lg font-semibold">Add competitors</h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                Add 3 to 5 competitors and their public URLs: pricing,
                changelog, docs, blog, careers page.
              </p>
            </div>
            <div className="rounded-3xl border border-zinc-200/70 bg-white p-7 shadow-sm">
              <p className="flex h-9 w-9 items-center justify-center rounded-full bg-amber-100 text-sm font-semibold text-amber-800">
                2
              </p>
              <h3 className="mt-5 text-lg font-semibold">Agent watches and diffs</h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                The agent crawls daily, diffs the text, and classifies each
                change: pricing change, feature launch, positioning shift,
                hiring signal, or noise. Unchanged pages cost no AI calls.
              </p>
            </div>
            <div className="rounded-3xl border border-zinc-200/70 bg-white p-7 shadow-sm">
              <p className="flex h-9 w-9 items-center justify-center rounded-full bg-amber-100 text-sm font-semibold text-amber-800">
                3
              </p>
              <h3 className="mt-5 text-lg font-semibold">Cited brief and battlecard</h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                You get a weekly brief and a battlecard: what changed, why it
                matters, what to say and do. Every claim links to the exact
                passage, URL, and timestamp.
              </p>
            </div>
          </div>
        </section>

        {/* Interactive demo */}
        <section id="demo" className="border-t border-zinc-200/60 py-20 sm:py-24">
          <Eyebrow>Live demo</Eyebrow>
          <h2 className="mt-3 max-w-xl text-3xl font-semibold tracking-tight">
            Pick a competitor. See its real snapshot.
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-zinc-600">
            These are the actual pages we fetched on {FETCHED_LABEL}, Linear,
            Notion, and Figma. Pick one to see its pricing, its latest
            changelog entry, and what the change detector found.
          </p>
          <div className="mt-10">
            <SnapshotDemo />
          </div>
        </section>

        {/* Sample brief */}
        <section id="sample" className="border-t border-zinc-200/60 py-20 sm:py-24">
          <Eyebrow>Sample brief</Eyebrow>
          <h2 className="mt-3 max-w-xl text-3xl font-semibold tracking-tight">
            This is what a brief looks like.
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-zinc-600">
            Built from test case E1 in our published eval set. The before
            lines are real lines from the Linear pricing snapshot. Linear did
            not actually raise this price. The brief shows what the agent
            writes when it catches a real change.
          </p>

          <div className="mt-10 overflow-hidden rounded-3xl border border-zinc-200/70 bg-white shadow-sm">
            <div className="border-b border-zinc-100 px-7 py-6 sm:px-9">
              <div className="flex flex-wrap items-center gap-3">
                <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-800">
                  {SAMPLE_BRIEF.classification}
                </span>
                <span className="text-xs text-zinc-500">Weekly brief, week of Dec 3, 2026</span>
              </div>
              <h3 className="mt-4 text-xl font-semibold leading-snug sm:text-2xl">
                {SAMPLE_BRIEF.title}
              </h3>
            </div>

            <div className="grid gap-6 px-7 py-7 sm:grid-cols-2 sm:px-9">
              <div className="rounded-2xl bg-red-50/70 p-5">
                <p className="text-xs font-semibold uppercase tracking-widest text-red-700">
                  Before
                </p>
                <div className="mt-3 space-y-1 font-mono text-sm text-zinc-700">
                  {SAMPLE_BRIEF.beforeLines.map((l) => (
                    <p key={l}>{l}</p>
                  ))}
                </div>
              </div>
              <div className="rounded-2xl bg-emerald-50/70 p-5">
                <p className="text-xs font-semibold uppercase tracking-widest text-emerald-700">
                  After
                </p>
                <div className="mt-3 space-y-1 font-mono text-sm text-zinc-700">
                  {SAMPLE_BRIEF.afterLines.map((l) => (
                    <p key={l}>{l}</p>
                  ))}
                </div>
              </div>
            </div>

            <div className="px-7 pb-7 sm:px-9">
              <p className="text-sm leading-relaxed text-zinc-600">
                <span className="font-semibold text-zinc-900">Why it matters. </span>
                {SAMPLE_BRIEF.whyItMatters}
              </p>
              <div className="mt-6 rounded-2xl bg-amber-50/70 p-6">
                <p className="text-xs font-semibold uppercase tracking-widest text-amber-800">
                  Battlecard
                </p>
                <p className="mt-3 text-sm leading-relaxed text-zinc-700">
                  <span className="font-semibold">What to say. </span>
                  {SAMPLE_BRIEF.say}
                </p>
                <p className="mt-4 text-sm font-semibold">What to do.</p>
                <ul className="mt-2 space-y-2 text-sm leading-relaxed text-zinc-700">
                  {SAMPLE_BRIEF.doList.map((d) => (
                    <li key={d} className="flex gap-3">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-500" />
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <p className="mt-5 text-xs leading-relaxed text-zinc-500">
                {SAMPLE_BRIEF.citation}
              </p>
            </div>
          </div>
        </section>

        {/* Diff visualization */}
        <section className="border-t border-zinc-200/60 py-20 sm:py-24">
          <Eyebrow>How the diff works</Eyebrow>
          <h2 className="mt-3 max-w-xl text-3xl font-semibold tracking-tight">
            Real changes in green and red. Noise gets ignored.
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-zinc-600">
            These are real outputs from the change detection test run on{" "}
            {FETCHED_LABEL}. The agent diffs the text line by line, then
            classifies what it finds.
          </p>

          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            <div className="overflow-hidden rounded-3xl border border-zinc-200/70 bg-white shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-100 px-6 py-4">
                <p className="text-sm font-semibold">{DIFF_EXAMPLE.m1.title}</p>
                <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-800">
                  {DIFF_EXAMPLE.m1.verdict}
                </span>
              </div>
              <div className="p-6 font-mono text-sm leading-relaxed">
                {DIFF_EXAMPLE.m1.lines.map((l) => (
                  <p
                    key={l.kind + l.text}
                    className={`rounded px-3 py-1.5 ${
                      l.kind === "removed"
                        ? "bg-red-50 text-red-700 line-through"
                        : l.kind === "added"
                          ? "bg-emerald-50 text-emerald-800"
                          : "text-zinc-500"
                    }`}
                  >
                    <span className="mr-3 inline-block w-4 text-center">
                      {l.kind === "removed" ? "-" : l.kind === "added" ? "+" : " "}
                    </span>
                    {l.text}
                  </p>
                ))}
              </div>
              <p className="border-t border-zinc-100 bg-zinc-50 px-6 py-4 text-xs leading-relaxed text-zinc-500">
                {DIFF_EXAMPLE.m1.note}
              </p>
            </div>

            <div className="overflow-hidden rounded-3xl border border-zinc-200/70 bg-white shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-100 px-6 py-4">
                <p className="text-sm font-semibold">{DIFF_EXAMPLE.m4.title}</p>
                <span className="rounded-full bg-zinc-100 px-3 py-1 text-xs font-semibold text-zinc-600">
                  {DIFF_EXAMPLE.m4.verdict}
                </span>
              </div>
              <div className="p-6 font-mono text-sm leading-relaxed">
                {DIFF_EXAMPLE.m4.lines.map((l) => (
                  <p
                    key={l.text}
                    className="rounded bg-zinc-100 px-3 py-1.5 text-zinc-400 line-through"
                  >
                    <span className="mr-3 inline-block w-4 text-center">+</span>
                    {l.text}
                  </p>
                ))}
                <p className="mt-4 text-sm leading-relaxed text-zinc-600">
                  A consent banner is the most common false positive in page
                  monitoring. Flagging one as a change destroys trust in the
                  brief, so the classifier marks it noise and it never reaches
                  you.
                </p>
              </div>
              <p className="border-t border-zinc-100 bg-zinc-50 px-6 py-4 text-xs leading-relaxed text-zinc-500">
                {DIFF_EXAMPLE.m4.note}
              </p>
            </div>
          </div>
        </section>

        {/* Eval dashboard */}
        <section id="evals" className="border-t border-zinc-200/60 py-20 sm:py-24">
          <Eyebrow>Evals, published</Eyebrow>
          <h2 className="mt-3 max-w-xl text-3xl font-semibold tracking-tight">
            We publish the score, including the miss.
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-zinc-600">
            A monitoring tool that cannot tell a real price change from a
            cookie banner is worse than no tool. The Day 1 baseline is a
            rule-based classifier, scored on synthetic mutations of the real
            snapshots. The full 40-case set lands on Days 9 to 10.
          </p>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            <div className="rounded-3xl border border-zinc-200/70 bg-white p-8 text-center shadow-sm">
              <p className="text-6xl font-semibold tracking-tight text-amber-700">
                {EVAL_SCORE}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-zinc-600">
                correct on the mutation suite, run {FETCHED_LABEL}
              </p>
              <p className="mt-6 rounded-2xl bg-zinc-50 px-4 py-3 text-xs leading-relaxed text-zinc-500">
                Targets for the full set: over 95 percent citation precision,
                under 2 percent unsupported claims.
              </p>
            </div>

            <div className="overflow-hidden rounded-3xl border border-zinc-200/70 bg-white shadow-sm lg:col-span-2">
              <div className="divide-y divide-zinc-100">
                {EVAL_CASES.map((c) => (
                  <div key={c.id} className="flex flex-wrap items-center gap-3 px-6 py-3.5 text-sm">
                    <span className="w-8 font-mono text-xs text-zinc-400">{c.id}</span>
                    <span className="flex-1 font-medium">{c.name}</span>
                    <span className="hidden text-zinc-500 sm:inline">
                      expected {c.expected.toLowerCase()}
                    </span>
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${
                        c.pass
                          ? "bg-emerald-50 text-emerald-700"
                          : "bg-amber-100 text-amber-800"
                      }`}
                    >
                      {c.pass ? "PASS" : "FAIL"}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-6 rounded-3xl border border-amber-200/70 bg-amber-50/70 p-7 shadow-sm">
            <p className="text-sm font-semibold text-amber-900">
              The one miss, stated plainly.
            </p>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-amber-900/80">
              Case M7: Notion renames the Business plan to Business Pro, price
              stays $20. The rule-based classifier got unclassified, because a
              single renamed word carries no keyword a rule can catch. This is
              the case the LLM classifier is for, on Days 6 to 8. We would
              rather show the miss than hide it.
            </p>
            <p className="mt-4 text-sm">
              <a
                href="https://github.com/diwashUI/publicsignal/tree/main/evals"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-amber-900 underline hover:text-amber-700"
              >
                Read the full eval starter set on GitHub
              </a>
            </p>
          </div>
        </section>

        {/* Comparison */}
        <section className="border-t border-zinc-200/60 py-20 sm:py-24">
          <Eyebrow>Why not just use a change monitor?</Eyebrow>
          <h2 className="mt-3 max-w-xl text-3xl font-semibold tracking-tight">
            Monitors detect. PublicSignal explains.
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-zinc-600">
            Change monitors detect that a page changed and now add an AI
            summary. That is useful, and it is not the product. PublicSignal
            adds the layer monitors do not ship: a battlecard that says what
            to do, cited before and after passages you can check, and
            questions you can ask over the whole competitor corpus.
          </p>
          <div className="mt-10 overflow-hidden rounded-3xl border border-zinc-200/70 bg-white shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-left text-sm">
                <thead>
                  <tr className="border-b border-zinc-200 text-zinc-500">
                    <th className="px-6 py-4 font-medium">Tool</th>
                    <th className="px-6 py-4 font-medium">Detects changes</th>
                    <th className="px-6 py-4 font-medium">AI summary</th>
                    <th className="px-6 py-4 font-medium">Battlecards</th>
                    <th className="px-6 py-4 font-medium">Price</th>
                  </tr>
                </thead>
                <tbody className="text-zinc-700">
                  <tr className="border-b border-zinc-100 bg-amber-50/50">
                    <td className="px-6 py-4 font-semibold">PublicSignal</td>
                    <td className="px-6 py-4">Yes</td>
                    <td className="px-6 py-4">Yes, cited</td>
                    <td className="px-6 py-4">Yes</td>
                    <td className="px-6 py-4">$49/mo planned</td>
                  </tr>
                  <tr className="border-b border-zinc-100">
                    <td className="px-6 py-4 font-medium">Visualping</td>
                    <td className="px-6 py-4">Yes</td>
                    <td className="px-6 py-4">Yes</td>
                    <td className="px-6 py-4">No</td>
                    <td className="px-6 py-4">$10/mo, free plan</td>
                  </tr>
                  <tr className="border-b border-zinc-100">
                    <td className="px-6 py-4 font-medium">Hexowatch</td>
                    <td className="px-6 py-4">Yes</td>
                    <td className="px-6 py-4">Limited</td>
                    <td className="px-6 py-4">No</td>
                    <td className="px-6 py-4">From $29/mo</td>
                  </tr>
                  <tr>
                    <td className="px-6 py-4 font-medium">Klue / Crayon</td>
                    <td className="px-6 py-4">Yes</td>
                    <td className="px-6 py-4">Yes</td>
                    <td className="px-6 py-4">Yes</td>
                    <td className="px-6 py-4">$15,000-30,000/yr</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
          <p className="mt-4 text-xs text-zinc-500">
            Prices checked Dec 3, 2026. Visualping and Hexowatch prices are
            from their public pricing pages. Klue and Crayon are sales-led,
            the range is the published market median.
          </p>
        </section>

        {/* Pricing */}
        <section id="pricing" className="border-t border-zinc-200/60 py-20 sm:py-24">
          <Eyebrow>Pricing</Eyebrow>
          <h2 className="mt-3 max-w-xl text-3xl font-semibold tracking-tight">
            Planned pricing. No payments yet.
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-zinc-600">
            The product is in early build. These are the planned tiers, not a
            checkout.
          </p>
          <div className="mt-10 grid gap-6 sm:grid-cols-3">
            <div className="rounded-3xl border border-zinc-200/70 bg-white p-7 shadow-sm">
              <h3 className="font-semibold">Free</h3>
              <p className="mt-2 text-3xl font-semibold">$0</p>
              <p className="mt-3 text-sm leading-relaxed text-zinc-600">
                1 competitor, weekly brief. Try the cited brief before paying.
              </p>
            </div>
            <div className="rounded-3xl border-2 border-zinc-900 bg-white p-7 shadow-sm">
              <h3 className="font-semibold">Solo</h3>
              <p className="mt-2 text-3xl font-semibold">$49/mo</p>
              <p className="mt-3 text-sm leading-relaxed text-zinc-600">
                5 competitors, daily checks, battlecards, PDF export.
              </p>
            </div>
            <div className="rounded-3xl border border-zinc-200/70 bg-white p-7 shadow-sm">
              <h3 className="font-semibold">Team</h3>
              <p className="mt-2 text-3xl font-semibold">$149/mo</p>
              <p className="mt-3 text-sm leading-relaxed text-zinc-600">
                15 competitors, Slack and email digests, team seats.
              </p>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-zinc-200/60">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-10 text-sm text-zinc-500">
          <span>PublicSignal, early build. Day 1, Dec 3, 2026.</span>
          <span>
            Seed data: public pricing and changelog pages of Linear, Notion,
            and Figma. No accounts, no tracking.
          </span>
        </div>
      </footer>
    </div>
  );
}
