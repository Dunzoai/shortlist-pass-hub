import { pageMeta, ogCard } from "@/lib/pageMeta";

// /social's identity for search and link previews (the page itself is a client component).
export const metadata = pageMeta({
  path: "/social",
  title: "Social media and content studio | Shortlist Pass",
  description:
    "Strategic social media and content for small businesses that want to be remembered, not just seen. Reels, TikToks and Stories made for you.",
  image: ogCard("og-social-2.png", "Your social posts, done for you. Social media for small businesses."),
});

export default function SocialLayout({ children }: { children: React.ReactNode }) {
  return children;
}
