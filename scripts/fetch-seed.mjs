// Day 1 seed fetcher for PublicSignal.
// Fetches public pricing + changelog pages of 3 seed competitors,
// saves raw HTML, cleaned text, and metadata (URL, fetched_at, sha256).
// Run: node scripts/fetch-seed.mjs
// No API keys. Public pages only. Respects robots.txt (checked Dec 3, 2026:
// /pricing, /changelog and /releases are not disallowed on any of the 3 sites).

import { createHash } from "node:crypto";
import { mkdir, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const RAW_DIR = join(ROOT, "data", "seed", "raw");
const OUT_DIR = join(ROOT, "data", "seed");

const UA =
  "Mozilla/5.0 (compatible; PublicSignalBot/0.1; +https://github.com/diwashUI/publicsignal)";

const PAGES = [
  { slug: "linear-pricing", url: "https://linear.app/pricing" },
  { slug: "linear-changelog", url: "https://linear.app/changelog" },
  { slug: "notion-pricing", url: "https://www.notion.com/pricing" },
  { slug: "notion-releases", url: "https://www.notion.com/releases" },
  { slug: "figma-pricing", url: "https://www.figma.com/pricing/" },
  { slug: "figma-changelog", url: "https://www.figma.com/release-notes/" },
];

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

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function main() {
  await mkdir(RAW_DIR, { recursive: true });
  await mkdir(OUT_DIR, { recursive: true });
  const stamp = new Date().toISOString().replace(/[:.]/g, "-");
  const results = [];

  for (const page of PAGES) {
    const fetchedAt = new Date().toISOString();
    try {
      const res = await fetch(page.url, {
        headers: { "User-Agent": UA, Accept: "text/html" },
        signal: AbortSignal.timeout(30000),
      });
      const html = await res.text();
      const text = cleanText(html);
      const hash = createHash("sha256").update(text).digest("hex");
      const rawPath = join(RAW_DIR, `${page.slug}-${stamp}.html`);
      const textPath = join(OUT_DIR, `${page.slug}.txt`);
      const metaPath = join(OUT_DIR, `${page.slug}.json`);
      await writeFile(rawPath, html);
      await writeFile(textPath, text);
      await writeFile(
        metaPath,
        JSON.stringify(
          {
            slug: page.slug,
            url: page.url,
            fetched_at: fetchedAt,
            http_status: res.status,
            raw_bytes: Buffer.byteLength(html),
            text_lines: text.split("\n").length,
            text_chars: text.length,
            sha256_clean_text: hash,
            raw_file: `data/seed/raw/${page.slug}-${stamp}.html`,
          },
          null,
          2
        )
      );
      results.push({ ...page, status: res.status, chars: text.length, hash: hash.slice(0, 12) });
      console.log(`OK  ${page.slug}  HTTP ${res.status}  ${text.length} chars  sha ${hash.slice(0, 12)}`);
    } catch (err) {
      results.push({ ...page, status: "ERROR", error: String(err) });
      console.log(`ERR ${page.slug}  ${String(err)}`);
    }
    await sleep(1500);
  }

  await writeFile(
    join(OUT_DIR, "fetch-run.json"),
    JSON.stringify({ run_at: stamp, results }, null, 2)
  );
  console.log("Done. See data/seed/fetch-run.json");
}

main();
