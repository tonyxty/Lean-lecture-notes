import type { NextConfig } from "next";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  allowedDevOrigins: ["*.trycloudflare.com"],
  ...(process.env.NODE_ENV === "production" ? { output: "export" } : {}),
  images: {
    unoptimized: true,
  },
  basePath,
  distDir: "site",
  trailingSlash: true,
  transpilePackages: ["@initial-algebra/lean-code"],
};

export default nextConfig;
