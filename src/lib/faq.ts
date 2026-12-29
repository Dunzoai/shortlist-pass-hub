// The questions on /faq. The page and its FAQPage structured data are both built from this list, so they match word
// for word. Every answer was checked against the product (loyalty-pwa) on 2026-12-29: plan prices and what each plan
// turns on (lib/billing, lib/go/copy.ts), no contract or setup fee, no platform fee on Stripe or Square checkouts,
// booking only where the business has it on, HOAs free with Communications as an add-on, no app store, and what the
// public ChatGPT/Claude connector can do (app/mcp/route.ts: find, read, start an order; no booking).
// Change an answer only when the product changes, and keep the first sentence the answer.

export type FaqGroup = { title: string; items: { q: string; a: string }[] };

export const FAQ_GROUPS: FaqGroup[] = [
  {
    title: "What is it",
    items: [
      {
        q: "What is Shortlist Pass?",
        a: "Shortlist Pass gives a small business its own page and app with Shorty, an AI coworker, built in. Shorty answers your customers, takes orders and bookings, and helps you bring customers back.",
      },
      {
        q: "Who is Shorty?",
        a: "Shorty is the AI coworker who runs your front desk. He answers customers day and night from what you teach him, and you can text him to change your menu, post an event or write a message for your OK.",
      },
      {
        q: "What kinds of businesses use it?",
        a: "Food trucks, restaurants, coffee shops, bars and breweries, shops, barbers and salons, home bakers, realtors, service businesses, event venues and vacation rentals. HOAs and other communities use it too.",
      },
      {
        q: "How do I get started?",
        a: "Go to app.shortlistpass.com/freeshorty, type your business name and claim your free page. When you want orders and bookings, turn on Verified at app.shortlistpass.com/go.",
      },
    ],
  },
  {
    title: "What it costs",
    items: [
      {
        q: "What does it cost?",
        a: "Free is $0: your page, and Shorty answering your customers. Verified is $50 a month and adds orders, bookings and reports. Communications is $30 a month for texts, Instagram and Facebook posts, and comment and DM replies, with or without Verified.",
      },
      {
        q: "Is there a contract?",
        a: "No. There is no contract and no setup fee, and you can cancel anytime.",
      },
      {
        q: "Do you take a commission?",
        a: "No. Shortlist Pass takes no cut of your sales. Stripe or Square charges its standard processing fee, the same as anywhere else.",
      },
      {
        q: "Who gets the money when a customer pays?",
        a: "You do. Customers pay through your own Stripe or Square account and the money goes to your bank. Shortlist Pass never holds it.",
      },
    ],
  },
  {
    title: "For your customers",
    items: [
      {
        q: "Can customers book appointments?",
        a: "Yes, with Verified. Customers book on your own page, and depending on your business they pick a time right away or request one that you confirm.",
      },
      {
        q: "Do customers have to download an app?",
        a: "No. Your page works in any browser, and customers can add it to their home screen like an app, with no app store.",
      },
    ],
  },
  {
    title: "For HOAs",
    items: [
      {
        q: "Is it free for HOAs?",
        a: "Yes. Shortlist Pass is free for every HOA, including the community app, Shorty answering residents from your documents, events and phone alerts. Texting residents and posting to Facebook are the Communications add-on at $30 a month.",
      },
    ],
  },
  {
    title: "ChatGPT and Claude",
    items: [
      {
        q: "Can customers find my business in ChatGPT?",
        a: "Yes. Shortlist Pass is connected to ChatGPT and Claude, so when someone asks for a business like yours, they can find your page with the hours and prices you've added. That includes the Free plan.",
      },
      {
        q: "Can someone book me inside ChatGPT?",
        a: "Not yet. ChatGPT and Claude can find your business and show your hours, services and prices, then send the customer to your page to book. If you take orders online, they can also start an order that the customer checks and pays for on your page.",
      },
    ],
  },
];

export const FAQ_ITEMS = FAQ_GROUPS.flatMap((g) => g.items);
