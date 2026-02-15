import type { NextConfig } from "next";

const nextConfig: NextConfig = {
   

  images: {
    unoptimized: true, // 👈 static export ke liye required
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**",
      },
      {
        protocol: "http",
        hostname: "**",
      },
    ],
  },

  typescript: {
    ignoreBuildErrors: true,
  },

  eslint: {
    ignoreDuringBuilds: true,
  },
};

export default nextConfig;
