export const siteConfig = {
  url: "https://melayanmanufacturing.com",
  name: "Melayan",
  contactEndpoint: "/contact.php",
} as const;

export function absoluteUrl(pathOrUrl: string) {
  return new URL(pathOrUrl, siteConfig.url).toString();
}

export function siteOrigin() {
  return new URL(siteConfig.url).origin;
}
