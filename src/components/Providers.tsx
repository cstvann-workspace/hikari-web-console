"use client";

import type { ReactNode } from "react";
import { CartProvider } from "@/lib/cart";
import { I18nProvider } from "@/lib/i18n";
import type { Locale } from "@/lib/locale";

export function Providers({
  initialLocale,
  children,
}: {
  initialLocale: Locale;
  children: ReactNode;
}) {
  return (
    <I18nProvider initialLocale={initialLocale}>
      <CartProvider>{children}</CartProvider>
    </I18nProvider>
  );
}
