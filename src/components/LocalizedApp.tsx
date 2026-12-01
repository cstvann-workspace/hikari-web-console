import { cookies } from "next/headers";
import { Suspense } from "react";
import { CartDrawer } from "@/components/CartDrawer";
import { Providers } from "@/components/Providers";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import type { Locale } from "@/lib/locale";

export async function LocalizedApp({ children }: { children: React.ReactNode }) {
  const jar = await cookies();
  const stored = jar.get("hikari-locale")?.value;
  const locale: Locale = stored === "en" ? "en" : "km";

  return (
    <Providers initialLocale={locale}>
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:rounded-full focus:bg-paper focus:px-3 focus:py-2"
      >
        {locale === "km" ? "រំលងទៅមាតិកា" : "Skip to content"}
      </a>
      <Suspense fallback={<div className="h-28 bg-forest" />}>
        <SiteHeader />
      </Suspense>
      <main id="content" className="flex-1">
        {children}
      </main>
      <SiteFooter />
      <CartDrawer />
    </Providers>
  );
}
