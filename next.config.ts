import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  serverExternalPackages: ["@react-pdf/renderer"],
  // Link preview cards read the brand fonts from disk at runtime.
  outputFileTracingIncludes: {
    "/registry/[slug]/og": ["./src/assets/fonts/*"],
    "/registry/preview/og": ["./src/assets/fonts/*"],
  },
  async redirects() {
    return [
      {
        source: "/knowledge/grooming-and-shedding",
        destination: "/library/grooming-and-shedding",
        permanent: true,
      },
      {
        source: "/:path*",
        has: [{ type: "host", value: "goldenchronicle.com" }],
        destination: "https://www.goldenchronicle.com/:path*",
        permanent: true,
      },
    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "*.supabase.co",
        pathname: "/storage/v1/object/**",
      },
      {
        protocol: "http",
        hostname: "127.0.0.1",
        port: "54321",
        pathname: "/storage/v1/object/**",
      },
      {
        protocol: "http",
        hostname: "localhost",
        port: "54321",
        pathname: "/storage/v1/object/**",
      },
    ],
  },
};

export default nextConfig;
