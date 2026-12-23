import type { NextConfig } from "next";
import createMDX from "@next/mdx";

const nextConfig: NextConfig = {
  output: "export", // static files in out/, uploaded by wrangler.jsonc
  images: { unoptimized: true }, // the image optimizer needs a server
  pageExtensions: ["ts", "tsx", "mdx"],
  experimental: {
    agentUpgrade: "security",
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default createMDX({})(nextConfig);
