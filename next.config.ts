import type { NextConfig } from "next";

// The site has no server code, so it builds to plain files in /out
// that any host can serve.
const config: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: {
    loader: "custom",
    loaderFile: "./lib/image-loader.ts",
    deviceSizes: [640, 1280],
    imageSizes: [],
  },
};

export default config;
