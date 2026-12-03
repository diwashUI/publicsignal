# PublicSignal

AI competitor-intelligence agent for small SaaS companies. Add 3 to 5
competitors and their public URLs (pricing, changelog, docs, blog,
careers page). The agent crawls them, diffs the text, classifies each
change (pricing change, feature launch, positioning shift, hiring
signal, noise), retrieves the exact before and after passages, and
writes a cited weekly brief plus a battlecard (what changed, why it
matters, what to say and do). Every claim links to a URL and a
timestamp. Public data only, no logins, no paywalls, no private data.

## Why this exists

Klue and Crayon sell the same outcome for $15,000 to $30,000 a year,
sales-led. Visualping and Hexowatch detect change for $10 to $29 a
month and now add AI summaries, but they do not explain the change,
rank it, or turn it into a battlecard. The gap is price plus synthesis,
not detection. PublicSignal is the self-serve version: Klue-quality
briefs at $49 a month, with published evals.

## Status: Day 1, Dec 3, 2026

Early prototype. Landing page, real seed data, change-detection test,
eval starter set. No accounts, no auth, no crawler schedule, no AI
calls yet. The build plan is 14 days, about 1 to 2 hours a day.

Landing page upgraded Dec 3 (same day, after feedback that Day 1 was
too blank): interactive snapshot demo for the three seeded competitors,
a sample brief built from eval case E1 (labeled as a test case, Linear
did not actually raise the price), a real green/red diff view from the
M1 and M4 test cases, and a published eval dashboard showing 6 of 7
with the M7 miss stated plainly. All content from real seed data only.

## Day 1 findings (real, measured)

Seed data: 6 public pages fetched live on Dec 3, 2026, from Linear,
Notion, and Figma (pricing plus changelog/releases). Saved in
`data/seed/` as cleaned text with metadata (URL, fetched time, SHA-256).
robots.txt was checked first: none of the three sites disallow
`/pricing`, `/changelog`, or `/releases`.

- All 6 pages fetched with HTTP 200, except Figma `/changelog/`, which
  is a 404. The real Figma changelog is `/release-notes/`. That is a
  small, useful lesson: never assume a changelog URL, verify it.
- Linear pricing is JS-rendered. A static fetch returns 5,653 chars and
  leaks CSS-in-JS text from the number animation component. Notion and
  Figma return full content statically (19k to 28k chars). The crawler
  (Days 3-5) needs a JS-rendered fallback for pages like Linear.
- Re-fetch after about 15 minutes: all 6 pages unchanged, zero differing
  lines. The SHA-256 hash gate works, so an unchanged page costs no AI
  call. That is the whole cost story: most days, most pages do not
  change.
- Synthetic mutation suite (`scripts/test-change-detection.mjs`): the
  rule-based classifier scored 6 of 7. It catches price rises, price
  cuts, feature announcements, cookie banners, date-only changes, and
  identical text. It fails one case: a plan renamed with no price change
  ("Business" to "Business Pro") has no keyword the rules can catch.
  That case needs the LLM classifier (Days 6-8), and it is written up
  as eval case E7.

## Repo layout

- `src/app/` — Next.js 16 App Router landing page.
- `scripts/fetch-seed.mjs` — fetches the 6 seed pages, saves raw HTML,
  cleaned text, and metadata. Run: `npm run fetch:seed`
- `scripts/test-change-detection.mjs` — re-fetches, diffs, and runs the
  synthetic mutation suite. Run: `npm run test:change-detection`
- `data/seed/` — cleaned snapshots plus per-page metadata JSON.
- `data/snapshots/` — change-detection run reports.
- `evals/eval-starter.md` — 10 eval cases against the real seed data.

## Scripts

```bash
npm run dev                  # local dev server
npm run build                # production build
npm run lint                 # eslint
npm run fetch:seed           # re-fetch the 6 seed pages
npm run test:change-detection # re-fetch, diff, run mutation suite
```

## 14-day plan (summary)

- Days 1-2: scope and data model, seed 3 competitors. (This is Day 1.)
- Days 3-5: crawler and RAG. Fetch plus text extraction, JS-rendered
  fallback, hash-diff first, no LLM call if unchanged.
- Days 6-8: agent and citations. Classifier, retriever for top passages
  before and after, writer may only use retrieved passages, each
  sentence with a source. Refuse or flag when evidence is thin.
- Days 9-10: evals, published. 40-case set, targets over 95 percent
  citation precision, under 2 percent unsupported claims, on `/evals`.
- Days 11-12: product and paywall. Auth, add-competitor flow, dashboard,
  battlecard PDF export, Slack and email digest. Paddle, not Stripe
  (Stripe does not accept Nepal-based merchants).
- Days 13-14: SEO and launch. 10 human-reviewed pages, then launch.
- Kill criteria: if diff precision stays under 80 percent after Day 10,
  narrow to pricing plus changelog only and ship that.

## Pricing (planned, not live)

Free: 1 competitor, weekly brief. Solo: $49/mo (5 competitors, daily).
Team: $149/mo (15 competitors, Slack and email, battlecards, PDF
export). Agency: $249/mo.

## Honest limits

- Visualping already ships AI summaries on every plan, including free,
  plus an IMPORTANT flag and weekly reports. PublicSignal has to win on
  battlecards, cited synthesis, and questions over the corpus, not on
  detection alone.
- Scraping is fragile. A site redesign breaks a source, and some pages
  need JS rendering.
- Vercel Hobby is non-commercial. Move to Pro or Cloudflare Pages
  before charging.
- No user data is collected in this prototype. No accounts yet.
