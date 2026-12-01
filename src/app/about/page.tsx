import type { Metadata } from "next";
import { AboutPage } from "@/components/AboutPage";

export const metadata: Metadata = {
  title: "Our story",
  description: "The HIKARI botanical house in Phnom Penh. Khmer and English.",
};

export default function Page() {
  return <AboutPage />;
}
