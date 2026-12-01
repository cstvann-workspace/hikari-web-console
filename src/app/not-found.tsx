"use client";

import Link from "next/link";
import { useI18n } from "@/lib/i18n";

export default function NotFound() {
  const { t } = useI18n();
  return (
    <div className="mx-auto flex min-h-[50vh] max-w-lg flex-col justify-center px-4">
      <h1 className="font-display text-4xl">{t.notFound}</h1>
      <Link href="/" className="mt-6 w-fit rounded-full bg-forest px-5 py-3 text-ivory">
        {t.backHome}
      </Link>
    </div>
  );
}
