import type { Metadata } from "next";
import { Fraunces, Noto_Sans_Khmer } from "next/font/google";
import { Suspense } from "react";
import "./globals.css";
import { LocalizedApp } from "@/components/LocalizedApp";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
});

const noto = Noto_Sans_Khmer({
  subsets: ["khmer", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-noto",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "HIKARI · ហ៊ីការី",
    template: "%s · HIKARI",
  },
  description:
    "HIKARI botanical shop. Essential oils, massage oils, and the $38 relief set. Khmer and English.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="km"
      data-scroll-behavior="smooth"
      className={`${fraunces.variable} ${noto.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-ivory font-sans text-ink">
        <Suspense fallback={<div className="min-h-screen bg-ivory" />}>
          <LocalizedApp>{children}</LocalizedApp>
        </Suspense>
      </body>
    </html>
  );
}
