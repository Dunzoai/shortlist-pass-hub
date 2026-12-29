import type { MetadataRoute } from "next";

// The public pages of www.shortlistpass.com, each with the date its content last changed (not "now" on every load).
// When a page's content changes, update its date here.
//
// Business pages ({name}.shortlistpass.com) and their events are not listed here: they live on their own hosts and
// https://app.shortlistpass.com/sitemap-index.xml already lists every one of them. (This site's database is a different
// Supabase project with no businesses table, so the old code here always came back empty.)
//
// Kept out on purpose (old, private or test, and marked noindex): /old, /classic, /localist, /smartassistant-v2,
// /smartassistant/hoa/pitch, /dev/*.

const BASE = "https://www.shortlistpass.com";

const PAGES: [path: string, lastModified: string, priority: number][] = [
  ["/", "2026-12-29", 1.0],
  ["/faq", "2026-12-29", 0.8],
  ["/foodtrucks", "2026-10-13", 0.8],
  ["/brands", "2026-11-24", 0.8],
  ["/rentals", "2026-10-19", 0.8],
  ["/agents", "2026-12-29", 0.8],
  ["/smartassistant", "2026-11-25", 0.7],
  ["/smartassistant/business", "2026-03-14", 0.6],
  ["/smartassistant/hoa", "2026-11-25", 0.7],
  ["/social", "2026-01-03", 0.6],
  ["/digital", "2026-01-03", 0.6],
  ["/portfolio", "2026-04-03", 0.5],
  ["/magazine", "2026-04-18", 0.5],
  ["/AGENTS.md", "2026-12-29", 0.5],
  ["/llms.txt", "2026-12-29", 0.4],
  ["/llms-full.txt", "2026-12-29", 0.4],
  ["/rentals.md", "2026-10-19", 0.4],
];

export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES.map(([path, lastModified, priority]) => ({ url: `${BASE}${path}`, lastModified, priority }));
}
