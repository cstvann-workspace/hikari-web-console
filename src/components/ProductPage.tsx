"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { getProduct, getRelated, money } from "@/lib/catalog";
import { useCart } from "@/lib/cart";
import { useI18n } from "@/lib/i18n";
import { Bottle } from "./Bottle";
import { ProductCard, Stars } from "./ProductCard";

export function ProductPage({ slug }: { slug: string }) {
  const { t, locale } = useI18n();
  const { add } = useCart();
  const product = getProduct(slug);
  const [sizeId, setSizeId] = useState(product?.sizes[0].id ?? "");
  const [qty, setQty] = useState(1);

  if (!product) {
    return (
      <div className="mx-auto max-w-lg px-4 py-24">
        <h1 className="font-display text-4xl">{t.missing}</h1>
        <Link href="/shop" className="mt-6 inline-flex rounded-full bg-forest px-5 py-3 text-ivory">
          {t.nav.shop}
        </Link>
      </div>
    );
  }

  const copy = product.copy[locale];
  const size = product.sizes.find((item) => item.id === sizeId) ?? product.sizes[0];
  const related = getRelated(product.slug);
  const badge = product.badge
    ? { best: t.best, new: t.new, set: t.setBadge }[product.badge]
    : null;

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <p className="text-sm text-ink/60">
        <Link href="/">{t.home}</Link>
        <span className="px-2">/</span>
        <Link href="/shop">{t.nav.shop}</Link>
        <span className="px-2">/</span>
        <Link href={`/shop?category=${product.category}`}>{t.categories[product.category]}</Link>
      </p>

      <div className="mt-6 grid items-start gap-8 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="flex min-h-[460px] items-center justify-center overflow-hidden rounded-[32px] bg-mist">
          {product.poster ? (
            <Image
              src="/images/relief-offer.jpg"
              alt={t.offerImageAlt}
              width={723}
              height={1024}
              className="max-h-[640px] w-full object-cover object-top"
              priority
            />
          ) : product.pair ? (
            <span className="relative block h-80 w-64">
              <Bottle label="#1a5c78" className="absolute bottom-0 left-0 h-64 -rotate-12" />
              <Bottle label="#1f7a3a" className="absolute right-0 bottom-0 h-72 rotate-6" />
            </span>
          ) : (
            <Bottle label={product.label} className="h-80" />
          )}
        </div>

        <div>
          <div className="flex flex-wrap gap-2">
            {badge ? (
              <span className="rounded-full bg-gold px-3 py-1 text-xs text-forest">{badge}</span>
            ) : null}
            {product.organic ? (
              <span className="rounded-full border border-moss px-3 py-1 text-xs text-moss">
                {t.organic}
              </span>
            ) : null}
            <span className="rounded-full border border-line px-3 py-1 text-xs">
              {t.scents[product.scent]}
            </span>
          </div>
          <h1 className="mt-3 font-display text-4xl sm:text-5xl">{copy.name}</h1>
          <p className="mt-2 text-clay">
            <Stars value={product.rating} /> {product.rating.toFixed(1)} · {product.reviews}{" "}
            {t.reviews}
          </p>
          <p className="mt-4 text-lg text-ink/75">{copy.summary}</p>
          <p className="mt-5">
            {size.compareAt ? (
              <span className="mr-2 text-ink/40 line-through">{money(size.compareAt)}</span>
            ) : null}
            <span className="font-display text-4xl">{money(size.price)}</span>
          </p>

          <p className="mt-6 text-sm text-ink/60">{t.size}</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {product.sizes.map((option) => (
              <button
                key={option.id}
                type="button"
                aria-pressed={option.id === size.id}
                onClick={() => setSizeId(option.id)}
                className={
                  option.id === size.id
                    ? "rounded-full bg-forest px-4 py-2 text-sm text-ivory"
                    : "rounded-full border border-line px-4 py-2 text-sm"
                }
              >
                {option.label}
              </button>
            ))}
          </div>

          <div className="mt-5 flex items-center gap-3">
            <span className="text-sm text-ink/60">{t.qty}</span>
            <button
              type="button"
              aria-label={t.decrease}
              onClick={() => setQty((current) => Math.max(1, current - 1))}
              className="h-10 w-10 rounded-full border border-line"
            >
              −
            </button>
            <span className="w-6 text-center">{qty}</span>
            <button
              type="button"
              aria-label={t.increase}
              onClick={() => setQty((current) => Math.min(9, current + 1))}
              className="h-10 w-10 rounded-full border border-line"
            >
              +
            </button>
          </div>

          <button
            type="button"
            onClick={() => add(product.slug, size.id, qty)}
            className="mt-6 w-full rounded-full bg-forest py-3 text-ivory sm:w-auto sm:px-8"
          >
            {t.add}
          </button>
          <div className="mt-4 flex flex-wrap gap-2">
            {product.benefits.map((id) => (
              <Link
                key={id}
                href={`/shop?benefit=${id}`}
                className="rounded-full bg-ivory px-3 py-1 text-sm text-moss"
              >
                {t.benefits[id]}
              </Link>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-10 grid gap-4 md:grid-cols-2">
        <Info title={t.aboutThis} body={copy.description} />
        <Info title={t.ingredients} items={copy.ingredients} />
        <Info title={t.howTo} items={copy.howTo} />
        <Info title={t.safety} body={copy.safety} />
      </div>

      <section className="mt-14">
        <h2 className="font-display text-3xl">{t.related}</h2>
        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {related.map((item) => (
            <ProductCard key={item.slug} product={item} />
          ))}
        </div>
      </section>
    </div>
  );
}

function Info({
  title,
  body,
  items,
}: {
  title: string;
  body?: string;
  items?: string[];
}) {
  return (
    <article className="rounded-[28px] border border-line bg-paper p-6">
      <h2 className="font-display text-2xl">{title}</h2>
      {body ? <p className="mt-3 text-ink/75">{body}</p> : null}
      {items ? (
        <ul className="mt-3 list-disc space-y-1 pl-5 text-ink/75">
          {items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      ) : null}
    </article>
  );
}
