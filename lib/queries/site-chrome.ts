import "server-only";

import {
  publishedPublicPaths,
  siteChromeContent,
  type SiteChrome,
} from "@/lib/content/site-chrome";

export type {
  PublicBusinessNavigationItem,
  PublicNavigationItem,
  SiteChrome,
} from "@/lib/content/site-chrome";

export async function getSiteChrome(): Promise<SiteChrome> {
  return siteChromeContent;
}

export async function isPublicPage(routePath: string) {
  return (publishedPublicPaths as readonly string[]).includes(routePath);
}
