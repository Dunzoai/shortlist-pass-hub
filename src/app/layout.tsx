import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
/* the fallback faces every self-hosted font names (Google's exact metrics) — see src/lib/fonts.ts */
import "../fonts/fallbacks.css";
import { Nav } from "@/components/Nav";

/* the const names ARE the font-family names (next/font/local names the face after its const): Sora and Inter stay exactly as Google named
   them, so the pages that write "Inter" by name (ShortyScenes, /smartassistant/business, /smartassistant/hoa/pitch) still get Inter */
const Sora = localFont({ src: [{ path: "../fonts/sora/sora-normal-1.woff2", weight: "100 800", style: "normal" }], variable: "--font-sora", display: "swap", adjustFontFallback: false, fallback: ["Sora Fallback"] });

const libreBaskerville = localFont({ src: [{ path: "../fonts/libre-baskerville/libre-baskerville-italic-1.woff2", weight: "400", style: "italic" }, { path: "../fonts/libre-baskerville/libre-baskerville-italic-1.woff2", weight: "700", style: "italic" }, { path: "../fonts/libre-baskerville/libre-baskerville-normal-2.woff2", weight: "400", style: "normal" }, { path: "../fonts/libre-baskerville/libre-baskerville-normal-2.woff2", weight: "700", style: "normal" }], variable: "--font-libre-baskerville", display: "swap", adjustFontFallback: false, fallback: ["Libre Baskerville Fallback"] });

// Editorial fonts for /social page
const cormorantGaramond = localFont({ src: [{ path: "../fonts/cormorant-garamond/cormorant-garamond-italic-1.woff2", weight: "300", style: "italic" }, { path: "../fonts/cormorant-garamond/cormorant-garamond-italic-1.woff2", weight: "400", style: "italic" }, { path: "../fonts/cormorant-garamond/cormorant-garamond-italic-1.woff2", weight: "500", style: "italic" }, { path: "../fonts/cormorant-garamond/cormorant-garamond-italic-1.woff2", weight: "600", style: "italic" }, { path: "../fonts/cormorant-garamond/cormorant-garamond-normal-2.woff2", weight: "300", style: "normal" }, { path: "../fonts/cormorant-garamond/cormorant-garamond-normal-2.woff2", weight: "400", style: "normal" }, { path: "../fonts/cormorant-garamond/cormorant-garamond-normal-2.woff2", weight: "500", style: "normal" }, { path: "../fonts/cormorant-garamond/cormorant-garamond-normal-2.woff2", weight: "600", style: "normal" }], variable: "--font-serif", display: "swap", adjustFontFallback: false, fallback: ["Cormorant Garamond Fallback"] });

const Inter = localFont({ src: [{ path: "../fonts/inter/inter-normal-1.woff2", weight: "400", style: "normal" }, { path: "../fonts/inter/inter-normal-1.woff2", weight: "500", style: "normal" }, { path: "../fonts/inter/inter-normal-1.woff2", weight: "600", style: "normal" }], variable: "--font-sans-inter", display: "swap", adjustFontFallback: false, fallback: ["Inter Fallback"] });

export const metadata: Metadata = {
  icons: {
    icon: [
      { url: "/shortlist-logo-ivory-transparent.png", sizes: "32x32", type: "image/png" },
      { url: "/shortlist-logo-ivory-transparent.png", sizes: "192x192", type: "image/png" },
    ],
    apple: [
      { url: "/shortlist-logo-ivory-transparent.png", sizes: "180x180", type: "image/png" },
    ],
  },
  // The fallback for any page without its own settings. No canonical here: a page that inherited one would claim to be the home page.
  // Every public page sets its own title, description, canonical and share card (see src/lib/pageMeta.ts).
  title: "Shortlist Pass",
  description:
    "Shortlist Pass makes Shorty, the AI coworker for small businesses. He answers customers 24/7, takes orders and bookings, and posts for you.",
  keywords: ["Shortlist Pass", "Shorty", "AI assistant for small business", "online ordering", "bookings", "small business"],
  authors: [{ name: "Shortlist Pass Company" }],
  creator: "Shortlist Pass Company",
  metadataBase: new URL("https://www.shortlistpass.com"),
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Shortlist Pass",
    title: "Shortlist Pass",
    description: "Shorty is your AI employee. He answers, books, posts and sells for your small business.",
    images: [{ url: "https://www.shortlistpass.com/og/shorty-og-en.png", width: 1200, height: 630, alt: "Shorty is your AI employee" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Shortlist Pass",
    description: "Shorty is your AI employee. He answers, books, posts and sells for your small business.",
    images: ["https://www.shortlistpass.com/og/shorty-og-en.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${Sora.variable} ${libreBaskerville.variable} ${cormorantGaramond.variable} ${Inter.variable} font-sans antialiased bg-[#F4F1EC] text-[#222222]`}>
        <Nav />
        {children}
        {/* The site-wide chat widget (public/widget.js, data-slp-subdomain="hello") is off since 2026-12-29: it loads
            https://hello.shortlistpass.com/embed, which no longer exists, so every page showed a "404" box. The file stays.
            To bring it back: import Script from "next/script" and render
            <Script src="/widget.js" data-slp-subdomain="hello" strategy="afterInteractive" /> here. */}
      </body>
    </html>
  );
}
