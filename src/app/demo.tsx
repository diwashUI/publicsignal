"use client";

import { useState } from "react";
import {
  COMPETITORS,
  FETCHED_LABEL,
  LAST_CHECK_LABEL,
  type CompetitorId,
} from "./seed-data";

export default function SnapshotDemo() {
  const [active, setActive] = useState<CompetitorId>("linear");
  const c = COMPETITORS.find((x) => x.id === active)!;

  return (
    <div className="overflow-hidden rounded-3xl border border-zinc-200/70 bg-white shadow-sm">
      <div className="flex flex-wrap gap-2 border-b border-zinc-100 p-4">
        {COMPETITORS.map((x) => (
          <button
            key={x.id}
            type="button"
            onClick={() => setActive(x.id)}
            className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
              x.id === active
                ? "bg-zinc-900 text-white"
                : "bg-zinc-100 text-zinc-700 hover:bg-zinc-200"
            }`}
          >
            {x.company}
          </button>
        ))}
        <span className="ml-auto hidden items-center gap-2 rounded-full bg-emerald-50 px-3 py-2 text-xs font-medium text-emerald-700 sm:inline-flex">
          <span className="h-2 w-2 rounded-full bg-emerald-500" />
          No change on last check
        </span>
      </div>

      <div className="grid gap-8 p-6 sm:p-8 lg:grid-cols-2">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-zinc-400">
            Pricing snapshot
          </p>
          <h3 className="mt-2 text-lg font-semibold">{c.company} pricing</h3>
          <a
            href={c.pricingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-zinc-500 underline hover:text-zinc-900"
          >
            {c.pricingUrl}
          </a>
          <ul className="mt-5 space-y-3 text-sm leading-relaxed text-zinc-700">
            {c.pricingFacts.map((f) => (
              <li key={f} className="flex gap-3">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-500" />
                <span>{f}</span>
              </li>
            ))}
          </ul>
          <div className="mt-6 rounded-2xl bg-zinc-50 p-4 text-xs leading-relaxed text-zinc-500">
            <p>
              Page: {c.pricingChars.toLocaleString()} characters,{" "}
              {c.pricingLines.toLocaleString()} lines, SHA-256{" "}
              <span className="font-mono">{c.pricingHash}</span>
            </p>
            <p className="mt-1">Fetched {FETCHED_LABEL}. Changelog page: {c.changelogChars.toLocaleString()} characters.</p>
          </div>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-zinc-400">
            Change detection
          </p>
          <h3 className="mt-2 text-lg font-semibold">What changed since the snapshot</h3>
          <div className="mt-5 rounded-2xl border border-emerald-100 bg-emerald-50/60 p-5">
            <p className="text-sm font-semibold text-emerald-800">Nothing changed.</p>
            <p className="mt-1 text-sm leading-relaxed text-emerald-700/90">
              {c.refetch} Last check {LAST_CHECK_LABEL}. The hash gate caught
              this before any AI call, so this check cost $0.
            </p>
          </div>
          <div className="mt-5">
            <p className="text-xs font-semibold uppercase tracking-widest text-zinc-400">
              Latest {c.changelogLabel.toLowerCase()} entry
            </p>
            <p className="mt-2 text-sm font-semibold">{c.latestEntryTitle}</p>
            <p className="mt-1 text-xs text-zinc-500">{c.latestEntryDate}</p>
            <p className="mt-2 text-sm leading-relaxed text-zinc-600">{c.latestEntryNote}</p>
            <a
              href={c.changelogUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-block text-xs text-zinc-500 underline hover:text-zinc-900"
            >
              {c.changelogUrl}
            </a>
          </div>
        </div>
      </div>

      <p className="border-t border-zinc-100 bg-zinc-50 px-6 py-4 text-xs leading-relaxed text-zinc-500 sm:px-8">
        This demo reads the snapshots saved on {FETCHED_LABEL}. It does not
        crawl live pages. The full crawler, with daily checks and a schedule,
        lands on Days 3 to 5.
      </p>
    </div>
  );
}
