import type { NextConfig } from "next";

const isGithubActions = process.env.GITHUB_ACTIONS === "true";
const isStaticExport = isGithubActions || process.env.EXPORT_STATIC === "true";

const nextConfig: NextConfig = {
  ...(isStaticExport
    ? {
        output: "export",
        images: { unoptimized: true },
        ...(isGithubActions
          ? {
              basePath: "/new-my-portfolio-3D",
              assetPrefix: "/new-my-portfolio-3D/",
            }
          : {}),
      }
    : {
        cacheComponents: true,
        partialPrefetching: true,
      }),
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
