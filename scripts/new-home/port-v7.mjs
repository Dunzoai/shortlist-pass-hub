// Port shortlist-home-v7/index.html into the hub repo at /new.
// usage: node scripts/new-home/port-v7.mjs <unzipped shortlist-home-v7 folder> .
// Regenerates src/app/new/{markup.ts,new-home.css}, public/new-home/ and public/shorty-kit.js from the handoff.
import fs from "node:fs";
import path from "node:path";

const [, , SRC, REPO] = process.argv;
const html = fs.readFileSync(path.join(SRC, "index.html"), "utf8");
const ASSET = "/new-home/assets/";

// ---- CSS ----
const css = html.match(/<style>([\s\S]*?)<\/style>/)[1];
let cssOut = css
  .replace("html,body{margin:0;padding:0;background:#1f2124}\n", "")
  .replace(".sec{position:relative}", "#v7 .sec{position:relative}")
  .replace(/url\((['"]?)assets\//g, `url($1${ASSET}`);
if (/html,body|^\.sec\{/m.test(cssOut)) throw new Error("unscoped css left");
const header = `/* Home page v7 (handoff shortlist-home-v7/index.html), ported as-is. Every rule is scoped under #sec-<name>.
   Generated from the handoff file: change the design there, not here. */

/* The site's Tailwind reset (preflight, in @layer base) would change box-sizing, margins, img/svg display and more.
   This puts every element of the page back on the browser defaults the handoff file was designed against;
   the design's own rules below are unlayered, so they still win. */
@layer base {
  #v7, #v7 *, #v7 *::before, #v7 *::after { all: revert-layer; }
}
#v7 { display: block; line-height: normal; font-family: initial; color: CanvasText; -webkit-font-smoothing: auto; -moz-osx-font-smoothing: auto; }
/* Three of the design's class names are also Tailwind utilities (.flex, .grid, .ring), which sit in a later layer than the reset.
   Undo them here; the design's own rules for these come later in this file with the same specificity, so they still win. */
#v7 .flex, #v7 .grid, #v7 .ring { all: revert; }
`;
fs.writeFileSync(path.join(REPO, "src/app/new/new-home.css"), header + cssOut.trim() + "\n");

// ---- body markup + scripts ----
let body = html.match(/<body>([\s\S]*)<\/body>/)[1];
const scripts = [];
body = body.replace(/<script>([\s\S]*?)<\/script>/g, (_, code) => { scripts.push(code.trim()); return ""; });
if (/<script/.test(body)) throw new Error("script tag left in body");
body = body
  .replace(/src="assets\//g, `src="${ASSET}`)
  .replace(/url\(assets\//g, `url(${ASSET}`)
  .replace(/url\(&quot;assets\//g, `url(&quot;${ASSET}`);
if (/assets\//.test(body.replace(new RegExp(ASSET, "g"), ""))) throw new Error("unrewritten asset path");

// links that were "#" placeholders in the handoff
const swap = (from, to) => { if (body.split(from).length !== 2) throw new Error("not unique: " + from); body = body.replace(from, to); };
swap('<a class="brand" href="#">', '<a class="brand" href="/">');
swap('<a class="signin" href="#">', '<a class="signin" href="https://app.shortlistpass.com">');
swap('<a class="more" href="#">', '<a class="more" href="#sec-app">');

fs.writeFileSync(
  path.join(REPO, "src/app/new/markup.ts"),
  "// Home page v7 body markup, from the handoff index.html (scripts moved to /public/new-home/sections.js). Generated: do not hand-edit.\n" +
    "export const V7_MARKUP = " + JSON.stringify(body.trim()) + ";\n"
);

// ---- scripts: each section's script, unchanged, run in order by init() ----
// The one change to the handoff scripts: the hero's rotating line goes through T() so the English/Spanish toggle
// (V7Runner.tsx) can show it in Spanish. T() returns the English line untouched when the page is in English.
const tScripts = scripts.map((s) => s.replace(/LINES\[([^\]]+)\]\[0\]/g, "T(LINES[$1][0])"));
if (tScripts[0] === scripts[0]) throw new Error("hero script: rotating line not found for the language hook");
const js = `/* Home page v7: each section's script from the handoff index.html, in page order; unchanged except the hero's
   rotating line, which goes through T() for the language toggle.
   Generated: do not hand-edit. The page calls window.__slV7Init() once the markup is in place. */
(function(){
window.__slV7Init = function(){
var T=function(s){ return window.__slV7T ? window.__slV7T(s) : s; };
${tScripts.map((s, i) => `/* ---- script ${i + 1} ---- */\n${s}`).join("\n\n")}

/* ---- signup boxes (hero and section 11): Hire Shorty -> app.shortlistpass.com/freeshorty ---- */
["sec-hero","sec-close"].forEach(function(id){
  var sec=document.getElementById(id); if(!sec) return;
  var form=sec.querySelector("form"); if(!form) return;
  function go(e){
    if(e) e.preventDefault();
    var ins=form.querySelectorAll("input"), q=[];
    var type=(ins[0]&&ins[0].value||"").trim(), name=(ins[1]&&ins[1].value||"").trim();
    if(type) q.push("type="+encodeURIComponent(type));
    if(name) q.push("name="+encodeURIComponent(name));
    window.location.href="https://app.shortlistpass.com/freeshorty"+(q.length?"?"+q.join("&"):"");
  }
  var btn=form.querySelector("button"); if(btn) btn.addEventListener("click",go);
  form.addEventListener("submit",go);
  form.querySelectorAll("input").forEach(function(inp){ inp.addEventListener("keydown",function(e){ if(e.key==="Enter") go(e); }); });
});
};
})();
`;
fs.mkdirSync(path.join(REPO, "public/new-home/assets"), { recursive: true });
fs.writeFileSync(path.join(REPO, "public/new-home/sections.js"), js);
for (const f of fs.readdirSync(path.join(SRC, "assets"))) fs.copyFileSync(path.join(SRC, "assets", f), path.join(REPO, "public/new-home/assets", f));
fs.copyFileSync(path.join(SRC, "shorty-kit.js"), path.join(REPO, "public/shorty-kit.js"));
console.log("scripts:", scripts.length, "markup bytes:", body.length, "css bytes:", cssOut.length);
