import type { NextConfig } from "next";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  // Export a fully static site (no Node.js server required for deployment)
  output: "export",
  // Generate folder/index.html files so GitHub Pages serves every route cleanly
  trailingSlash: true,
  // Prefix routes and assets when deployed under a subpath like /astu-study-hub
  ...(basePath ? { basePath, assetPrefix: basePath } : {}),
  // Static export does not include Next.js runtime image optimization
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
