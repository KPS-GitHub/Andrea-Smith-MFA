/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.sanity.io",
      },
      {
        protocol: "https",
        hostname: "i.stripecdn.com",
      },
      {
        protocol: "https",
        hostname: "images.unsplash.com",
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

module.exports = nextConfig;
