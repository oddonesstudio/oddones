import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  transpilePackages: ["@oddones/ui"],
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
