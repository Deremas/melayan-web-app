export type PublicNavigationItem = {
  label: string;
  href: string;
  external: boolean;
};

export type PublicBusinessNavigationItem = PublicNavigationItem & {
  accent: "water" | "agro" | "industry" | "real-estate" | "transport" | "recycling";
};

export type SiteChrome = {
  primary: PublicNavigationItem[];
  businesses: PublicBusinessNavigationItem[];
  footer: PublicNavigationItem[];
  opportunities: PublicNavigationItem[];
  companies: string[];
  socialLinks: PublicNavigationItem[];
};

export const siteChromeContent: SiteChrome = {
  primary: [
    { label: "Home", href: "/", external: false },
    { label: "About", href: "/about", external: false },
    { label: "Products", href: "/products", external: false },
    { label: "Quality", href: "/quality", external: false },
    { label: "Contact", href: "/contact", external: false },
  ],
  businesses: [
    { label: "Water & Beverages", href: "/businesses/water-beverages", accent: "water", external: false },
    { label: "Nova Water", href: "/businesses/water-beverages/nova-water", accent: "water", external: false },
    { label: "Agro Processing", href: "/businesses/agro-processing", accent: "agro", external: false },
  ],
  footer: [
    { label: "About", href: "/about", external: false },
    { label: "Quality", href: "/quality", external: false },
  ],
  opportunities: [
    { label: "Get a Quote", href: "/get-a-quote", external: false },
    { label: "Become an Agent", href: "/become-an-agent", external: false },
    { label: "Contact", href: "/contact", external: false },
  ],
  companies: [
    "MELAYAN MANUFACTURING PLC",
    "MELEX PLC",
    "BONANZA CONSTRUCTION, INDUSTRY & TRANSPORT PLC",
  ],
  socialLinks: [],
};

/** Routes with approved public content. Unpublished business profiles stay off the sitemap. */
export const publishedPublicPaths = [
  "/",
  "/about",
  "/businesses",
  "/businesses/water-beverages",
  "/businesses/water-beverages/nova-water",
  "/businesses/agro-processing",
  "/products",
  "/products/nova-water-10l",
  "/products/nova-water-15l",
  "/products/nova-water-20l",
  "/products/sunflower-oil",
  "/products/soybean-oil",
  "/products/soybean-meal",
  "/quality",
  "/news",
  "/contact",
  "/get-a-quote",
  "/corporate-supply",
  "/become-an-agent",
] as const;
