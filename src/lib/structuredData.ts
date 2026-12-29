// Structured data (schema.org JSON-LD) for the public site, so agents and search engines read the same facts that are in
// public/AGENTS.md and public/llms.txt. If pricing or the agent door changes, change those files and this one together.

const SITE = "https://www.shortlistpass.com";

export const ORGANIZATION = {
  "@type": "Organization",
  "@id": `${SITE}/#org`,
  name: "Shortlist Pass Company",
  alternateName: ["The Shortlist Co", "Shortlist Pass"],
  url: SITE,
  logo: `${SITE}/shortlist-logo-slate-blue.png`,
  sameAs: ["https://www.instagram.com/shortlistpass", "https://www.facebook.com/shortlistpass"],
  areaServed: { "@type": "Place", name: "Grand Strand / Myrtle Beach, South Carolina" },
  contactPoint: [
    { "@type": "ContactPoint", contactType: "sales", email: "connect@shortlistpass.com" },
    { "@type": "ContactPoint", contactType: "technical support", email: "hello@shortlistpass.com" },
  ],
};

export const SOFTWARE = {
  "@type": "SoftwareApplication",
  "@id": `${SITE}/#shorty`,
  name: "Shorty by Shortlist Pass",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web, installable web app",
  description:
    "Shorty is an AI coworker for small businesses and HOAs. He answers customers around the clock, takes orders and bookings on the business's own page, posts events, writes emails and newsletters, and reports on the week. Owners just text him. Each business also gets a public page that ChatGPT and Claude can find and start orders from.",
  url: SITE,
  publisher: { "@id": `${SITE}/#org` },
  offers: [
    { "@type": "Offer", name: "Free", price: "0", priceCurrency: "USD", url: "https://app.shortlistpass.com/freeshorty", description: "The business's page, and Shorty answering customers from what the owner teaches him. No ordering or booking." },
    { "@type": "Offer", name: "Verified", price: "50", priceCurrency: "USD", url: "https://app.shortlistpass.com/go", description: "Orders, bookings and reports. Per month. No contract, cancel anytime." },
    { "@type": "Offer", name: "Communications", price: "30", priceCurrency: "USD", description: "Texts to customers, posts to Instagram and Facebook, comment and DM replies. Per month. Works with or without Verified." },
    { "@type": "Offer", name: "Shorty for HOAs", price: "0", priceCurrency: "USD", url: `${SITE}/smartassistant/hoa`, description: "Free for every HOA. Texting and Facebook posting are the Communications add-on." },
  ],
};

// The questions on /agents (for agents and the people who send them). /faq has its own list in src/lib/faq.ts.
export const FAQ: { q: string; a: string }[] = [
  { q: "What is Shortlist Pass?", a: "Shortlist Pass makes Shorty, an AI coworker for small businesses and HOAs, and gives each business a public page that AI agents such as ChatGPT and Claude can read and start orders from." },
  { q: "How can an AI agent use Shortlist Pass today?", a: "Through the MCP server at https://app.shortlistpass.com/mcp or the plain JSON API at https://app.shortlistpass.com/api/agent/v1. No key or account is needed. An agent can search businesses, read a business, its menu and upcoming events, see which food trucks are out tonight, and start an order that returns a cart link." },
  { q: "How does booking work for an agent?", a: "Booking: your live tool list is the source of truth. If it has a booking tool, use it. If it doesn't, give your person the business's page link, and they book there. The person always confirms the booking themselves. Never tell someone they're booked unless a tool or the business confirmed it." },
  { q: "Does an agent handle payment?", a: "No. The agent sends offering ids and quantities, never prices. The server prices the cart and returns a cart_url on the business's own page, where the customer reviews the order and pays through the business's Stripe or Square. The cart expires in 30 minutes." },
  { q: "How does a business owner use Shorty to run the business?", a: "The owner texts Shorty. He answers customers around the clock, takes orders and bookings on the business's page, keeps the menu current, posts events, runs loyalty punch cards, writes emails, newsletters and social posts for approval, and reports on the week. The owner says yes and he gets it done." },
  { q: "How does an HOA use Shorty?", a: "The board runs community communication in one official app instead of a Facebook group. Shorty answers residents' rule questions from the board's own documents, handles event RSVPs, sends targeted push notifications, collects issue reports and writes a newsletter. It is free for every HOA; texting and Facebook posting are the Communications add-on." },
  { q: "How much does it cost?", a: "Free is $0. Verified is $50 per month for orders, bookings and reports. Communications is $30 per month for texts, Instagram and Facebook posts, and comment and DM replies, with or without Verified. HOAs are free. No contract and no setup fee. Confirm current pricing at signup." },
  { q: "Can an owner's agent set up or edit a business on the Shortlist?", a: "Owner access from ChatGPT and Claude is being tested and is not open to the public. Until it is, owners run Shorty by text and in the Shortlist app. Early access: hello@shortlistpass.com." },
  { q: "Which AI agents work with Shortlist Pass?", a: "The customer-side MCP works in ChatGPT and Claude today. Agents use it to find businesses, read hours, locations, menus and offerings, and start orders for their person." },
  { q: "Does Shortlist Pass touch the money?", a: "No. Payments go through the business's own Stripe or Square account, and Shortlist Pass takes no commission." },
];

const FAQ_PAGE = {
  "@type": "FAQPage",
  mainEntity: FAQ.map(({ q, a }) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
};

export const siteGraph = () => ({ "@context": "https://schema.org", "@graph": [ORGANIZATION, SOFTWARE] });
export const agentsGraph = () => ({ "@context": "https://schema.org", "@graph": [ORGANIZATION, SOFTWARE, FAQ_PAGE] });

/** FAQPage data for any list of questions, word for word as the page shows them. */
export const faqPage = (items: { q: string; a: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: items.map(({ q, a }) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
});

/** Serialised for a <script type="application/ld+json">. `<` is escaped so no value can close the tag. */
export const jsonLd = (data: unknown) => JSON.stringify(data).replace(/</g, "\\u003c");
