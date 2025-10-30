import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  webpack(config) {
    // Disable persistent file caching → biar warning hilang
    config.cache = {
      type: "memory",
    };

    // SVG loader
    config.module.rules.push({
      test: /\.svg$/,
      use: ["@svgr/webpack"],
    });

    return config;
  },
  turbopack: {
    rules: {
      "*.svg": {
        loaders: ["@svgr/webpack"],
        as: "*.js",
      },
    },
  },
};

export default nextConfig;
