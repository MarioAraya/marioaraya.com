import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export", // static HTML to out/ — served by nginx or GitHub Pages
  images: {
    // Static export has no image optimization server; serve images as-is.
    unoptimized: true,
  },
};

export default nextConfig;
