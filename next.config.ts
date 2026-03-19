import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'xcimg.szwego.com',
      },
      {
        protocol: 'https',
        hostname: 'static.szwego.com',
      },
      {
        protocol: 'https',
        hostname: 'www.insperfume.com',
      },
      {
        protocol: 'https',
        hostname: 'insperfume.com',
      },
    ],
  },
};

export default nextConfig;
