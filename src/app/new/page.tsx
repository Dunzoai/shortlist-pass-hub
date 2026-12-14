import { V7_MARKUP } from "./markup";
import { V7Runner } from "./V7Runner";

// The handoff markup (markup.ts) stays exactly as delivered. This file decides which sections show, in what order,
// and carries the copy edits made since the handoff. Nothing is deleted: a hidden section is still on the page,
// just display:none, so flipping its flag back to true brings it back (same as SHOW_VIDEO always worked).

// Section 2 ("Built for the stuff you're too busy to do.", the video card) is hidden until the real video is ready.
const SHOW_VIDEO = false;
// Trimmed 2026-12-14 to shorten the page. Flip any of these to true to show that section again.
const SHOW_BOSS = false; //  "Run the shop from your app or your favorite AI."
const SHOW_CTRL = false; //  "Hands off, but always in charge."
const SHOW_BUILD = false; // "We build the stuff that brings customers to you."
const SHOW_KEEP = false; //  "Every customer becomes yours to keep."

// Every section, in the order it shows on the page. Hidden ones keep their place in this list.
const SECTIONS: { id: string; show: boolean }[] = [
  { id: "sec-hero", show: true }, //  Hero
  { id: "sec-video", show: SHOW_VIDEO }, // "Built for the stuff you're too busy to do."
  { id: "sec-app", show: true }, //   "Every business gets its own app, with Shorty built in."
  { id: "sec-boss", show: SHOW_BOSS },
  { id: "sec-ctrl", show: SHOW_CTRL },
  { id: "sec-build", show: SHOW_BUILD },
  { id: "sec-keep", show: SHOW_KEEP },
  { id: "sec-reach", show: true }, // "Every customer is yours to bring back."
  { id: "sec-find", show: true }, //  "Customers find you in ChatGPT and Claude too."
  { id: "sec-tips", show: true }, //  "He learns your business and speaks up."
  { id: "sec-close", show: true }, // "One flat price. No meter running." + Hire Shorty
];

// Copy edits since the handoff: [section, exact handoff text, new text]. The build fails if a handoff line is not found.
const COPY: [string, string, string][] = [
  ["sec-reach", "<h2>Then reach exactly the right people.</h2>", "<h2>Every customer is yours to bring back.</h2>"],
  [
    "sec-reach",
    '<p class="sub">Tell Shorty who and what. He finds the right customers, writes the message and waits for your OK.</p>',
    '<p class="sub">Every order, booking and lead lands on your own text and email list, with their OK. Tell Shorty who to reach and he writes the message. You just hit send.</p>',
  ],
  [
    "sec-find",
    "and it lands in your app like any other customer.</p>",
    "and it lands in your app like any other customer. You can run your shop from ChatGPT or Claude too.</p>",
  ],
  [
    "sec-tips",
    "then brings you ideas with the work already done. You just tap yes.</p>",
    "then brings you ideas with the work already done. You just tap yes. Nothing goes out without your OK, unless you tell him it can.</p>",
  ],
];

// The page alternates these two backgrounds down the visible sections, starting with the hero on the first.
const BG = ["#1f2124", "#18191b"];

// Split the handoff markup into its sections. Each starts with its "<!-- ===== section: ... ===== -->" comment.
function splitSections(markup: string): Map<string, string> {
  const parts = markup.split(/(?=<!-- ===== section: )/).filter((p) => p.trim());
  const out = new Map<string, string>();
  for (const p of parts) {
    const id = p.match(/<div id="(sec-[a-z]+)" class="sec">/)?.[1];
    if (!id || out.has(id)) throw new Error("new-home: could not split the markup into sections");
    out.set(id, p);
  }
  if (out.size !== SECTIONS.length || SECTIONS.some((s) => !out.has(s.id)))
    throw new Error("new-home: section list does not match the markup");
  return out;
}

function build() {
  const parts = splitSections(V7_MARKUP);
  for (const [id, from, to] of COPY) {
    const html = parts.get(id)!;
    if (html.split(from).length !== 2) throw new Error(`new-home: copy edit not found exactly once in ${id}: ${from}`);
    parts.set(id, html.replace(from, to));
  }

  const css: string[] = [];
  let n = 0;
  for (const s of SECTIONS) {
    if (!s.show) {
      css.push(`#${s.id}{display:none!important}`);
      continue;
    }
    const bg = BG[n++ % 2];
    css.push(`#${s.id},#${s.id}>section{background:${bg}!important}`);
    // The magnifier lens in the ChatGPT section is painted the section's own color so it reads as a hole in the page.
    if (s.id === "sec-find") css.push(`#sec-find .lens{background:${bg}!important}`);
  }

  return { html: SECTIONS.map((s) => parts.get(s.id)!).join(""), css: css.join("\n") };
}

const PAGE = build();

export default function NewHomeV7Page() {
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: PAGE.css }} />
      <div id="v7" dangerouslySetInnerHTML={{ __html: PAGE.html }} />
      <V7Runner />
    </>
  );
}
