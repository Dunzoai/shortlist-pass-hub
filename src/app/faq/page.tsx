import { FAQ_GROUPS, FAQ_ITEMS } from "@/lib/faq";
import { faqPage, jsonLd } from "@/lib/structuredData";
import { FOOTER, FOOTER_CSS } from "@/components/new-home/v7Footer";

// /faq: real questions with short, straight answers, grouped. The words live in src/lib/faq.ts; the FAQPage data below
// is built from the same list, so it matches the page word for word. Plain server HTML, no client JS.

const CSS = `
#faq{background:#1f2124;color:#f3f2ee;font-family:Inter,system-ui,sans-serif;-webkit-font-smoothing:antialiased}
#faq .top{max-width:1200px;margin:0 auto;padding:20px 28px;display:flex;justify-content:space-between;align-items:center;box-sizing:border-box}
#faq .brand{display:flex;align-items:center;gap:10px;font-family:'Inter Tight',Inter,sans-serif;font-weight:700;font-size:18px;color:#f3f2ee;text-decoration:none}
#faq .signin{background:#2d3034;color:#f3f2ee;border-radius:999px;padding:9px 16px;font-size:14px;font-weight:600;text-decoration:none}
#faq main{max-width:760px;margin:0 auto;padding:48px 28px 96px;box-sizing:border-box}
#faq h1{font-family:'Inter Tight',Inter,sans-serif;font-weight:700;font-size:56px;line-height:1.05;letter-spacing:-0.02em;margin:0}
#faq .lede{color:#a7aaa5;font-size:18px;line-height:1.55;margin:18px 0 0}
#faq h2{font-family:'Inter Tight',Inter,sans-serif;font-size:14px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:#71EEB8;margin:56px 0 0;padding-bottom:12px;border-bottom:1px solid rgba(243,242,238,.1)}
#faq .qa{padding:22px 0;border-bottom:1px solid rgba(243,242,238,.08)}
#faq h3{font-size:19px;font-weight:600;line-height:1.35;margin:0}
#faq .qa p{color:#c9cbc6;font-size:16px;line-height:1.6;margin:8px 0 0}
#faq .cta{margin-top:56px;display:flex;flex-wrap:wrap;align-items:center;gap:14px 20px}
#faq .btn{display:inline-flex;align-items:center;background:#71EEB8;color:#10261c;border-radius:999px;padding:14px 24px;font-weight:700;font-size:16px;text-decoration:none}
#faq .cta a.more{color:#f3f2ee;font-size:15px}
#faq a:focus-visible{outline:2px solid #71EEB8;outline-offset:3px}
@media (max-width:640px){#faq .top{padding:16px 20px}#faq main{padding:28px 20px 72px}#faq h1{font-size:38px}#faq .lede{font-size:16px}
#faq h2{margin-top:44px}#faq h3{font-size:17px}}
`;

// The ticket Shorty mark, as in the footer and the home page's top bar.
const MARK = FOOTER.slice(FOOTER.indexOf("<svg"), FOOTER.indexOf("</svg>") + 6).replace(/ft7s/g, "fq7s");

export default function FaqPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(faqPage(FAQ_ITEMS)) }} />
      <style dangerouslySetInnerHTML={{ __html: CSS + FOOTER_CSS }} />
      <div id="faq">
        <header className="top">
          <a className="brand" href="/">
            <span dangerouslySetInnerHTML={{ __html: MARK }} style={{ display: "flex" }} />
            Shortlist Pass
          </a>
          <a className="signin" href="https://app.shortlistpass.com">Sign in</a>
        </header>
        <main>
          <h1>Questions, answered.</h1>
          <p className="lede">Short, straight answers about Shortlist Pass and Shorty. Something missing? Write to connect@shortlistpass.com.</p>
          {FAQ_GROUPS.map((g, i) => (
            <section key={g.title} aria-labelledby={`faq-g${i}`}>
              <h2 id={`faq-g${i}`}>{g.title}</h2>
              {g.items.map(({ q, a }) => (
                <div key={q} className="qa">
                  <h3>{q}</h3>
                  <p>{a}</p>
                </div>
              ))}
            </section>
          ))}
          <div className="cta">
            <a className="btn" href="https://app.shortlistpass.com/freeshorty">Hire Shorty free</a>
            <a className="more" href="/">See what Shorty does</a>
          </div>
        </main>
      </div>
      <div id="v7" dangerouslySetInnerHTML={{ __html: FOOTER }} />
    </>
  );
}
