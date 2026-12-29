// The agent guide must agree with itself: AGENTS.md, llms.txt, llms-full.txt, /agents and the structured data name the
// same six connector tools and the same prices, and none of them brings back claims we took out on 2026-12-29.
// Run: npm test (node --test, no packages).
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { homedir } from "node:os";

const read = (p) => readFileSync(new URL(`../${p}`, import.meta.url), "utf8");

// THE list of the public connector's tools (app.shortlistpass.com/mcp, checked live on 2026-12-29). Every check below
// reads it. When a tool ships (a booking tool, say), add one line here and name it in the guide files.
const TOOLS = [
  "search_businesses",
  "get_business",
  "get_menu",
  "get_trucks_tonight",
  "get_upcoming_events",
  "start_order",
];

const GUIDE = {
  "public/AGENTS.md": read("public/AGENTS.md"),
  "public/llms.txt": read("public/llms.txt"),
  "public/llms-full.txt": read("public/llms-full.txt"),
  "src/app/agents/page.tsx": read("src/app/agents/page.tsx"),
  "src/lib/structuredData.ts": read("src/lib/structuredData.ts"),
};
const FAQ = read("src/lib/faq.ts");
const HOME = read("src/app/(home)/markup.ts");

test("every guide file that lists tools names all six, and no others", () => {
  for (const f of ["public/AGENTS.md", "public/llms.txt", "public/llms-full.txt", "src/app/agents/page.tsx"]) {
    for (const t of TOOLS) assert.ok(GUIDE[f].includes(t), `${f} is missing the tool ${t}`);
    const named = new Set(GUIDE[f].match(/\b(?:search|get|start|book|check|list|find)_[a-z_]+\b/g) ?? []);
    for (const n of named) if (/^(get_|search_|start_|book_)/.test(n)) assert.ok(TOOLS.includes(n), `${f} names a tool that doesn't exist: ${n}`);
  }
});

test("the prices agree: Free $0, Verified $50, Communications $30, HOAs free", () => {
  for (const f of ["public/AGENTS.md", "public/llms.txt", "public/llms-full.txt", "src/app/agents/page.tsx"]) {
    const s = GUIDE[f];
    assert.match(s, /Free[^\n]{0,20}\$0/, `${f}: Free $0`);
    assert.match(s, /Verified[^\n]{0,20}\$50/, `${f}: Verified $50`);
    assert.match(s, /Communications[^\n]{0,20}\$30/, `${f}: Communications $30`);
    assert.match(s, /HOAs[^\n]{0,10}free/, `${f}: HOAs free`);
    assert.doesNotMatch(s, /\$(?:25|29|39|49|99)\b(?![^\n]*(?:house|rental|Stay))/, `${f}: a price that isn't one of ours`);
  }
  const sd = GUIDE["src/lib/structuredData.ts"];
  for (const [name, price] of [["Free", "0"], ["Verified", "50"], ["Communications", "30"], ["Shorty for HOAs", "0"]])
    assert.match(sd, new RegExp(`name: "${name}", price: "${price}"`), `structuredData: ${name} ${price}`);
  assert.match(FAQ, /Free is \$0/);
  assert.match(FAQ, /Verified is \$50 a month/);
  assert.match(FAQ, /Communications is \$30 a month/);
  for (const p of ["$0", "$50", "$30"]) assert.ok(HOME.includes(p), `home pricing is missing ${p}`);
});

test("no claim we took out comes back", () => {
  const banned = [/\bMuse\b/, /next day or two/i, /green ticket/i, /order and book (?:for|on behalf|through)/i, /order or book (?:through|for)/i, /Admin MCP/];
  for (const [f, s] of Object.entries(GUIDE)) for (const b of banned) assert.doesNotMatch(s, b, `${f} says ${b}`);
});

// Booking wording has to stay true before and after a booking tool ships: no "cannot book", "not yet" or "coming soon".
const BOOKING_RULE = "Booking: your live tool list is the source of truth.";
test("booking wording works today and after a booking tool ships", () => {
  for (const [f, s] of Object.entries({ ...GUIDE, "src/lib/faq.ts": FAQ })) {
    for (const b of [/(?:cannot|can't|can not|unable to) book/i, /\bnot yet\b/i, /coming soon/i, /no booking (?:tool|here)/i])
      assert.doesNotMatch(s, b, `${f} says ${b}`);
  }
  for (const f of ["public/AGENTS.md", "public/llms.txt", "public/llms-full.txt", "src/lib/structuredData.ts"])
    assert.ok(GUIDE[f].includes(BOOKING_RULE), `${f} is missing the booking rule`);
  assert.ok(GUIDE["src/app/agents/page.tsx"].includes(BOOKING_RULE.replace("'", "&rsquo;")), "/agents is missing the booking rule");
  assert.match(FAQ, /Can people book me from ChatGPT or Claude\?/);
});

// When the app repo sits next to this one (Marc's machine), also check the tool list against its MCP route.
const APP_MCP = `${homedir()}/dev/loyalty-pwa/app/mcp/route.ts`;
test("the tool list matches loyalty-pwa's MCP route", { skip: !existsSync(APP_MCP) && "loyalty-pwa not found" }, () => {
  const src = readFileSync(APP_MCP, "utf8");
  const registered = [...src.matchAll(/registerTool\(\s*["'`]([a-z_]+)["'`]/g)].map((m) => m[1]);
  assert.ok(registered.length > 0, "could not read the tool names from app/mcp/route.ts");
  assert.deepEqual([...registered].sort(), [...TOOLS].sort());
});

// /smartassistant and /smartassistant/business redirect to / (old price, free trial, sample stats). They stay out of
// every list; /smartassistant/hoa stays in.
test("the old Smart Assistant pages are out of every list and redirect home", () => {
  const OLD = /shortlistpass\.com\/smartassistant(?:\/business)?(?![\w/-])|["'`]\/smartassistant(?:\/business)?["'`]/;
  const lists = {
    "src/app/sitemap.ts": read("src/app/sitemap.ts"),
    "src/components/Nav.tsx": read("src/components/Nav.tsx"),
    ...GUIDE,
  };
  for (const [f, s] of Object.entries(lists)) assert.doesNotMatch(s, OLD, `${f} still lists an old Smart Assistant page`);
  assert.match(lists["src/app/sitemap.ts"], /"\/smartassistant\/hoa"/, "the HOA page must stay in the sitemap");
  const cfg = read("next.config.ts");
  for (const p of ["/smartassistant", "/smartassistant/business"])
    assert.match(cfg, new RegExp(`source: "${p}", destination: "/", permanent: false`), `next.config.ts: ${p} -> / (temporary)`);
});
