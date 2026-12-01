"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { getProduct } from "./catalog";

export type CartLine = {
  slug: string;
  sizeId: string;
  qty: number;
};

type CartValue = {
  lines: CartLine[];
  add: (slug: string, sizeId: string, qty?: number) => void;
  setQty: (slug: string, sizeId: string, qty: number) => void;
  remove: (slug: string, sizeId: string) => void;
  open: boolean;
  setOpen: (open: boolean) => void;
  count: number;
  subtotal: number;
  checkoutOpen: boolean;
  setCheckoutOpen: (open: boolean) => void;
};

const CartContext = createContext<CartValue | null>(null);
const STORAGE_KEY = "hikari-bag";
const EMPTY: CartLine[] = [];
let lines: CartLine[] = EMPTY;
let loaded = false;
const listeners = new Set<() => void>();

function ensureLoaded() {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return;
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return;
    const next = parsed.filter(isLine);
    lines = next.length ? next : EMPTY;
  } catch {
    lines = EMPTY;
  }
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function commit(next: CartLine[]) {
  lines = next.length ? next : EMPTY;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(lines));
  listeners.forEach((listener) => listener());
}

function isLine(value: unknown): value is CartLine {
  if (!value || typeof value !== "object") return false;
  const line = value as CartLine;
  return (
    typeof line.slug === "string" &&
    typeof line.sizeId === "string" &&
    typeof line.qty === "number" &&
    line.qty > 0 &&
    Boolean(getProduct(line.slug)?.sizes.some((size) => size.id === line.sizeId))
  );
}

export function CartProvider({ children }: { children: ReactNode }) {
  const storedLines = useSyncExternalStore(subscribe, () => lines, () => EMPTY);
  const [open, setOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);

  useEffect(() => {
    ensureLoaded();
    listeners.forEach((listener) => listener());
  }, []);

  const add = (slug: string, sizeId: string, qty = 1) => {
    const existing = lines.find((line) => line.slug === slug && line.sizeId === sizeId);
    commit(
      existing
        ? lines.map((line) =>
            line.slug === slug && line.sizeId === sizeId
              ? { ...line, qty: Math.min(9, line.qty + qty) }
              : line,
          )
        : [...lines, { slug, sizeId, qty }],
    );
    setOpen(true);
  };

  const setQty = (slug: string, sizeId: string, qty: number) => {
    commit(
      qty <= 0
        ? lines.filter((line) => !(line.slug === slug && line.sizeId === sizeId))
        : lines.map((line) =>
            line.slug === slug && line.sizeId === sizeId
              ? { ...line, qty: Math.min(9, qty) }
              : line,
          ),
    );
  };

  const remove = (slug: string, sizeId: string) => {
    commit(lines.filter((line) => !(line.slug === slug && line.sizeId === sizeId)));
  };

  const count = storedLines.reduce((sum, line) => sum + line.qty, 0);
  const subtotal = storedLines.reduce((sum, line) => {
    const product = getProduct(line.slug);
    const size = product?.sizes.find((item) => item.id === line.sizeId);
    return sum + (size ? size.price * line.qty : 0);
  }, 0);

  const value = useMemo(
    () => ({
      lines: storedLines,
      add,
      setQty,
      remove,
      open,
      setOpen,
      count,
      subtotal,
      checkoutOpen,
      setCheckoutOpen,
    }),
    [storedLines, open, count, subtotal, checkoutOpen],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const value = useContext(CartContext);
  if (!value) throw new Error("useCart must be used within CartProvider");
  return value;
}
