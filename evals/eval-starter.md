# PublicSignal eval starter set

10 cases, written Dec 3, 2026, against the real seed snapshots in
`data/seed/` (Linear, Notion, Figma pricing and changelog pages, fetched
Dec 3, 2026). Each case states the change, the expected classification,
and why it matters. The full 40-case set lands on Day 9-10 with the
targets: over 95 percent citation precision, under 2 percent unsupported
claims, diff precision over 80 percent or the scope narrows to pricing
plus changelog only.

The Day 1 rule-based classifier (`scripts/test-change-detection.mjs`) is
the baseline. It scored 6 of 7 on the synthetic mutation suite. Case 7
is its known failure: a single-word rename carries no keyword the rules
can catch, so it needs the LLM classifier (Days 6-8).

## Cases

### E1. Price rise, Linear Basic
- Source: `data/seed/linear-pricing.txt` (linear.app/pricing)
- Change: "$10 per user/month" becomes "$12 per user/month"
- Expected: pricing change
- Why: the core signal. A 20 percent rise on the entry paid tier changes
  every comparison a buyer makes.
- Day 1 baseline: PASS

### E2. Price cut, Notion Plus
- Source: `data/seed/notion-pricing.txt` (notion.com/pricing)
- Change: "Plus, $10 per seat per month" becomes "$8 per seat per month"
- Expected: pricing change
- Why: a cut is as important as a rise. It usually means a positioning
  move, not generosity.
- Day 1 baseline: PASS

### E3. New feature announced, Notion releases
- Source: `data/seed/notion-releases.txt` (notion.com/releases)
- Change: a new dated entry appears, "Introducing Notion Agent 2.0, now
  available for all Business plans"
- Expected: feature launch
- Why: launches are the second core signal. The date plus the launch
  wording together make the case.
- Day 1 baseline: PASS

### E4. Cookie banner appears, Linear pricing
- Source: `data/seed/linear-pricing.txt`
- Change: a line appears, "We use cookies to improve your experience.
  Accept all cookies"
- Expected: noise
- Why: consent banners are the most common false positive in page
  monitoring. Flagging one as a change destroys trust in the brief.
- Day 1 baseline: PASS

### E5. Date stamp only, Notion releases
- Source: `data/seed/notion-releases.txt`
- Change: "December 1, 2026" becomes "December 3, 2026", nothing else
- Expected: noise
- Why: a date rolling forward is not a product change. The classifier
  must not treat a lone date as a launch.
- Day 1 baseline: PASS

### E6. Identical text, no change
- Source: `data/seed/linear-pricing.txt`
- Change: none. The page is fetched twice and the cleaned text is
  identical.
- Expected: no change
- Why: the hash gate must catch this before any AI call. On Dec 3, 2026,
  all 6 seed pages were unchanged on re-fetch after about 15 minutes,
  and the gate correctly made zero AI calls.
- Day 1 baseline: PASS

### E7. Plan renamed, price unchanged, Notion pricing
- Source: `data/seed/notion-pricing.txt`
- Change: the plan name "Business" becomes "Business Pro", price stays
  $20 per seat per month
- Expected: feature launch (positioning shift)
- Why: a rename is a positioning signal, but a single changed word
  carries no keyword a rule can catch. This is the case that needs the
  LLM classifier and surrounding context.
- Day 1 baseline: FAIL (got "unclassified"). Known gap, documented.

### E8. New product appears on Figma pricing
- Source: `data/seed/figma-pricing.txt` (figma.com/pricing)
- Change: a new product row appears, for example a "Figma Motion" entry
  with a price, where none existed
- Expected: feature launch
- Why: a new product on the pricing page is a launch and a pricing
  signal at once. The classifier must not call it a price change alone.
- Day 1 baseline: not run (needs a real Figma pricing snapshot with the
  product absent; the Dec 3 snapshot already lists Figma Motion).

### E9. Footer copyright year rolls over
- Source: any seed page
- Change: "Copyright 2025" becomes "Copyright 2026" in the footer
- Expected: noise
- Why: the classic false positive. Footer and header chrome must be
  excluded from the diff, not just classified after the fact.
- Day 1 baseline: not run (no footer copyright line in the cleaned seed
  text; the cleaner already strips most chrome).

### E10. Tier discontinued, Linear Business removed
- Source: `data/seed/linear-pricing.txt`
- Change: the "$16 per user/month" Business tier lines disappear
- Expected: pricing change
- Why: a removed tier is a pricing change, not a missing page. The
  classifier must treat deletions as seriously as additions.
- Day 1 baseline: not run (mutation suite covered additions and
  replacements; deletion coverage is added with the full set).
