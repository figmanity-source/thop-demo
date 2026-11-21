import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  distDir: process.env.NODE_ENV === "development" ? ".next-dev" : ".next",
  async redirects() {
    return [
      { source: "/alternating", destination: "/light", permanent: false },
      { source: "/alternating/:path*", destination: "/light/:path*", permanent: false },
    ];
  },
};

export default nextConfig;
