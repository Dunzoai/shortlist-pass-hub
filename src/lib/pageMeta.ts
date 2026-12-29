import type { Metadata } from "next";

// One page's identity for search and link previews: its own title, description, canonical address and share card.
// The root layout sets no canonical, so a page without these settings never claims to be another page.

export const SITE = "https://www.shortlistpass.com";

/** The home page's English share card: the fallback for pages that don't have their own. */
export const HOME_CARD = { url: `${SITE}/og/shorty-og-en.png`, alt: "Shorty is your AI employee" };

export function pageMeta({
  path,
  title,
  description,
  image = HOME_CARD,
  noindex = false,
}: {
  path: string;
  title: string;
  description: string;
  image?: { url: string; alt: string };
  noindex?: boolean;
}): Metadata {
  const url = `${SITE}${path}`;
  const images = [{ url: image.url, width: 1200, height: 630, alt: image.alt }];
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    ...(noindex ? { robots: { index: false, follow: false } } : {}),
    openGraph: { type: "website", url, siteName: "Shortlist Pass", locale: "en_US", title, description, images },
    twitter: { card: "summary_large_image", title, description, images },
  };
}

/** A card in /public/og: og-hoa.png, og-foodtrucks.png, og-brands.png, og-social-2.png, og-digital.png, og-agents.png. */
export const ogCard = (file: string, alt: string) => ({ url: `${SITE}/og/${file}`, alt });
