"use client";

import Link from "next/link";
import { useI18n } from "@/lib/i18n";
import { LogoMark } from "./Logo";

export function SiteFooter() {
  const { t } = useI18n();
  return (
    <footer className="mt-16 border-t border-line bg-forest text-ivory">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-2">
            <LogoMark className="h-9 w-9" />
            <span className="font-display text-xl">HIKARI</span>
          </div>
          <p className="mt-3 text-sm text-ivory/75">{t.footerNote}</p>
        </div>
        <div>
          <p className="text-gold">{t.footerShop}</p>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              <Link href="/shop">{t.nav.shop}</Link>
            </li>
            <li>
              <Link href="/shop?category=singles">{t.nav.oils}</Link>
            </li>
            <li>
              <Link href="/shop?category=massage">{t.nav.massage}</Link>
            </li>
            <li>
              <Link href="/shop?category=sets">{t.nav.sets}</Link>
            </li>
          </ul>
        </div>
        <div>
          <p className="text-gold">{t.footerHouse}</p>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              <Link href="/about">{t.nav.story}</Link>
            </li>
            <li>
              <Link href="/about#contact">{t.contactTitle}</Link>
            </li>
            <li>
              <Link href="/#ritual">{t.ritualTitle}</Link>
            </li>
          </ul>
        </div>
        <div>
          <p className="text-gold">Phnom Penh</p>
          <p className="mt-3 text-sm text-ivory/75">hello@hikari.shop</p>
          <p className="text-sm text-ivory/75">ខ្មែរ · English</p>
        </div>
      </div>
      <div className="border-t border-white/10 px-4 py-4 text-center text-xs text-ivory/60">
        © 2026 HIKARI. {t.rights}
      </div>
    </footer>
  );
}
