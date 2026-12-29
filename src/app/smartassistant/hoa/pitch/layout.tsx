import { pageMeta } from "@/lib/pageMeta";

// A sales pitch deck for HOA boards: reachable by link, kept out of search and the sitemap.
export const metadata = pageMeta({
  path: "/smartassistant/hoa/pitch",
  title: "HOA pitch | Shortlist Pass",
  description: "A pitch for HOA boards, shared by link.",
  noindex: true,
});

export default function PitchLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="pitch-layout">
      <style>{`
        .pitch-layout nav,
        .pitch-layout header,
        [data-slp-widget],
        #slp-widget-root,
        .slp-chat-widget,
        iframe[src*="widget"],
        div[class*="widget"] {
          display: none !important;
        }
      `}</style>
      {children}
    </div>
  );
}
