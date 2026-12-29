import type { NextConfig } from "next";

// Pure static export for Cloudflare Workers Static Assets (`./out`).
// Security headers and immutable cache headers are applied at the edge in worker.ts.
const nextConfig: NextConfig = {
  output: "export",
  images: {
    unoptimized: true,
  },
  trailingSlash: false,
  poweredByHeader: false,
  productionBrowserSourceMaps: false,
  typescript: {
    ignoreBuildErrors: false,
  },
  reactStrictMode: false,
};

export default nextConfig;
