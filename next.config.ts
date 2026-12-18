import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [
          {
            type: "host",
            value: "balikcihalilgeyikli-mby9.vercel.app",
          },
        ],
        destination: "https://www.balikcihalilgeyikli.com/:path*",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
