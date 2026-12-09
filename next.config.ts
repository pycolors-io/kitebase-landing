import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactCompiler: true,

  transpilePackages: ["@pycolors/ui", "@pycolors/tokens"],
};

export default nextConfig;
