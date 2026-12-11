import type { NextConfig } from "next";

// NOTE: the Guide API rewrite (/api/v1/public-guide/* -> https://get.zoikostream.com)
// is no longer done by Next.js. Static export does not support rewrites, so the
// web server (Caddy) proxies that path instead. See the Caddyfile block.

const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  reactCompiler: true,
};

export default nextConfig;
