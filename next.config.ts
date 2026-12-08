import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // a biblioteca da Iungo vem em ESM com "use client"; o Next transpila junto
  transpilePackages: ["@iungo-ui/components"],
};

export default nextConfig;
