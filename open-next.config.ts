import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import staticAssetsIncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache";

// Every page is prerendered and never revalidated, so the Worker serves the HTML made at build time from its static
// assets instead of rendering it again on each visit. No R2 or KV bindings are needed. The build script copies the
// pages into the assets (`populateCache`), so they are there whichever deploy command is used.
// Do not turn on `enableCacheInterception`: with the Next.js 16 segment prefetch it doubled the prefetch requests on
// a repeat visit and left half of them unfinished.
// `pnpm run build` runs `opennextjs-cloudflare build`, which calls this plain Next.js build first.
// (Without buildCommand it would call `pnpm run build` again and loop.)
const config = {
  ...defineCloudflareConfig({ incrementalCache: staticAssetsIncrementalCache }),
  buildCommand: "next build",
};

export default config;
