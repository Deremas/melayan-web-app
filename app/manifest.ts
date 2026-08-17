import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Melayan",
    short_name: "Melayan",
    description: "Melayan manufacturing, agro-processing, water, packaging, development, and distribution businesses in Ethiopia.",
    start_url: "/",
    display: "standalone",
    background_color: "#f7f6f1",
    theme_color: "#173d31",
    icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml" }],
  };
}
