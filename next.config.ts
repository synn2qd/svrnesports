import type { NextConfig } from "next";
import { LOCKED } from "./src/config/teaser";

const nextConfig: NextConfig = {
  // Static HTML export: the site runs on any free static host with no server.
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  poweredByHeader: false,
  // Locked to the teaser: only the *.locked.tsx / *.locked.ts files in src/app count as pages,
  // so the rest of the site is not built at all. See src/config/teaser.ts.
  ...(LOCKED ? { pageExtensions: ["locked.tsx", "locked.ts"] } : {}),
};

export default nextConfig;
