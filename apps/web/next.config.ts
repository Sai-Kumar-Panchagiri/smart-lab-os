import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  transpilePackages: [
    "@smart-lab-os/core",
    "@smart-lab-os/validation",
    "@smart-lab-os/api-client",
    "@smart-lab-os/design-tokens"
  ]
};

export default nextConfig;
