import type { MetadataRoute } from "next";

import { publishedPublicPaths } from "@/lib/content/site-chrome";
import { siteOrigin } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteOrigin();
  const now = new Date();

  return publishedPublicPaths.map((path) => {
    const url = path === "/" ? `${base}/` : `${base}${path}/`;
    return {
      url,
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
    };
  });
}
