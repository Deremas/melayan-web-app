import type { MetadataRoute } from "next";

import { publishedPublicPaths } from "@/lib/content/site-chrome";
import { publicEnv } from "@/lib/env";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = new URL(publicEnv.NEXT_PUBLIC_SITE_URL).origin;
  const now = new Date();

  return publishedPublicPaths.map((path) => ({
    url: new URL(path, base).toString(),
    lastModified: now,
    changeFrequency:
      path === "/" ? "weekly" : path.startsWith("/news") ? "monthly" : "monthly",
    priority:
      path === "/"
        ? 1
        : path === "/businesses" || path === "/products"
          ? 0.9
          : path.startsWith("/products/")
            ? 0.8
            : 0.7,
  }));
}
