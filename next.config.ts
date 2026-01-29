import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/petrillos-plumbing",
  assetPrefix: "/petrillos-plumbing/",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
