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
      // The old Smart Assistant pages (old $25 price, free trial, sample stats): the home page replaces them. Exact paths
      // only, so /smartassistant/hoa and everything under it stay. Temporary; the page files are kept.
      { source: "/smartassistant", destination: "/", permanent: false },
      { source: "/smartassistant/business", destination: "/", permanent: false },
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
