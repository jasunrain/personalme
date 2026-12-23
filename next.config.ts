import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  // Set when the site is served from a subpath, e.g. "/personalme" on GitHub Pages.
  basePath: process.env.NEXT_PUBLIC_BASE_PATH || undefined,
  images: { unoptimized: true },
  trailingSlash: false,
};

export default nextConfig;
