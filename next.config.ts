import type { NextConfig } from "next";
import withSerwistInit from "@serwist/next";

const urlPrefix = process.env.URL_PREFIX
  ? `/${process.env.URL_PREFIX}`
  : undefined;

const withSerwist = withSerwistInit({
  swSrc: "src/app/sw.ts",
  swDest: "public/sw.js",
  cacheOnNavigation: true,
});

const nextConfig: NextConfig = {
  assetPrefix: urlPrefix,
  basePath: urlPrefix,
  trailingSlash: true,
  reactStrictMode: false,
  experimental: {
    agentFeedback: true,
  },
  compiler: {
    emotion: true,
  },
};

export default withSerwist(nextConfig);
