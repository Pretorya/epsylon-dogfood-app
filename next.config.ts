import type { NextConfig } from "next";
import { headers, redirects, rewrites } from "./.epsylon/vercel-routing.mjs";

const nextConfig: NextConfig = {
  output: "standalone",
  redirects,
  headers,
  rewrites,
};

export default nextConfig;
