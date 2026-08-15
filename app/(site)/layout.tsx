import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/navigation/site-header";
import { BackToTop } from "@/components/navigation/back-to-top";
import { JsonLd } from "@/components/seo/json-ld";
import { getSiteStructuredData } from "@/lib/queries/seo";
import { getSiteChrome } from "@/lib/queries/site-chrome";

export default async function SiteLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const [chrome, structuredData] = await Promise.all([getSiteChrome(), getSiteStructuredData()]);

  return (
    <div className="flex min-h-screen flex-col">
      <JsonLd data={structuredData} />
      <SiteHeader navigation={chrome} />
      <div className="flex flex-1 flex-col">{children}</div>
      <SiteFooter navigation={chrome} />
      <BackToTop />
    </div>
  );
}
