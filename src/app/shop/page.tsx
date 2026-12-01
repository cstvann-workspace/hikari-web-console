import type { Metadata } from "next";
import { Suspense } from "react";
import { ShopPage } from "@/components/ShopPage";

export const metadata: Metadata = {
  title: "Shop",
  description: "Browse HIKARI singles, blends, massage oils, roll-ons, and sets.",
};

export default function Page() {
  return (
    <Suspense fallback={<div className="h-screen bg-ivory" />}>
      <ShopPage />
    </Suspense>
  );
}
