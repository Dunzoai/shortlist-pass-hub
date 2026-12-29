import { pageMeta } from "@/lib/pageMeta";

// /smartassistant/business's identity for search and link previews (the page itself is a client component).
export const metadata = pageMeta({
  path: "/smartassistant/business",
  title: "SmartAssistant for local businesses | Shortlist Pass",
  description:
    "Your website, AI assistant, ordering, bookings and payments, running 24/7 for your restaurant, food truck or service business.",
});

export default function SmartAssistantBusinessLayout({ children }: { children: React.ReactNode }) {
  return children;
}
