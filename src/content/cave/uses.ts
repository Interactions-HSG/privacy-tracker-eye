// Cave of the Data — the few words the cave uses.
// -----------------------------------------------------------------------------
// Tracker Eye knows *which* tracker companies a page contacted and what *kind*
// of tracker each domain is (from the bundled tracker list). It does not know
// what a company really does with the data, so each buyer gets a short,
// general phrase for its kind of tracker (see the report for this caveat).

import type { TrackerCategory } from "../../shared/types";

/** Which kind of tracker describes a company best, most telling first. */
const PRIORITY: TrackerCategory[] = [
  "advertising",
  "fingerprinting",
  "social",
  "analytics",
  "cryptomining",
  "essential",
  "content",
  "unknown",
];

/** A short phrase per kind of tracker, shown on the buyer's chip. */
export const SHORT_USE: Record<TrackerCategory, string> = {
  advertising: "ads that follow you",
  fingerprinting: "knows your browser",
  social: "tells your social feed",
  analytics: "counts your clicks",
  cryptomining: "borrows your computer",
  essential: "lets the others in",
  content: "sees every page",
  unknown: "keeps it a secret",
};

/** The most telling kind among a company's trackers. */
export function mainCategory(categories: readonly TrackerCategory[]): TrackerCategory | null {
  return PRIORITY.find((c) => categories.includes(c)) ?? null;
}
