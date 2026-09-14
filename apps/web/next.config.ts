import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  agentRules: false,
  transpilePackages: ["@decoup/api-client", "@decoup/contracts", "@decoup/ui"],
};

export default nextConfig;
