import { Wordmark } from "@/components/brand/wordmark";
import { Container } from "@/components/layout/container";
import { CtaLink } from "@/components/ui/cta-link";
import { DesktopNavigation } from "@/components/navigation/desktop-navigation";
import { MobileNavigation } from "@/components/navigation/mobile-navigation";
import type { SiteChrome } from "@/lib/queries/site-chrome";

export function SiteHeader({ navigation }: { navigation: SiteChrome }) {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/90">
      <Container className="relative flex h-[4.75rem] items-center justify-between gap-4">
        <Wordmark />

        <div className="hidden min-[1120px]:flex min-[1120px]:items-center min-[1120px]:gap-4">
          <DesktopNavigation navigation={navigation} />
          <CtaLink href="/get-a-quote" showArrow={false} className="h-11 px-5">
            Get a Quote
          </CtaLink>
        </div>

        <div className="min-[1120px]:hidden">
          <MobileNavigation navigation={navigation} />
        </div>
      </Container>
    </header>
  );
}
