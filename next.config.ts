import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  distDir: process.env.NODE_ENV === "development" ? ".next-dev" : ".next",
  async rewrites() {
    return {
      beforeFiles: process.env.WAITLIST_AT_ROOT === "true"
        ? [{ source: "/", destination: "/waitlist" }]
        : [],
      afterFiles: [],
      fallback: [],
    };
  },
  async redirects() {
    return [
      { source: "/alternating/:path*", destination: "/:path*", permanent: false },
      { source: "/light/:path*", destination: "/:path*", permanent: false },
    ];
  },
};

export default nextConfig;
