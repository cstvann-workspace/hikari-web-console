"use client";

import { useRouter, useSearchParams } from "next/navigation";
import {
  benefitIds,
  categoryIds,
  fromPrice,
  products,
  scentIds,
  sizeIds,
} from "@/lib/catalog";
import { useI18n } from "@/lib/i18n";
import { ProductCard } from "./ProductCard";

const sorts = ["featured", "price-asc", "price-desc", "name", "rating"] as const;
const prices = ["any", "under-15", "under-25", "over-25"] as const;

function pick<T extends string>(value: string | null, allowed: readonly T[], fallback: T) {
  if (value && (allowed as readonly string[]).includes(value)) return value as T;
  return fallback;
}

export function ShopPage() {
  const { t, locale } = useI18n();
  const params = useSearchParams();
  const router = useRouter();

  const category = pick(params.get("category"), ["all", ...categoryIds] as const, "all");
  const scent = pick(params.get("scent"), ["all", ...scentIds] as const, "all");
  const benefit = pick(params.get("benefit"), ["all", ...benefitIds] as const, "all");
  const size = pick(params.get("size"), ["all", ...sizeIds] as const, "all");
  const price = pick(params.get("price"), prices, "any");
  const sort = pick(params.get("sort"), sorts, "featured");
  const q = params.get("q")?.trim() ?? "";

  const setParam = (key: string, value: string) => {
    const next = new URLSearchParams(params.toString());
    const clearing =
      value === "" ||
      value === "all" ||
      value === "any" ||
      (key === "sort" && value === "featured");
    if (clearing) next.delete(key);
    else next.set(key, value);
    const query = next.toString();
    router.replace(query ? `/shop?${query}` : "/shop", { scroll: false });
  };

  const tokens = q.toLowerCase().split(/\s+/).filter(Boolean);
  const filtered = products.filter((product) => {
    if (category !== "all" && product.category !== category) return false;
    if (scent !== "all" && product.scent !== scent) return false;
    if (benefit !== "all" && !product.benefits.includes(benefit)) return false;
    if (size !== "all" && !product.sizes.some((option) => option.id === size)) return false;
    const start = fromPrice(product);
    if (price === "under-15" && start >= 15) return false;
    if (price === "under-25" && start >= 25) return false;
    if (price === "over-25" && start < 25) return false;
    if (tokens.length) {
      const hay =
        `${product.copy.en.name} ${product.copy.km.name} ${product.copy.en.summary} ${product.copy.km.summary}`.toLowerCase();
      if (!tokens.every((token) => hay.includes(token))) return false;
    }
    return true;
  });

  const listed = filtered.slice().sort((a, b) => {
    if (sort === "price-asc") return fromPrice(a) - fromPrice(b);
    if (sort === "price-desc") return fromPrice(b) - fromPrice(a);
    if (sort === "name") {
      return a.copy[locale].name.localeCompare(b.copy[locale].name, locale === "km" ? "km" : "en");
    }
    if (sort === "rating") return b.rating - a.rating || a.featured - b.featured;
    return a.featured - b.featured;
  });

  const title = q
    ? `${t.resultsFor} “${q}”`
    : category === "all"
      ? t.shopTitle
      : t.categories[category];
  const blurb = t.categoryBlurb[category === "all" ? "all" : category];
  const filtersOn =
    category !== "all" ||
    scent !== "all" ||
    benefit !== "all" ||
    size !== "all" ||
    price !== "any" ||
    Boolean(q);

  const sortLabel = {
    featured: t.sortFeatured,
    "price-asc": t.sortPriceAsc,
    "price-desc": t.sortPriceDesc,
    name: t.sortName,
    rating: t.sortRating,
  }[sort];

  return (
    <div>
      <section className="bg-forest text-ivory">
        <div className="mx-auto max-w-6xl px-4 py-12">
          <p className="text-sm text-gold">{t.categoriesKicker}</p>
          <h1 className="mt-2 max-w-3xl font-display text-4xl sm:text-5xl">{title}</h1>
          <p className="mt-3 max-w-2xl text-ivory/75">{blurb}</p>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 py-6">
        <div className="flex gap-2 overflow-x-auto pb-3">
          {(["all", ...categoryIds] as const).map((id) => (
            <button
              key={id}
              type="button"
              aria-pressed={category === id}
              onClick={() => setParam("category", id)}
              className={
                category === id
                  ? "shrink-0 rounded-full bg-forest px-4 py-2 text-sm text-ivory"
                  : "shrink-0 rounded-full border border-line bg-paper px-4 py-2 text-sm"
              }
            >
              {t.categories[id]}
            </button>
          ))}
        </div>

        <div className="mt-2 flex flex-col gap-3 border-y border-line py-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-2">
            {benefitIds.map((id) => (
              <FilterChip
                key={id}
                pressed={benefit === id}
                onClick={() => setParam("benefit", benefit === id ? "all" : id)}
              >
                {t.benefits[id]}
              </FilterChip>
            ))}
          </div>
          <label className="flex items-center gap-2 text-sm">
            <span className="text-ink/60">{t.sortLabel}</span>
            <select
              value={sort}
              aria-label={t.sortLabel}
              onChange={(event) => setParam("sort", event.target.value)}
              className="rounded-full border border-line bg-paper px-3 py-2"
            >
              {sorts.map((id) => (
                <option key={id} value={id}>
                  {sortLabelFor(t, id)}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className="mt-4 grid gap-4 md:grid-cols-3">
          <SelectFilter
            label={t.scent}
            value={scent}
            onChange={(value) => setParam("scent", value)}
            options={[
              ["all", t.categories.all],
              ...scentIds.map((id) => [id, t.scents[id]] as const),
            ]}
          />
          <SelectFilter
            label={t.size}
            value={size}
            onChange={(value) => setParam("size", value)}
            options={[
              ["all", t.categories.all],
              ["10", "10 mL"],
              ["30", "30 mL"],
              ["100", "100 mL"],
              ["150", "150 mL"],
              ["500", "500 mL"],
              ["set", "2 × 150 mL"],
            ]}
          />
          <SelectFilter
            label={t.price}
            value={price}
            onChange={(value) => setParam("price", value)}
            options={[
              ["any", t.priceAny],
              ["under-15", t.priceUnder15],
              ["under-25", t.priceUnder25],
              ["over-25", t.priceOver25],
            ]}
          />
        </div>

        <div className="mt-5 flex items-center justify-between gap-3">
          <p className="text-sm text-ink/70">
            {listed.length} {t.products}
            {sort !== "featured" ? ` · ${sortLabel}` : ""}
          </p>
          {filtersOn ? (
            <button
              type="button"
              onClick={() => router.replace("/shop", { scroll: false })}
              className="text-sm text-sun"
            >
              {t.clear}
            </button>
          ) : null}
        </div>

        {listed.length === 0 ? (
          <p className="py-16 text-center font-display text-3xl">{t.emptyShop}</p>
        ) : (
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {listed.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function sortLabelFor(
  t: ReturnType<typeof useI18n>["t"],
  id: (typeof sorts)[number],
) {
  if (id === "price-asc") return t.sortPriceAsc;
  if (id === "price-desc") return t.sortPriceDesc;
  if (id === "name") return t.sortName;
  if (id === "rating") return t.sortRating;
  return t.sortFeatured;
}

function FilterChip({
  pressed,
  onClick,
  children,
}: {
  pressed: boolean;
  onClick: () => void;
  children: string;
}) {
  return (
    <button
      type="button"
      aria-pressed={pressed}
      onClick={onClick}
      className={
        pressed
          ? "rounded-full bg-moss px-3 py-1.5 text-sm text-ivory"
          : "rounded-full border border-line px-3 py-1.5 text-sm"
      }
    >
      {children}
    </button>
  );
}

function SelectFilter({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: readonly (readonly [string, string])[];
}) {
  return (
    <label className="block text-sm">
      <span className="mb-1 block text-ink/60">{label}</span>
      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="w-full rounded-2xl border border-line bg-paper px-3 py-2"
      >
        {options.map(([id, name]) => (
          <option key={id} value={id}>
            {name}
          </option>
        ))}
      </select>
    </label>
  );
}
