"use client";

import Link from "next/link";
import { useState } from "react";
import { money, type Product } from "@/lib/catalog";
import { useCart } from "@/lib/cart";
import { useI18n } from "@/lib/i18n";
import { Bottle } from "./Bottle";

export function ProductCard({ product }: { product: Product }) {
  const { t, locale } = useI18n();
  const { add } = useCart();
  const [sizeId, setSizeId] = useState(product.sizes[0].id);
  const copy = product.copy[locale];
  const size = product.sizes.find((item) => item.id === sizeId) ?? product.sizes[0];
  const badge = product.badge
    ? { best: t.best, new: t.new, set: t.setBadge }[product.badge]
    : null;

  return (
    <article className="flex h-full flex-col rounded-[28px] border border-line bg-paper p-4">
      <Link href={`/product/${product.slug}`} className="relative block">
        {badge ? (
          <span className="absolute top-3 left-3 z-10 rounded-full bg-gold px-2.5 py-1 text-xs text-forest">
            {badge}
          </span>
        ) : null}
        <div className="flex h-56 items-end justify-center rounded-3xl bg-mist">
          {product.pair ? (
            <span className="relative block h-52 w-40">
              <Bottle label="#1a5c78" className="absolute bottom-0 left-0 h-44 -rotate-12" />
              <Bottle label="#1f7a3a" className="absolute right-0 bottom-0 h-48 rotate-6" />
            </span>
          ) : (
            <Bottle label={product.label} className="h-52" />
          )}
        </div>
        <h3 className="mt-4 font-display text-2xl leading-tight">{copy.name}</h3>
      </Link>
      <p className="mt-1 line-clamp-2 text-sm text-ink/70">{copy.summary}</p>
      <p className="mt-2 text-sm text-clay">
        <Stars value={product.rating} /> {product.rating.toFixed(1)} · {product.reviews}{" "}
        {t.reviews}
      </p>
      <div className="mt-3 flex flex-wrap gap-1.5">
        {product.sizes.map((option) => (
          <button
            key={option.id}
            type="button"
            aria-pressed={option.id === size.id}
            onClick={() => setSizeId(option.id)}
            className={
              option.id === size.id
                ? "rounded-full bg-forest px-2.5 py-1 text-xs text-ivory"
                : "rounded-full border border-line px-2.5 py-1 text-xs"
            }
          >
            {option.label}
          </button>
        ))}
      </div>
      <div className="mt-auto flex items-end justify-between gap-3 pt-4">
        <p>
          {size.compareAt ? (
            <span className="mr-2 text-sm text-ink/40 line-through">
              {money(size.compareAt)}
            </span>
          ) : null}
          <span className="font-display text-2xl">{money(size.price)}</span>
        </p>
        <button
          type="button"
          onClick={() => add(product.slug, size.id)}
          className="rounded-full bg-forest px-4 py-2 text-sm text-ivory"
        >
          {t.add}
        </button>
      </div>
    </article>
  );
}

export function Stars({ value }: { value: number }) {
  const full = Math.round(value);
  return (
    <span aria-label={`${value} / 5`} className="text-gold">
      {"★".repeat(full)}
      <span className="text-ink/20">{"★".repeat(5 - full)}</span>
    </span>
  );
}
