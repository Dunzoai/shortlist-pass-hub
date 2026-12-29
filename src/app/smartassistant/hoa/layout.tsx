import { pageMeta, ogCard } from "@/lib/pageMeta";

// /smartassistant/hoa's identity for search and link previews. Its /pitch page is kept out of search.
export const metadata = pageMeta({
  path: "/smartassistant/hoa",
  title: "Free community app for HOAs | Shortlist Pass",
  description:
    "Give your HOA its own app: a 24/7 assistant that knows your community, a feed, push notifications and resident businesses. Free, no contracts.",
  image: ogCard("og-hoa.png", "Your HOA gets its own app. Free for every HOA."),
});

export default function SmartAssistantHoaLayout({ children }: { children: React.ReactNode }) {
  return children;
}
