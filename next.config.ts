import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "**.b-cdn.net" },
      { protocol: "https", hostname: "adminstro.in" },
      { protocol: "https", hostname: "**.adminstro.in" },
    ],
  },
};

export default nextConfig;
