"use client";

import Image from "next/image";
import Link from "next/link";
import { FormEvent, useState } from "react";
import { benefitIds, categoryIds, products } from "@/lib/catalog";
import { useCart } from "@/lib/cart";
import { useI18n } from "@/lib/i18n";
import { Bottle } from "./Bottle";
import { ProductCard } from "./ProductCard";

const tileTone: Record<string, string> = {
  massage: "bg-forest text-ivory",
  singles: "bg-mist",
  blends: "bg-[#efe2c9]",
  "roll-ons": "bg-[#f3e4ea]",
  bath: "bg-[#e7f0ea]",
  sets: "bg-gold text-forest",
  carriers: "bg-[#efe6da]",
};

export function HomePage() {
  const { t } = useI18n();
  const { add } = useCart();
  const [joined, setJoined] = useState(false);
  const featured = products
    .filter((product) => product.featured <= 4)
    .sort((a, b) => a.featured - b.featured);

  const join = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const email = String(data.get("email") ?? "");
    if (email) sessionStorage.setItem("hikari-note-email", email);
    setJoined(true);
  };

  return (
    <div>
      <section className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-10 lg:grid-cols-[1.1fr_0.9fr] lg:py-16">
        <div>
          <p className="text-sm text-moss">{t.heroKicker}</p>
          <h1 className="mt-3 max-w-xl font-display text-4xl text-balance sm:text-6xl">
            {t.heroTitle}
          </h1>
          <p className="mt-5 max-w-xl text-lg text-ink/75">{t.heroBody}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link href="/shop" className="rounded-full bg-forest px-5 py-3 text-ivory">
              {t.heroPrimary}
            </Link>
            <Link
              href="/product/relief-set"
              className="rounded-full border border-forest/15 bg-paper px-5 py-3"
            >
              {t.heroSecondary}
            </Link>
          </div>
          <dl className="mt-8 grid grid-cols-3 gap-3">
            {[
              [t.statA, t.statALabel],
              [t.statB, t.statBLabel],
              [t.statC, t.statCLabel],
            ].map(([value, label]) => (
              <div key={label} className="rounded-2xl border border-line bg-paper px-3 py-3">
                <dt className="font-display text-xl text-forest sm:text-2xl">{value}</dt>
                <dd className="text-xs text-ink/60 sm:text-sm">{label}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative overflow-hidden rounded-[36px] bg-forest px-6 py-10 text-ivory">
          <div className="absolute -top-16 -right-16 h-56 w-56 rounded-full bg-moss/50" />
          <div className="absolute -bottom-10 left-6 h-36 w-36 rounded-full bg-gold/15" />
          <div className="relative mx-auto h-80 max-w-sm">
            <Bottle label="#1a5c78" className="absolute bottom-0 left-2 h-64 -rotate-12" />
            <Bottle label="#1f7a3a" className="absolute right-0 bottom-0 h-72 rotate-6" />
            <div className="absolute top-2 left-1/2 -translate-x-1/2 rounded-full bg-gold px-5 py-3 text-center text-forest">
              <p className="font-display text-3xl">$38</p>
              <p className="text-xs">{t.setBadge}</p>
            </div>
          </div>
          <ul className="relative mt-4 flex flex-wrap justify-center gap-2 text-xs text-ivory/80">
            {t.heroNotes.map((note) => (
              <li key={note} className="rounded-full border border-white/15 px-3 py-1">
                {note}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <div className="overflow-hidden border-y border-line bg-paper py-3">
        <div className="ticker-track flex w-max gap-8 px-4 text-sm text-moss">
          {[...t.ticker, ...t.ticker].map((item, index) => (
            <span key={`${item}-${index}`} className="flex items-center gap-8">
              {item}
              <span className="text-gold" aria-hidden>
                ●
              </span>
            </span>
          ))}
        </div>
      </div>

      <section className="mx-auto max-w-6xl px-4 py-14">
        <p className="text-sm text-moss">{t.categoriesKicker}</p>
        <h2 className="mt-2 font-display text-4xl">{t.categoriesTitle}</h2>
        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {categoryIds.map((id, index) => (
            <Link
              key={id}
              href={`/shop?category=${id}`}
              className={`flex min-h-36 flex-col justify-between rounded-[28px] p-5 ${tileTone[id]} ${
                index === 0 ? "sm:col-span-2" : ""
              }`}
            >
              <span className="text-sm opacity-70">0{index + 1}</span>
              <span>
                <span className="block font-display text-3xl">{t.categories[id]}</span>
                <span className="mt-1 block text-sm opacity-80">{t.categoryBlurb[id]}</span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-6">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-sm text-moss">{t.featuredKicker}</p>
            <h2 className="mt-2 font-display text-4xl">{t.featuredTitle}</h2>
          </div>
          <Link href="/shop" className="text-sm text-moss">
            {t.viewAll}
          </Link>
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl items-center gap-8 px-4 py-14 lg:grid-cols-2">
        <div className="overflow-hidden rounded-[32px] border border-line bg-forest">
          <Image
            src="/images/relief-offer.jpg"
            alt={t.offerImageAlt}
            width={723}
            height={1024}
            className="h-full max-h-[640px] w-full object-cover object-top"
          />
        </div>
        <div>
          <p className="text-sm text-moss">{t.offerKicker}</p>
          <h2 className="mt-2 font-display text-4xl sm:text-5xl">{t.offerTitle}</h2>
          <p className="mt-4 text-lg text-ink/75">{t.offerBody}</p>
          <button
            type="button"
            onClick={() => add("relief-set", "set")}
            className="mt-6 rounded-full bg-gold px-5 py-3 font-medium text-forest"
          >
            {t.offerCta}
          </button>
        </div>
      </section>

      <section id="ritual" className="mx-auto max-w-6xl px-4 pb-4">
        <div className="rounded-[32px] bg-forest px-6 py-10 text-ivory sm:px-10">
          <p className="text-sm text-gold">{t.ritualKicker}</p>
          <h2 className="mt-2 font-display text-4xl">{t.ritualTitle}</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {t.steps.map((step) => (
              <article key={step.n}>
                <p className="font-display text-3xl text-gold">{step.n}</p>
                <h3 className="mt-2 text-xl">{step.title}</h3>
                <p className="mt-2 text-sm text-ivory/75">{step.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14">
        <p className="text-sm text-moss">{t.guideKicker}</p>
        <h2 className="mt-2 font-display text-4xl">{t.guideTitle}</h2>
        <div className="mt-6 flex flex-wrap gap-2">
          {benefitIds.map((id) => (
            <Link
              key={id}
              href={`/shop?benefit=${id}`}
              className="rounded-full border border-line bg-paper px-4 py-2 hover:border-moss"
            >
              {t.benefits[id]}
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-4">
        <div className="rounded-[32px] border border-line bg-paper px-6 py-8 sm:px-10">
          <p className="text-sm text-moss">{t.newsletterKicker}</p>
          <h2 className="mt-2 font-display text-3xl">{t.newsletterTitle}</h2>
          <p className="mt-2 max-w-xl text-ink/70">{t.newsletterBody}</p>
          {joined ? (
            <p className="mt-4 text-moss">{t.newsletterDone}</p>
          ) : (
            <form onSubmit={join} className="mt-5 flex flex-col gap-3 sm:flex-row">
              <label className="sr-only" htmlFor="note-email">
                {t.email}
              </label>
              <input
                id="note-email"
                name="email"
                type="email"
                required
                placeholder={t.newsletterPlaceholder}
                className="w-full rounded-full border border-line bg-ivory px-4 py-3 sm:max-w-sm"
              />
              <button type="submit" className="rounded-full bg-forest px-5 py-3 text-ivory">
                {t.newsletterButton}
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
