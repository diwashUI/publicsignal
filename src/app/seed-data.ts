// Real data only. Every fact here comes from the seed snapshots fetched
// Dec 3, 2026 (data/seed/) and the change-detection run report
// (data/snapshots/latest.json). Nothing is invented. If a value is a test
// case, it says so.

export type CompetitorId = "linear" | "notion" | "figma";

export const FETCHED_LABEL = "Dec 3, 2026";
export const LAST_CHECK_LABEL = "Dec 3, 2026, 03:42 UTC";

export interface CompetitorSnapshot {
  id: CompetitorId;
  company: string;
  pricingUrl: string;
  changelogUrl: string;
  changelogLabel: string;
  pricingFacts: string[];
  pricingChars: number;
  pricingLines: number;
  pricingHash: string;
  changelogChars: number;
  latestEntryDate: string;
  latestEntryTitle: string;
  latestEntryNote: string;
  refetch: string;
}

export const COMPETITORS: CompetitorSnapshot[] = [
  {
    id: "linear",
    company: "Linear",
    pricingUrl: "https://linear.app/pricing",
    changelogUrl: "https://linear.app/changelog",
    changelogLabel: "Changelog",
    pricingFacts: [
      "Free plan: $0, unlimited members, 2 teams, 250 issues.",
      "Basic: $10 per user per month, billed yearly.",
      "Business: $16 per user per month, billed yearly.",
    ],
    pricingChars: 5653,
    pricingLines: 444,
    pricingHash: "e10e49e7fff6",
    changelogChars: 68428,
    latestEntryDate: "November 12, 2026",
    latestEntryTitle: "Bring your own key (BYOK)",
    latestEntryNote:
      "Bring your own key to Linear's cloud coding agent and use your existing provider credits.",
    refetch: "Unchanged on re-fetch, 0 lines added, 0 removed.",
  },
  {
    id: "notion",
    company: "Notion",
    pricingUrl: "https://www.notion.com/pricing",
    changelogUrl: "https://www.notion.com/releases",
    changelogLabel: "Releases",
    pricingFacts: [
      "Free plan: $0.",
      "Plus: $10 per seat per month.",
      "Business: $20 per seat per month.",
    ],
    pricingChars: 22844,
    pricingLines: 510,
    pricingHash: "ed45149e498e",
    changelogChars: 19516,
    latestEntryDate: "December 1, 2026",
    latestEntryTitle: "Introducing: Notion Notetaker",
    latestEntryNote:
      "AI note-taking, with the notes landing where the whole team can use them.",
    refetch: "Unchanged on re-fetch, 0 lines added, 0 removed.",
  },
  {
    id: "figma",
    company: "Figma",
    pricingUrl: "https://www.figma.com/pricing/",
    changelogUrl: "https://www.figma.com/release-notes/",
    changelogLabel: "Release notes",
    pricingFacts: [
      "Dev seat: $12 per month.",
      "Collab seat: $3 per month on one plan, $5 per month on another.",
    ],
    pricingChars: 27829,
    pricingLines: 807,
    pricingHash: "9e464106df73",
    changelogChars: 8318,
    latestEntryDate: "December 2, 2026",
    latestEntryTitle: "Manage guest membership by email domain",
    latestEntryNote:
      "Enterprise admins can set guest membership permissions by email domain. New release, Figma Design.",
    refetch: "Unchanged on re-fetch, 0 lines added, 0 removed.",
  },
];

// The sample brief is built from eval case E1 / mutation M1. It is a test
// case from the published eval set, not a change Linear actually made.
// The before lines are real lines from data/seed/linear-pricing.txt.
export const SAMPLE_BRIEF = {
  title: "Linear raised Basic from $10 to $12 per user per month",
  classification: "Pricing change",
  beforeLines: ["Basic", "$10 per user/month", "Billed yearly"],
  afterLines: ["Basic", "$12 per user/month", "Billed yearly"],
  whyItMatters:
    "A 20 percent rise on the entry paid tier changes the comparison against your own entry tier.",
  say: "Linear just raised its entry paid tier by 20 percent. Our entry tier is still priced below it, here is the side by side.",
  doList: [
    "Update your pricing page comparison with the new Linear price.",
    "Prepare a one line answer for prospects who ask why you cost less, or more.",
    "Watch Linear for a follow-up change, a rise this size is often paired with a feature launch.",
  ],
  citation:
    "Source: linear.app/pricing, fetched Dec 3, 2026, 03:41 UTC, SHA-256 e10e49e7fff6. Test case E1 from our published eval set, see evals/eval-starter.md. Linear did not actually raise this price. This brief shows what the agent writes when it catches a real change.",
};

// The diff below is the real output of mutation M1 in the Dec 3 test run:
// 1 line removed, 1 line added, classified as a pricing change.
// The M4 example is the real noise case from the same run.
export const DIFF_EXAMPLE = {
  m1: {
    title: "M1: price rise on Linear Basic",
    verdict: "Pricing change",
    lines: [
      { kind: "context", text: "Basic" },
      { kind: "removed", text: "$10 per user/month" },
      { kind: "added", text: "$12 per user/month" },
      { kind: "context", text: "Billed yearly" },
    ] as { kind: "context" | "removed" | "added"; text: string }[],
    note: "1 line removed, 1 line added. Diff cleaned for display, the changed lines are exact. Full snapshot in data/seed/linear-pricing.txt.",
  },
  m4: {
    title: "M4: cookie banner appears on Linear pricing",
    verdict: "Noise, ignored",
    lines: [
      {
        kind: "added",
        text: "We use cookies to improve your experience. Accept all cookies",
      },
    ] as { kind: "context" | "removed" | "added"; text: string }[],
    note: "A consent banner is the most common false positive in page monitoring. The classifier marks it noise, so it never reaches a brief.",
  },
};

// Mutation suite results from data/snapshots/latest.json, run Dec 3, 2026.
export const EVAL_CASES = [
  { id: "M1", name: "Price rise on Linear Basic", expected: "Pricing change", got: "Pricing change", pass: true },
  { id: "M2", name: "Price cut on Notion Plus", expected: "Pricing change", got: "Pricing change", pass: true },
  { id: "M3", name: "New feature line added to releases", expected: "Feature launch", got: "Feature launch", pass: true },
  { id: "M4", name: "Cookie banner line added", expected: "Noise", got: "Noise", pass: true },
  { id: "M5", name: "Date stamp only changes", expected: "Noise", got: "Noise", pass: true },
  { id: "M6", name: "Identical text, no change", expected: "No change", got: "No change", pass: true },
  { id: "M7", name: "Plan renamed, price same", expected: "Feature launch", got: "Unclassified", pass: false },
];

export const EVAL_SCORE = "6 of 7";
