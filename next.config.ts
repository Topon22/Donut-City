import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  /* config options here */
  typescript: {
    ignoreBuildErrors: true,
  },
  reactStrictMode: false,
  allowedDevOrigins: [
    "preview-chat-458b661d-1109-4d39-b543-56deeb07a64a.space-z.ai",
  ],
};

export default nextConfig;
