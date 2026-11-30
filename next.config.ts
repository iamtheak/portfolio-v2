import type { NextConfig } from "next";
import { PROJECT_TV_MODEL } from "./src/lib/project-tv";

const nextConfig: NextConfig = {
  /* config options here */
  reactCompiler: true,
  async headers() {
    return [
      {
        source: PROJECT_TV_MODEL,
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
    ];
  },
};

export default nextConfig;
