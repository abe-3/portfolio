import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Stops `next dev` from writing extra files into the repo.
  agentRules: false,
};

export default nextConfig;
