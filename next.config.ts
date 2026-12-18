import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // a biblioteca da Iungo vem em ESM com "use client"; o Next transpila junto
  transpilePackages: ["@iungo-ui/components"],
  // o Hyper-Personalization passou a se chamar Oraklo: o endereço antigo leva para o novo
  async redirects() {
    return [
      { source: "/hyper-personalization", destination: "/oraklo", permanent: true },
      // o Advisor passou a fazer parte do Concierge
      { source: "/advisor", destination: "/concierge", permanent: true },
    ];
  },
};

export default nextConfig;
