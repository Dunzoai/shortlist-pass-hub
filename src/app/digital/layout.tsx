import { pageMeta, ogCard } from "@/lib/pageMeta";

// /digital's identity for search and link previews (the page itself is a client component).
export const metadata = pageMeta({
  path: "/digital",
  title: "Websites and apps for small businesses | Shortlist Pass",
  description:
    "We build websites and apps for small businesses from the ground up, not from templates, so your business stands out and customers choose you.",
  image: ogCard("og-digital.png", "Websites and apps, built for you."),
});

export default function DigitalLayout({ children }: { children: React.ReactNode }) {
  return children;
}
