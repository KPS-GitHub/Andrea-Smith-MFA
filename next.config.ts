import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: **"cdn.sanity.io"**,
      },
      {
        protocol: "https",
        hostname: "i.stripecdn.com",
      },
    ],
  },
  rewrites: async () => {
    return [
      {
        source: "/studio",
        destination: "https://andrea-smith-mfa.sanity.studio",
      },
    ];
  },
};

export default nextConfig;
