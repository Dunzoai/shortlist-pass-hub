import { V7_MARKUP } from "@/app/(home)/markup";

// The home page's slim footer (added 2026-12-29, not in the handoff), shared by "/" and /faq. It sits inside #v7, so on
// the home page the EN | ES toggle translates it from es.ts like everything else.
// The footer logo is the ticket Shorty from the top of the page (the hero's brand mark), copied with its ids renamed so
// the two copies don't share mask and clip ids.
function footerLogo(markup: string): string {
  const a = markup.indexOf('<a class="brand" href="/">');
  const s = markup.indexOf("<svg", a);
  const e = markup.indexOf("</svg>", s);
  if (a < 0 || s < 0 || e < 0 || markup.indexOf('<a class="brand" href="/">', a + 1) >= 0)
    throw new Error("new-home: hero brand mark not found exactly once");
  return markup.slice(s, e + 6).replace(/h7s/g, "ft7s").replace('width="30" height="30"', 'width="28" height="28"');
}
export const FOOTER =
  '<footer id="sec-foot"><div class="ft">' +
  '<div class="ft-top"><a class="ft-brand" href="/">' + footerLogo(V7_MARKUP) + "Shortlist Pass</a>" +
  '<nav class="ft-links" aria-label="More from Shortlist Pass">' +
  '<a href="/smartassistant/hoa">For HOAs</a><a href="https://trucks.shortlistpass.com">Food trucks</a><a href="/brands">For brands</a>' +
  '<a href="/social">Social</a><a href="/digital">Digital</a><a href="/faq">FAQ</a></nav></div>' +
  '<div class="ft-bot"><div class="ft-contact"><a href="mailto:connect@shortlistpass.com">connect@shortlistpass.com</a>' +
  '<a href="https://www.instagram.com/shortlistpass" target="_blank" rel="noopener noreferrer">Instagram</a>' +
  '<a href="https://www.facebook.com/shortlistpass" target="_blank" rel="noopener noreferrer">Facebook</a></div>' +
  '<div class="ft-legal"><span>© 2026 Shortlist Pass Company</span>' +
  '<a href="https://app.shortlistpass.com/privacy">Privacy</a><a href="https://app.shortlistpass.com/terms">Terms</a></div></div>' +
  "</div></footer>";
export const FOOTER_CSS =
  "#v7 #sec-foot{display:block;background:#141517;border-top:1px solid rgba(243,242,238,.08);color:#8f938e;" +
  "font-family:Inter,system-ui,sans-serif;font-size:14px;line-height:1.4}" +
  "#v7 #sec-foot .ft{max-width:1200px;margin:0 auto;padding:36px 28px 30px;box-sizing:border-box}" +
  "#v7 #sec-foot .ft-top,#v7 #sec-foot .ft-bot{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:14px 32px}" +
  "#v7 #sec-foot .ft-bot{margin-top:24px;padding-top:20px;border-top:1px solid rgba(243,242,238,.08)}" +
  "#v7 #sec-foot .ft-links,#v7 #sec-foot .ft-contact,#v7 #sec-foot .ft-legal{display:flex;flex-wrap:wrap;align-items:center;gap:10px 22px}" +
  "#v7 #sec-foot a{color:#f3f2ee;text-decoration:none}" +
  "#v7 #sec-foot a:hover{color:#71EEB8}" +
  "#v7 #sec-foot .ft-legal a,#v7 #sec-foot .ft-legal span{color:#8f938e;font-size:13px}" +
  "#v7 #sec-foot .ft-brand{display:flex;align-items:center;gap:10px;font-family:'Inter Tight',Inter,sans-serif;font-weight:700;font-size:17px}" +
  "#v7 #sec-foot .ft-brand svg{display:block;width:28px;height:28px;flex:none}" +
  "#v7 #sec-foot a:focus-visible{outline:2px solid #71EEB8;outline-offset:3px;border-radius:4px}" +
  "@media (max-width:640px){#v7 #sec-foot .ft{padding:30px 20px 26px}" +
  "#v7 #sec-foot .ft-top,#v7 #sec-foot .ft-bot{flex-direction:column;align-items:flex-start}" +
  "#v7 #sec-foot .ft-links,#v7 #sec-foot .ft-contact{gap:10px 20px}}";

