import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static HTML export: the site runs on any free static host with no server.
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  poweredByHeader: false,
};

export default nextConfig;
