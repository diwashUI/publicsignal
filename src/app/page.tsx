const SEED_FACTS = [
  {
    company: "Linear",
    url: "https://linear.app/pricing",
    facts: [
      "Free plan: $0, unlimited members, 2 teams, 250 issues.",
      "Basic: $10 per user per month, billed yearly.",
      "Business: $16 per user per month, billed yearly.",
    ],
  },
  {
    company: "Notion",
    url: "https://www.notion.com/pricing",
    facts: [
      "Free plan: $0.",
      "Plus: $10 per seat per month.",
      "Business: $20 per seat per month.",
    ],
  },
  {
    company: "Figma",
    url: "https://www.figma.com/pricing/",
    facts: [
      "Dev seat: $12 per month.",
      "Collab seat: $3 per month on one plan, $5 per month on another.",
    ],
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-zinc-900 antialiased">
      <header className="border-b border-zinc-100">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <span className="text-lg font-semibold tracking-tight">PublicSignal</span>
          <nav className="flex items-center gap-6 text-sm text-zinc-600">
            <a href="#how" className="hover:text-zinc-900">How it works</a>
            <a href="#sample" className="hover:text-zinc-900">Sample brief</a>
            <a href="#pricing" className="hover:text-zinc-900">Pricing</a>
            <a href="#evals" className="hover:text-zinc-900">Evals</a>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-6">
        <section className="py-20 sm:py-28">
          <p className="mb-4 inline-block rounded-full bg-zinc-100 px-3 py-1 text-xs font-medium text-zinc-700">
            Day 1 build, early prototype
          </p>
          <h1 className="max-w-2xl text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
            Know what your competitors changed, and what to do about it.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-zinc-600">
            PublicSignal watches your competitors public pricing, changelog,
            docs, and blog pages. When something changes, an agent classifies
            it, pulls the exact before and after passages, and writes a cited
            weekly brief plus a battlecard. No screenshots to squint at. No
            alerts without an answer.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#sample"
              className="rounded-full bg-zinc-900 px-5 py-3 text-sm font-medium text-white hover:bg-zinc-700"
            >
              See a sample brief
            </a>
            <a
              href="#how"
              className="rounded-full border border-zinc-200 px-5 py-3 text-sm font-medium hover:border-zinc-400"
            >
              How it works
            </a>
          </div>
          <p className="mt-6 text-sm text-zinc-500">
            Public data only. No logins, no paywalls, no private data.
          </p>
        </section>

        <section id="how" className="border-t border-zinc-100 py-16">
          <h2 className="text-2xl font-semibold tracking-tight">How it works</h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-3">
            <div className="rounded-2xl border border-zinc-100 bg-zinc-50 p-6">
              <p className="text-sm font-medium text-zinc-500">Step 1</p>
              <h3 className="mt-2 font-semibold">Add competitors</h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                Add 3 to 5 competitors and their public URLs: pricing,
                changelog, docs, blog, careers page.
              </p>
            </div>
            <div className="rounded-2xl border border-zinc-100 bg-zinc-50 p-6">
              <p className="text-sm font-medium text-zinc-500">Step 2</p>
              <h3 className="mt-2 font-semibold">Agent watches and diffs</h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                The agent crawls daily, diffs the text, and classifies each
                change: pricing change, feature launch, positioning shift,
                hiring signal, or noise. Unchanged pages cost no AI calls.
              </p>
            </div>
            <div className="rounded-2xl border border-zinc-100 bg-zinc-50 p-6">
              <p className="text-sm font-medium text-zinc-500">Step 3</p>
              <h3 className="mt-2 font-semibold">Cited brief and battlecard</h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                You get a weekly brief and a battlecard: what changed, why it
                matters, what to say and do. Every claim links to the exact
                passage, URL, and timestamp.
              </p>
            </div>
          </div>
        </section>

        <section id="sample" className="border-t border-zinc-100 py-16">
          <h2 className="text-2xl font-semibold tracking-tight">Sample brief</h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-zinc-600">
            Built from real snapshots fetched on Dec 3, 2026, from the
            competitors public pricing pages. These are the facts the agent
            starts from. The change below is an example of the format, not a
            real change.
          </p>
          <div className="mt-8 grid gap-6 lg:grid-cols-3">
            {SEED_FACTS.map((c) => (
              <div key={c.company} className="rounded-2xl border border-zinc-100 p-6">
                <h3 className="font-semibold">{c.company} pricing</h3>
                <a
                  href={c.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-zinc-500 underline hover:text-zinc-900"
                >
                  {c.url}
                </a>
                <ul className="mt-4 space-y-2 text-sm leading-relaxed text-zinc-600">
                  {c.facts.map((f) => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>
                <p className="mt-4 text-xs text-zinc-400">Fetched Dec 3, 2026</p>
              </div>
            ))}
          </div>
          <div className="mt-6 rounded-2xl border border-zinc-100 bg-zinc-50 p-6">
            <p className="text-xs font-medium uppercase tracking-wide text-zinc-500">
              Example brief format
            </p>
            <h3 className="mt-2 font-semibold">
              Linear raised Basic from $10 to $12 per user per month
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-zinc-600">
              Classification: pricing change. Why it matters: a 20 percent
              rise on the entry paid tier changes the comparison against your
              own entry tier. Suggested response: update your pricing page
              comparison and prepare an answer for prospects who ask.
            </p>
            <p className="mt-3 text-xs text-zinc-500">
              Citation: linear.app/pricing, fetched Dec 3, 2026. This is a
              format example. No such change was observed.
            </p>
          </div>
        </section>

        <section className="border-t border-zinc-100 py-16">
          <h2 className="text-2xl font-semibold tracking-tight">
            Why not just use a change monitor?
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-zinc-600">
            Change monitors detect that a page changed and now add an AI
            summary. That is useful, and it is not the product. PublicSignal
            adds the layer monitors do not ship: a battlecard that says what
            to do, cited before and after passages you can check, and
            questions you can ask over the whole competitor corpus.
          </p>
          <div className="mt-8 overflow-x-auto">
            <table className="w-full min-w-[560px] text-left text-sm">
              <thead>
                <tr className="border-b border-zinc-200 text-zinc-500">
                  <th className="py-3 pr-4 font-medium">Tool</th>
                  <th className="py-3 pr-4 font-medium">Detects changes</th>
                  <th className="py-3 pr-4 font-medium">AI summary</th>
                  <th className="py-3 pr-4 font-medium">Battlecards</th>
                  <th className="py-3 font-medium">Price</th>
                </tr>
              </thead>
              <tbody className="text-zinc-700">
                <tr className="border-b border-zinc-100">
                  <td className="py-3 pr-4 font-medium">PublicSignal</td>
                  <td className="py-3 pr-4">Yes</td>
                  <td className="py-3 pr-4">Yes, cited</td>
                  <td className="py-3 pr-4">Yes</td>
                  <td className="py-3">$49/mo planned</td>
                </tr>
                <tr className="border-b border-zinc-100">
                  <td className="py-3 pr-4 font-medium">Visualping</td>
                  <td className="py-3 pr-4">Yes</td>
                  <td className="py-3 pr-4">Yes</td>
                  <td className="py-3 pr-4">No</td>
                  <td className="py-3">$10/mo, free plan</td>
                </tr>
                <tr className="border-b border-zinc-100">
                  <td className="py-3 pr-4 font-medium">Hexowatch</td>
                  <td className="py-3 pr-4">Yes</td>
                  <td className="py-3 pr-4">Limited</td>
                  <td className="py-3 pr-4">No</td>
                  <td className="py-3">From $29/mo</td>
                </tr>
                <tr>
                  <td className="py-3 pr-4 font-medium">Klue / Crayon</td>
                  <td className="py-3 pr-4">Yes</td>
                  <td className="py-3 pr-4">Yes</td>
                  <td className="py-3 pr-4">Yes</td>
                  <td className="py-3">$15,000-30,000/yr</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-xs text-zinc-500">
            Prices checked Dec 3, 2026. Visualping and Hexowatch prices are
            from their public pricing pages. Klue and Crayon are sales-led,
            the range is the published market median.
          </p>
        </section>

        <section id="pricing" className="border-t border-zinc-100 py-16">
          <h2 className="text-2xl font-semibold tracking-tight">Pricing</h2>
          <p className="mt-3 text-sm text-zinc-600">
            Planned pricing. No payments yet, the product is in early build.
          </p>
          <div className="mt-8 grid gap-6 sm:grid-cols-3">
            <div className="rounded-2xl border border-zinc-100 p-6">
              <h3 className="font-semibold">Free</h3>
              <p className="mt-1 text-2xl font-semibold">$0</p>
              <p className="mt-3 text-sm leading-relaxed text-zinc-600">
                1 competitor, weekly brief. Try the cited brief before paying.
              </p>
            </div>
            <div className="rounded-2xl border border-zinc-900 p-6">
              <h3 className="font-semibold">Solo</h3>
              <p className="mt-1 text-2xl font-semibold">$49/mo</p>
              <p className="mt-3 text-sm leading-relaxed text-zinc-600">
                5 competitors, daily checks, battlecards, PDF export.
              </p>
            </div>
            <div className="rounded-2xl border border-zinc-100 p-6">
              <h3 className="font-semibold">Team</h3>
              <p className="mt-1 text-2xl font-semibold">$149/mo</p>
              <p className="mt-3 text-sm leading-relaxed text-zinc-600">
                15 competitors, Slack and email digests, team seats.
              </p>
            </div>
          </div>
        </section>

        <section id="evals" className="border-t border-zinc-100 py-16">
          <h2 className="text-2xl font-semibold tracking-tight">Evals, published</h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-zinc-600">
            A monitoring tool that cannot tell a real price change from a
            cookie banner is worse than no tool. We publish our eval set and
            scores in the repo. Day 1 baseline: a rule-based classifier scored
            6 of 7 on synthetic mutations of real snapshots, and all 6 seed
            pages were unchanged on re-fetch, so the hash gate correctly made
            zero AI calls. Targets for the full eval set: over 95 percent
            citation precision, under 2 percent unsupported claims.
          </p>
          <p className="mt-4 text-sm">
            <a
              href="https://github.com/diwashUI/publicsignal/tree/main/evals"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium underline hover:text-zinc-600"
            >
              Read the eval starter set on GitHub
            </a>
          </p>
        </section>
      </main>

      <footer className="border-t border-zinc-100">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 px-6 py-8 text-sm text-zinc-500">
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
