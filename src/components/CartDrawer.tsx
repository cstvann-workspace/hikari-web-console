"use client";

import Link from "next/link";
import { useEffect } from "react";
import { getProduct, money } from "@/lib/catalog";
import { useCart } from "@/lib/cart";
import { useI18n } from "@/lib/i18n";
import { Bottle } from "./Bottle";

export function CartDrawer() {
  const { t, locale } = useI18n();
  const cart = useCart();

  const { open, checkoutOpen, setOpen, setCheckoutOpen } = cart;

  useEffect(() => {
    if (!open && !checkoutOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setCheckoutOpen(false);
        setOpen(false);
      }
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open, checkoutOpen, setOpen, setCheckoutOpen]);

  if (!cart.open && !cart.checkoutOpen) return null;

  return (
    <div className="fixed inset-0 z-40">
      <button
        type="button"
        aria-label={t.close}
        className="absolute inset-0 bg-forest/40"
        onClick={() => {
          cart.setCheckoutOpen(false);
          cart.setOpen(false);
        }}
      />
      <aside className="absolute top-0 right-0 flex h-full w-full max-w-md flex-col bg-ivory shadow-2xl">
        <div className="flex items-center justify-between border-b border-line px-5 py-4">
          <h2 className="font-display text-2xl">{t.bagTitle}</h2>
          <button type="button" onClick={() => cart.setOpen(false)} className="text-sm">
            {t.close}
          </button>
        </div>

        {cart.lines.length === 0 ? (
          <div className="flex flex-1 flex-col justify-center px-5">
            <p className="font-display text-3xl">{t.emptyBag}</p>
            <p className="mt-2 text-ink/70">{t.emptyBagBody}</p>
            <Link
              href="/shop"
              onClick={() => cart.setOpen(false)}
              className="mt-6 inline-flex w-fit rounded-full bg-forest px-5 py-3 text-ivory"
            >
              {t.heroPrimary}
            </Link>
          </div>
        ) : (
          <ul className="flex-1 space-y-4 overflow-y-auto px-5 py-4">
            {cart.lines.map((line) => {
              const product = getProduct(line.slug);
              const size = product?.sizes.find((item) => item.id === line.sizeId);
              if (!product || !size) return null;
              const copy = product.copy[locale];
              return (
                <li key={`${line.slug}-${line.sizeId}`} className="flex gap-3">
                  <div className="flex h-24 w-16 items-end justify-center rounded-2xl bg-mist">
                    <Bottle label={product.label} className="h-20" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <Link
                      href={`/product/${product.slug}`}
                      onClick={() => cart.setOpen(false)}
                      className="font-medium"
                    >
                      {copy.name}
                    </Link>
                    <p className="text-sm text-ink/60">{size.label}</p>
                    <div className="mt-2 flex items-center gap-2">
                      <button
                        type="button"
                        aria-label={t.decrease}
                        onClick={() => cart.setQty(line.slug, line.sizeId, line.qty - 1)}
                        className="h-8 w-8 rounded-full border border-line"
                      >
                        −
                      </button>
                      <span className="w-6 text-center text-sm">{line.qty}</span>
                      <button
                        type="button"
                        aria-label={t.increase}
                        onClick={() => cart.setQty(line.slug, line.sizeId, line.qty + 1)}
                        className="h-8 w-8 rounded-full border border-line"
                      >
                        +
                      </button>
                      <button
                        type="button"
                        onClick={() => cart.remove(line.slug, line.sizeId)}
                        className="ml-auto text-sm text-sun"
                      >
                        {t.remove}
                      </button>
                    </div>
                  </div>
                  <p className="text-sm">{money(size.price * line.qty)}</p>
                </li>
              );
            })}
          </ul>
        )}

        {cart.lines.length > 0 ? (
          <div className="border-t border-line px-5 py-4">
            <div className="flex items-center justify-between">
              <span>{t.subtotal}</span>
              <span className="font-display text-2xl">{money(cart.subtotal)}</span>
            </div>
            <p className="mt-1 text-sm text-ink/60">{t.shippingNote}</p>
            <button
              type="button"
              onClick={() => cart.setCheckoutOpen(true)}
              className="mt-4 w-full rounded-full bg-gold py-3 font-medium text-forest"
            >
              {t.checkout}
            </button>
          </div>
        ) : null}
      </aside>

      {cart.checkoutOpen ? (
        <div className="absolute inset-0 z-20 flex items-center justify-center bg-forest/50 p-4">
          <div className="w-full max-w-sm rounded-3xl bg-paper p-6 shadow-xl">
            <h3 className="font-display text-2xl">{t.checkoutTitle}</h3>
            <p className="mt-2 text-ink/75">{t.checkoutBody}</p>
            <button
              type="button"
              onClick={() => cart.setCheckoutOpen(false)}
              className="mt-5 rounded-full bg-forest px-5 py-3 text-ivory"
            >
              {t.continue}
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
