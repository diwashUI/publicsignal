// Day 1 change-detection test for PublicSignal.
// 1. Re-fetches each seed page, hashes cleaned text, diffs against the stored
//    snapshot. Measures real noise over a short interval.
// 2. Runs a synthetic mutation suite on the stored snapshots and scores the
//    rule-based classifier (the Day 1 baseline; the LLM classifier lands Day 6-8).
// Run: node scripts/test-change-detection.mjs

import { createHash } from "node:crypto";
import { mkdir, readFile, writeFile, readdir } from "node:fs/promises";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const SEED_DIR = join(ROOT, "data", "seed");
const SNAP_DIR = join(ROOT, "data", "snapshots");

const UA =
  "Mozilla/5.0 (compatible; PublicSignalBot/0.1; +https://github.com/diwashUI/publicsignal)";

// --- text cleaning (same as fetch-seed.mjs) ---
function cleanText(html) {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<svg[\s\S]*?<\/svg>/gi, " ")
    .replace(/<noscript[\s\S]*?<\/noscript>/gi, " ")
    .replace(/<!--[\s\S]*?-->/g, " ")
    .replace(/<[^>]+>/g, "\n")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .split("\n")
    .map((l) => l.trim())
    .filter((l) => l.length > 0)
    .join("\n")
    .replace(/\n{3,}/g, "\n\n");
}

const sha = (s) => createHash("sha256").update(s).digest("hex");

// --- line diff via LCS (small texts, fine for Day 1) ---
function lineDiff(aLines, bLines) {
  const n = aLines.length;
  const m = bLines.length;
  const dp = Array.from({ length: n + 1 }, () => new Uint32Array(m + 1));
  for (let i = n - 1; i >= 0; i--) {
    for (let j = m - 1; j >= 0; j--) {
      dp[i][j] =
        aLines[i] === bLines[j]
          ? dp[i + 1][j + 1] + 1
          : Math.max(dp[i + 1][j], dp[i][j + 1]);
    }
  }
  const added = [];
  const removed = [];
  let i = 0;
  let j = 0;
  while (i < n && j < m) {
    if (aLines[i] === bLines[j]) {
      i++;
      j++;
    } else if (dp[i + 1][j] >= dp[i][j + 1]) {
      removed.push(aLines[i]);
      i++;
    } else {
      added.push(bLines[j]);
      j++;
    }
  }
  while (i < n) removed.push(aLines[i++]);
  while (j < m) added.push(bLines[j++]);
  return { added, removed };
}

// --- Day 1 rule-based classifier (baseline only) ---
const PRICE_RE = /\$\s?\d+(\.\d{2})?\s*(per user)?\s*(\/|per)?\s*(month|mo|year|seat)?/i;
const NOISE_RE =
  /cookie|consent|we use cookies|subscribe to (our )?newsletter|sign up for (updates|our newsletter)|^\d{1,2}:\d{2}\s*(am|pm)?$/i;
// A line that is only a calendar date, e.g. "December 3, 2026" or "Nov 12, 2026".
const DATE_ONLY_RE =
  /^(january|february|march|april|may|june|july|august|september|october|november|december|jan|feb|mar|apr|jun|jul|aug|sep|oct|nov|dec)\.?\s+\d{1,2},?\s+\d{4}$/i;
const LAUNCH_RE =
  /\b(new|launched|introducing|now available|added|improved|redesigned|beta)\b/i;

function classifyLine(line) {
  if (!line.trim()) return "skip";
  if (NOISE_RE.test(line) || DATE_ONLY_RE.test(line)) return "noise";
  if (PRICE_RE.test(line)) return "pricing change";
  if (LAUNCH_RE.test(line)) return "feature launch";
  return "unclassified";
}

function classifyChange(added, removed) {
  // Noise lines never decide a verdict on their own: if every changed line is
  // noise, the change is noise. Otherwise the strongest non-noise class wins.
  const votes = { "pricing change": 0, "feature launch": 0, unclassified: 0 };
  let noiseOnly = true;
  for (const line of [...added, ...removed]) {
    const c = classifyLine(line);
    if (c === "skip") continue;
    if (c === "noise") continue;
    noiseOnly = false;
    votes[c]++;
  }
  if (noiseOnly) return { votes, top: "noise" };
  const ranked = Object.entries(votes).sort((a, b) => b[1] - a[1]);
  return { votes, top: ranked[0][1] > 0 ? ranked[0][0] : "unclassified" };
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function main() {
  await mkdir(SNAP_DIR, { recursive: true });
  const runAt = new Date().toISOString();
  const report = { run_at: runAt, refetch: [], mutations: [] };

  // Part 1: re-fetch and diff against stored snapshots.
  const metas = (await readdir(SEED_DIR))
    .filter((f) => f.endsWith(".json") && f !== "fetch-run.json")
    .sort();
  for (const metaFile of metas) {
    const meta = JSON.parse(await readFile(join(SEED_DIR, metaFile), "utf8"));
    const storedText = await readFile(join(SEED_DIR, `${meta.slug}.txt`), "utf8");
    let entry = { slug: meta.slug, url: meta.url, stored_sha: meta.sha256_clean_text.slice(0, 12) };
    try {
      const res = await fetch(meta.url, {
        headers: { "User-Agent": UA, Accept: "text/html" },
        signal: AbortSignal.timeout(30000),
      });
      const text = cleanText(await res.text());
      const hash = sha(text);
      const { added, removed } = lineDiff(storedText.split("\n"), text.split("\n"));
      entry = {
        ...entry,
        http_status: res.status,
        new_sha: hash.slice(0, 12),
        changed: hash !== meta.sha256_clean_text,
        lines_added: added.length,
        lines_removed: removed.length,
        sample_added: added.slice(0, 3),
        sample_removed: removed.slice(0, 3),
      };
      console.log(
        `${meta.slug}: ${entry.changed ? "CHANGED" : "unchanged"} (+${added.length}/-${removed.length} lines)`
      );
      if (added.length) console.log("  + " + added.slice(0, 3).join(" | "));
      if (removed.length) console.log("  - " + removed.slice(0, 3).join(" | "));
    } catch (err) {
      entry.error = String(err);
      console.log(`${meta.slug}: ERROR ${String(err)}`);
    }
    report.refetch.push(entry);
    await sleep(1200);
  }

  // Part 2: synthetic mutation suite on stored snapshots.
  const linear = await readFile(join(SEED_DIR, "linear-pricing.txt"), "utf8");
  const notionRel = await readFile(join(SEED_DIR, "notion-releases.txt"), "utf8");
  const notionPri = await readFile(join(SEED_DIR, "notion-pricing.txt"), "utf8");

  const cases = [
    {
      id: "M1",
      name: "price rise on Linear Basic",
      expected: "pricing change",
      before: linear,
      after: linear.replace("$10 per user/month", "$12 per user/month"),
    },
    {
      id: "M2",
      name: "price cut on Notion Plus",
      expected: "pricing change",
      before: notionPri,
      after: notionPri.replace("$10", "$8").replace("$10/mo", "$8/mo"),
    },
    {
      id: "M3",
      name: "new feature line added to releases",
      expected: "feature launch",
      before: notionRel,
      after: notionRel + "\nDecember 3, 2026\nIntroducing Notion Agent 2.0, now available for all Business plans\n",
    },
    {
      id: "M4",
      name: "cookie banner line added",
      expected: "noise",
      before: linear,
      after: linear + "\nWe use cookies to improve your experience. Accept all cookies\n",
    },
    {
      id: "M5",
      name: "date stamp only changes",
      expected: "noise",
      before: notionRel,
      after: notionRel.replace("December 1, 2026", "December 3, 2026"),
    },
    {
      id: "M6",
      name: "identical text, no change",
      expected: "no change",
      before: linear,
      after: linear,
    },
    {
      id: "M7",
      name: "plan renamed, price same",
      expected: "feature launch",
      before: notionPri,
      after: notionPri.replace("Business", "Business Pro"),
    },
  ];

  let correct = 0;
  for (const c of cases) {
    const beforeLines = c.before.split("\n");
    const afterLines = c.after.split("\n");
    const hashGate = sha(c.before) === sha(c.after);
    const { added, removed } = lineDiff(beforeLines, afterLines);
    const cls = hashGate ? { top: "no change", votes: {} } : classifyChange(added, removed);
    const pass = cls.top === c.expected;
    if (pass) correct++;
    report.mutations.push({
      id: c.id,
      name: c.name,
      expected: c.expected,
      got: cls.top,
      lines_added: added.length,
      lines_removed: removed.length,
      pass,
    });
    console.log(
      `${c.id} ${pass ? "PASS" : "FAIL"}: ${c.name} (expected ${c.expected}, got ${cls.top}, +${added.length}/-${removed.length})`
    );
  }
  report.mutation_score = `${correct}/${cases.length}`;
  console.log(`\nMutation suite: ${correct}/${cases.length} correct`);

  await writeFile(join(SNAP_DIR, `change-detection-${runAt.replace(/[:.]/g, "-")}.json`), JSON.stringify(report, null, 2));
  await writeFile(join(SNAP_DIR, "latest.json"), JSON.stringify(report, null, 2));
  console.log("Report saved to data/snapshots/latest.json");
}

main();
