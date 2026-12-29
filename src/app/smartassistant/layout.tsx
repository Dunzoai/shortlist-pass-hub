import { pageMeta } from "@/lib/pageMeta";

// /smartassistant's identity for search and link previews. Its /business and /hoa pages set their own.
export const metadata = pageMeta({
  path: "/smartassistant",
  title: "SmartAssistant for businesses and HOAs | Shortlist Pass",
  description:
    "See how the Shortlist SmartAssistant works for you: pick a local business, or an HOA, apartment complex or residential community.",
});

export default function SmartAssistantLayout({ children }: { children: React.ReactNode }) {
  return children;
}
