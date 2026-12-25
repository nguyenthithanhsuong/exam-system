import type { NextConfig } from "next";
import { resolve } from "node:path";
const workspaceRoot = resolve(process.cwd(), "..");
const config: NextConfig = {
  ...(process.env.EXAM_LIVE_DEV === "1" ? { distDir: ".next-live" } : { output: "export" as const }),
  turbopack: { root: workspaceRoot },
  outputFileTracingRoot: workspaceRoot,
  trailingSlash: true,
  images: { unoptimized: true },
  poweredByHeader: false,
  // The remaining imperative workflow modules have one lifecycle per document.
  reactStrictMode: false,
};
export default config;
