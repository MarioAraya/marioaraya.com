import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export", // static HTML to out/ — served by nginx, no Node runtime
};

export default nextConfig;
