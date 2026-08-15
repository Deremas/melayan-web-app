import type { Metadata } from "next";
import { publicEnv } from "@/lib/env";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(publicEnv.NEXT_PUBLIC_SITE_URL),
  title: {
    default: "Melayan | Manufacturing, Agro Processing & Nova Water Ethiopia",
    template: "%s | Melayan",
  },
  description:
    "Explore Melayan manufacturing businesses in Ethiopia, including Nova Water, agro-processing products, packaging, distribution, and business enquiries.",
  applicationName: "Melayan",
  authors: [{ name: "Melayan" }],
  creator: "Melayan",
  publisher: "Melayan",
  keywords: ["Melayan", "Nova Water Ethiopia", "Ethiopia manufacturing", "agro processing Ethiopia", "water and beverages Ethiopia"],
  category: "business",
  referrer: "origin-when-cross-origin",
  formatDetection: { email: false, address: false, telephone: false },
  icons: { icon: "/favicon.ico" },
  manifest: "/manifest.webmanifest",
  openGraph: {
    type: "website",
    locale: "en_ET",
    siteName: "Melayan",
    title: "Melayan | Manufacturing, Agro Processing & Nova Water Ethiopia",
    description: "Explore Melayan businesses, products, corporate information, and enquiry paths in Ethiopia.",
    url: "/",
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="h-full antialiased" data-scroll-behavior="smooth">
      <body className="flex min-h-full flex-col">{children}</body>
    </html>
  );
}
