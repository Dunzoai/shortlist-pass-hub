import type { Metadata } from "next";
import { V7_MARKUP } from "./markup";
import { V7Runner } from "./V7Runner";
import { ShortyVideo } from "./ShortyVideo";

// The handoff markup (markup.ts) stays exactly as delivered. This file decides which sections show, in what order,
// and carries the copy edits made since the handoff. Nothing is deleted: a hidden section is still on the page,
// just display:none, so flipping its flag back to true brings it back (same as SHOW_VIDEO always worked).

// Section 2 ("Built for the stuff you're too busy to do."): the Shorty launch video (ShortyVideo.tsx), on since 2026-12-14.
const SHOW_VIDEO = true;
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

// Markup added since the handoff, applied the same way: the English/Spanish toggle beside "Sign in" (V7Runner.tsx runs it).
const ADDED: [string, string, string][] = [
  [
    "sec-hero",
    '<a class="signin" href="https://app.shortlistpass.com">Sign in</a>',
    '<span class="v7r"><button type="button" class="v7lang" aria-label="English / Español"><b data-l="en">EN</b><b data-l="es">ES</b></button>' +
      '<a class="signin" href="https://app.shortlistpass.com">Sign in</a></span>',
  ],
];

// The toggle is a pill like "Sign in", with the current language lit in seafoam. It overrides the hero's own
// button rule (the big seafoam Hire Shorty button) property by property.
const TOGGLE_CSS =
  "#sec-hero .v7r{display:flex;align-items:center;gap:8px}" +
  "#sec-hero .v7lang{display:inline-flex;gap:2px;margin:0;background:#2d3034;color:#8f938e;border:0;border-radius:999px;" +
  "padding:3px;font-family:inherit;font-size:13px;font-weight:600;line-height:1;cursor:pointer}" +
  "#sec-hero .v7lang b{padding:7px 10px;border-radius:999px;font-weight:600}" +
  '#v7[data-lang="en"] .v7lang b[data-l="en"],#v7[data-lang="es"] .v7lang b[data-l="es"]{background:#71EEB8;color:#10261c}' +
  // Phones: the brand, toggle and Sign in share one 334px row, so nothing may wrap and the toggle tightens up.
  "#sec-hero .brand,#sec-hero .signin{white-space:nowrap}" +
  "@media (max-width:480px){#sec-hero .v7r{gap:6px}#sec-hero .v7lang{font-size:12px}#sec-hero .v7lang b{padding:7px 8px}}";

// The handoff's placeholder video card (illustration + "Watch his first shift · 0:24") is swapped for the real video's box.
// The card stays in markup.ts untouched; it is just not rendered. ShortyVideo.tsx fills the box.
const VIDEO_CARD_START = '<div class="card">';
const VIDEO_CARD_END = "0:24</a></div>";
const VIDEO_BOX = '<div class="shorty-video" id="shortyVideo"></div>';
// The video box's CSS, word for word from the drop-in package (shorty-video.html).
const SHORTY_VIDEO_CSS =
  ".shorty-video{position:relative;width:100%;max-width:1200px;aspect-ratio:16/9;border-radius:28px;overflow:hidden;" +
  "background:#1C1C1E;isolation:isolate}" +
  "@media (max-width:767px){.shorty-video{aspect-ratio:4/5;max-width:520px;border-radius:24px}}" +
  ".shorty-video video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block}" +
  ".shorty-video .sv-sound{position:absolute;right:16px;bottom:16px;z-index:2;display:flex;align-items:center;gap:8px;" +
  "background:rgba(28,28,30,.72);color:#71EEB8;border:1.5px solid rgba(113,238,184,.5);border-radius:999px;" +
  "padding:9px 16px 9px 12px;font:600 15px system-ui,-apple-system,sans-serif;cursor:pointer;" +
  "backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px)}" +
  ".shorty-video .sv-sound svg{width:20px;height:20px}";

// Play/pause button and seek bar (added after the package, ShortyVideo.tsx), in the same seafoam-on-glass look as
// the sound pill. The button sits bottom-left at the pill's height; the seek bar runs along the bottom, under both.
const SHORTY_CONTROLS_CSS =
  ".shorty-video video{cursor:pointer}" +
  ".shorty-video .sv-play{position:absolute;left:16px;bottom:16px;z-index:2;width:42px;height:42px;padding:0;" +
  "display:flex;align-items:center;justify-content:center;background:rgba(28,28,30,.72);color:#71EEB8;" +
  "border:1.5px solid rgba(113,238,184,.5);border-radius:999px;cursor:pointer;" +
  "backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px)}" +
  ".shorty-video .sv-play svg{width:18px;height:18px}" +
  ".shorty-video .sv-seek{--p:0%;position:absolute;left:24px;right:24px;bottom:0;z-index:1;height:14px;margin:0;" +
  "-webkit-appearance:none;appearance:none;background:transparent;cursor:pointer}" +
  ".shorty-video .sv-seek::-webkit-slider-runnable-track{height:4px;border-radius:999px;" +
  "background:linear-gradient(to right,#71EEB8 var(--p),rgba(255,255,255,.28) var(--p))}" +
  ".shorty-video .sv-seek::-moz-range-track{height:4px;border-radius:999px;" +
  "background:linear-gradient(to right,#71EEB8 var(--p),rgba(255,255,255,.28) var(--p))}" +
  ".shorty-video .sv-seek::-webkit-slider-thumb{-webkit-appearance:none;width:12px;height:12px;margin-top:-4px;" +
  "border-radius:50%;background:#71EEB8;border:0}" +
  ".shorty-video .sv-seek::-moz-range-thumb{width:12px;height:12px;border-radius:50%;background:#71EEB8;border:0}" +
  ".shorty-video .sv-play:focus-visible,.shorty-video .sv-seek:focus-visible{outline:2px solid #71EEB8;outline-offset:2px}";
// Placed like a launch-video page: headline and subline centered above, the video in a big rounded card, up to 1200px
// wide on desktop and nearly full width on phones (16px each side).
const VIDEO_CSS =
  SHORTY_VIDEO_CSS +
  SHORTY_CONTROLS_CSS +
  "#sec-video .wrap{max-width:1200px}#sec-video .shorty-video{margin-top:48px}" +
  "@media (max-width:767px){#sec-video .v7{padding-left:16px;padding-right:16px}#sec-video .shorty-video{margin-top:32px}}";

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
  for (const [id, from, to] of [...COPY, ...ADDED]) {
    const html = parts.get(id)!;
    if (html.split(from).length !== 2) throw new Error(`new-home: copy edit not found exactly once in ${id}: ${from}`);
    parts.set(id, html.replace(from, to));
  }
  const video = parts.get("sec-video")!;
  const a = video.indexOf(VIDEO_CARD_START);
  const b = video.indexOf(VIDEO_CARD_END);
  if (a < 0 || b < a || video.indexOf(VIDEO_CARD_START, a + 1) >= 0 || video.indexOf(VIDEO_CARD_END, b + 1) >= 0)
    throw new Error("new-home: video card not found exactly once in sec-video");
  parts.set("sec-video", video.slice(0, a) + VIDEO_BOX + video.slice(b + VIDEO_CARD_END.length));

  const css: string[] = [TOGGLE_CSS, VIDEO_CSS];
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

// Link previews (iMessage, WhatsApp, Facebook, X) read the HTML once and never see the EN | ES toggle, so the Spanish
// card is served at the Spanish address: /new?lang=es. Everything else gets the English card.
const SITE = "https://www.shortlistpass.com";
const SHARE = {
  en: {
    url: `${SITE}/new`,
    locale: "en_US",
    pageTitle: "Shortlist Pass: hire Shorty, your digital coworker",
    title: "Shorty is your AI employee",
    description: "He answers, books, posts and sells for your small business. Watch the video.",
    image: `${SITE}/og/shorty-og-en.png`,
  },
  es: {
    url: `${SITE}/new?lang=es`,
    locale: "es_US",
    pageTitle: "Shortlist Pass: contrata a Shorty, tu compañero de trabajo digital",
    title: "Shorty es tu empleado con IA",
    description: "Responde, agenda, publica y vende por tu negocio. Mira el video.",
    image: `${SITE}/og/shorty-og-es.png`,
  },
};

export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}): Promise<Metadata> {
  const s = SHARE[(await searchParams).lang === "es" ? "es" : "en"];
  return {
    title: { absolute: s.pageTitle },
    description: s.description,
    openGraph: {
      type: "website",
      url: s.url,
      siteName: "Shortlist Pass",
      locale: s.locale,
      title: s.title,
      description: s.description,
      images: [{ url: s.image, width: 1200, height: 630, alt: s.title }],
    },
    twitter: { card: "summary_large_image", title: s.title, description: s.description, images: [s.image] },
  };
}

export default function NewHomeV7Page() {
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: PAGE.css }} />
      <div id="v7" data-lang="en" dangerouslySetInnerHTML={{ __html: PAGE.html }} />
      <V7Runner />
      <ShortyVideo />
    </>
  );
}
