import { fraunces } from "@/lib/fonts";
import { instrumentSerif, schibsted } from "@/lib/fonts-rentals";
import { pageMeta, SITE } from "@/lib/pageMeta";

// Rentals keeps its own share card.
export const metadata = pageMeta({
  path: "/rentals",
  title: "Shortlist Stay: your rental has its own app",
  description:
    "Airbnb found your guests. Shortlist Stay helps you keep them: your rental gets its own app, and next time guests book you direct with no booking fee.",
  image: { url: `${SITE}/rentals/og-rentals.png`, alt: "Shortlist Stay: your rental has its own app. Book direct, no booking fees." },
});

/** The target type pair, ivory, and no site-wide agency bar or chat widget (same approach as /foodtrucks). The components borrowed from the home page and /foodtrucks read --font-fraunces, --font-sora and --font-sans-inter; on this route those names point at Instrument Serif and Schibsted Grotesk. */
export default function RentalsLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={`${instrumentSerif.variable} ${schibsted.variable} ${fraunces.variable}`} style={{ ["--font-fraunces" as string]: "var(--font-instrument)", ["--font-sora" as string]: "var(--font-schibsted)", ["--font-sans-inter" as string]: "var(--font-schibsted)" }}>
      <style dangerouslySetInnerHTML={{ __html: `
        body > nav, body > .nav, body > header { display: none !important; }
        html, body { background: #FBF8F0 !important; }
        #slp-widget-container, #slp-widget-iframe { display: none !important; }
      ` }} />
      {children}
    </div>
  );
}
