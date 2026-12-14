import type { Metadata } from "next";
import "./new-home.css";

// Staging route for the v7 home page (handoff: shortlist-home-v7). Kept out of search until it replaces "/".
// To promote: point src/app/(home)/page.tsx at this page and move this layout's head bits over.

export const metadata: Metadata = {
  title: { absolute: "Shortlist Pass: hire Shorty, your digital coworker" },
  robots: { index: false, follow: false },
};

export default function NewHomeV7Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {/* the fonts the handoff file loads (Inter 400-800, Inter Tight 600/700) */}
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
