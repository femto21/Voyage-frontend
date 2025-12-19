import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "d1e87175xt8f1z.cloudfront.net",
      },
    ],
  },
};

export default nextConfig;
