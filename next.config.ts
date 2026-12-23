import type { NextConfig } from "next";

const basePath = (
  process.env.NEXT_PUBLIC_BASE_PATH ?? (process.env.NODE_ENV === "production" ? "/PortFolio" : "")
).replace(/\/$/, "");
const config: NextConfig = {
  output: "export",
  outputFileTracingRoot: process.cwd(),
  basePath,
  trailingSlash: true,
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
  images: { unoptimized: true },
  reactStrictMode: true,
  devIndicators: false,
};
export default config;
