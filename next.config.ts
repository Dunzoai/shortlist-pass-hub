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
      // "/new" used to redirect to "/" (after the last staging page went live); it now stages the v7 home page.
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
