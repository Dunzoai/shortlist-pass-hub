import { pageMeta } from "@/lib/pageMeta";

// An older draft of /smartassistant: reachable, but kept out of search.
export const metadata = pageMeta({
  path: "/smartassistant-v2",
  title: "SmartAssistant (draft) | Shortlist Pass",
  description: "An older draft of the SmartAssistant page.",
  noindex: true,
});

export default function SmartAssistantV2Layout({ children }: { children: React.ReactNode }) {
  return children;
}
