import { instrumentSerif, schibsted } from "@/lib/fonts-rentals";
import { pageMeta, ogCard } from "@/lib/pageMeta";

export const metadata = pageMeta({
  path: "/brands",
  title: "Shortlist for brands: Shorty runs everything else",
  description:
    "Shorty builds your website and app, takes orders and bookings, texts and emails your customers, posts to social and reports back. Free to start.",
  image: ogCard("og-brands.png", "You do your thing. Shorty does the rest. For bakers, barbers, realtors and you."),
});

/** /brands has its own header (the mockup's), the design doc's type pair (Instrument Serif + Schibsted Grotesk, preload off — the same
 *  loader /rentals uses), and no site-wide agency bar or chat widget (same approach as /foodtrucks and /rentals). */
export default function BrandsLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={`${instrumentSerif.variable} ${schibsted.variable}`}>
      <style dangerouslySetInnerHTML={{ __html: `
        body > nav, body > .nav, body > header { display: none !important; }
        html, body { background: #FBFAF7 !important; }
        #slp-widget-container, #slp-widget-iframe { display: none !important; }
      ` }} />
      {children}
    </div>
  );
}
