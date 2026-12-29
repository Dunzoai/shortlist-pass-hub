import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
    ],
  },
  async redirects() {
    return [
      // The v7 home page was staged at /new and went live at "/" on 2026-12-29. Temporary, so "/new" can stage again.
      { source: "/new", destination: "/", permanent: false },
      // Short signup links. The query string (?type=brand etc.) is carried over as is.
      { source: "/freeshorty", destination: "https://app.shortlistpass.com/freeshorty", permanent: false },
      { source: "/signup", destination: "https://app.shortlistpass.com/freeshorty", permanent: false },
      {
        source: "/shorty",
        destination: "/smartpages",
        permanent: true,
      },
      {
        source: "/dining-pass",
        destination: "/localist",
        permanent: true,
      },
      {
        source: "/localpass",
        destination: "/localist",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
