import type { NextConfig } from "next";
import redirectMap from "./content/redirects.json";

/** Old pages that the client's SEO plan permanently redirects (mirrors the site's .htaccess). */
const legacyRedirects = Object.entries(redirectMap as Record<string, string>).map(([from, to]) => ({
  source: "/" + from.split(" ").map(encodeURIComponent).join("%20"),
  destination: to,
  permanent: true,
}));

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  async redirects() {
    return [...legacyRedirects, { source: "/index.html", destination: "/", permanent: true }];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
