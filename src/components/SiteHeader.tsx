"use client";

import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { FormEvent, useState } from "react";
import { useCart } from "@/lib/cart";
import { useI18n } from "@/lib/i18n";
import type { Locale } from "@/lib/locale";
import { LogoMark } from "./Logo";

const links = [
  { href: "/shop", key: "shop" as const },
  { href: "/shop?category=singles", key: "oils" as const, category: "singles" },
  { href: "/shop?category=massage", key: "massage" as const, category: "massage" },
  { href: "/shop?category=bath", key: "body" as const, category: "bath" },
  { href: "/shop?category=sets", key: "sets" as const, category: "sets" },
  { href: "/about", key: "story" as const },
];

export function SiteHeader() {
  const { t, locale, setLocale } = useI18n();
  const { count, setOpen } = useCart();
  const pathname = usePathname();
  const params = useSearchParams();
  const router = useRouter();
  const query = params.get("q") ?? "";
  const here = `${pathname}?${params.toString()}`;
  const [openOn, setOpenOn] = useState<string | null>(null);
  const menuOpen = openOn === here;

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const next = new URLSearchParams(pathname === "/shop" ? params.toString() : "");
    const value = String(new FormData(event.currentTarget).get("q") ?? "").trim();
    if (value) next.set("q", value);
    else next.delete("q");
    setOpenOn(null);
    router.push(next.size ? `/shop?${next.toString()}` : "/shop");
  };

  const currentCategory = params.get("category");

  return (
    <div className="sticky top-0 z-30">
      <Link
        href="/product/relief-set"
        className="block bg-forest px-4 py-2 text-center text-sm text-ivory"
      >
        {t.announce} <span className="text-gold">{t.announceCta}</span>
      </Link>
      <header className="border-b border-line bg-ivory/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-3">
          <Link href="/" className="flex items-center gap-2">
            <LogoMark />
            <span className="hidden leading-tight sm:block">
              <span className="block font-display text-lg tracking-wide">HIKARI</span>
              <span className="block text-xs text-moss">ហ៊ីការី</span>
            </span>
          </Link>

          <nav className="ml-4 hidden items-center gap-4 lg:flex">
            {links.map((link) => {
              const active = link.href.startsWith("/shop")
                ? pathname === "/shop" && (link.category ?? null) === currentCategory
                : pathname === link.href;
              return (
                <Link
                  key={link.key}
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={active ? "text-moss" : "text-ink/80 hover:text-ink"}
                >
                  {t.nav[link.key]}
                </Link>
              );
            })}
          </nav>

          <form onSubmit={submit} className="ml-auto hidden min-w-0 md:block">
            <label className="sr-only" htmlFor="site-search">
              {t.search}
            </label>
            <input
              id="site-search"
              key={query}
              name="q"
              defaultValue={query}
              placeholder={t.searchPlaceholder}
              className="w-48 rounded-full border border-line bg-paper px-4 py-2 text-sm outline-none focus:border-moss lg:w-64"
            />
          </form>

          <LanguageSwitch locale={locale} setLocale={setLocale} />

          <button
            type="button"
            onClick={() => setOpen(true)}
            className="relative rounded-full border border-line bg-paper px-3 py-2 text-sm"
          >
            {t.cart}
            {count > 0 ? (
              <span className="ml-2 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-sun px-1 text-xs text-white">
                {count}
              </span>
            ) : null}
          </button>

          <button
            type="button"
            className="rounded-full border border-line px-3 py-2 text-sm lg:hidden"
            aria-expanded={menuOpen}
            onClick={() => setOpenOn(menuOpen ? null : here)}
          >
            {menuOpen ? t.close : t.menu}
          </button>
        </div>

        {menuOpen ? (
          <div className="border-t border-line px-4 py-4 lg:hidden">
            <form onSubmit={submit} className="mb-4 md:hidden">
              <label className="sr-only" htmlFor="mobile-search">
                {t.search}
              </label>
              <input
                id="mobile-search"
                key={`mobile-${query}`}
                name="q"
                defaultValue={query}
                placeholder={t.searchPlaceholder}
                className="w-full rounded-full border border-line bg-paper px-4 py-2 text-sm"
              />
            </form>
            <div className="grid gap-3">
              {links.map((link) => (
                <Link key={link.key} href={link.href} className="text-lg" onClick={() => setOpenOn(null)}>
                  {t.nav[link.key]}
                </Link>
              ))}
            </div>
          </div>
        ) : null}
      </header>
    </div>
  );
}

function LanguageSwitch({
  locale,
  setLocale,
}: {
  locale: Locale;
  setLocale: (locale: Locale) => void;
}) {
  return (
    <div className="flex rounded-full border border-line bg-paper p-1 text-xs">
      <button
        type="button"
        aria-pressed={locale === "km"}
        onClick={() => setLocale("km")}
        className={
          locale === "km"
            ? "rounded-full bg-forest px-2.5 py-1 text-ivory"
            : "rounded-full px-2.5 py-1"
        }
      >
        ខ្មែរ
      </button>
      <button
        type="button"
        aria-pressed={locale === "en"}
        onClick={() => setLocale("en")}
        className={
          locale === "en"
            ? "rounded-full bg-forest px-2.5 py-1 text-ivory"
            : "rounded-full px-2.5 py-1"
        }
      >
        EN
      </button>
    </div>
  );
}
