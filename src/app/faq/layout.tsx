import { pageMeta } from "@/lib/pageMeta";

// /faq: in the home page's dark look (no global nav, no chat widget), with the home footer.
export const metadata = pageMeta({
  path: "/faq",
  title: "Questions about Shortlist Pass and Shorty",
  description:
    "Short, straight answers about Shortlist Pass and Shorty: what it costs, who gets paid, booking, HOAs, and finding businesses in ChatGPT and Claude.",
});

export default function FaqLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Inter+Tight:wght@600;700&display=swap"
      />
      <style
        dangerouslySetInnerHTML={{
          __html: `
            body > nav, body > .nav, body > header { display: none !important; }
            html, body { margin: 0 !important; padding: 0 !important; background: #1f2124 !important; }
            #slp-widget-container, #slp-widget-iframe { display: none !important; }
          `,
        }}
      />
      {children}
    </>
  );
}
