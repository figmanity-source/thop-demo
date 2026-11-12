import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/alternating", destination: "/light", permanent: false },
      { source: "/alternating/:path*", destination: "/light/:path*", permanent: false },
    ];
  },
};

export default nextConfig;
