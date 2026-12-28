import type { NextConfig } from "next";

const basePath = process.env.PAGES_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  basePath,
  allowedDevOrigins: ["192.168.0.158"],
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
  output: "export",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
