import type { Metadata } from "next";
import { HomePage } from "@/components/HomePage";

export const metadata: Metadata = {
  title: "HIKARI · ហ៊ីការី",
  description:
    "Cambodian botanical oils, massage oils, and the $38 relief set. Shop in Khmer or English.",
};

export default function Page() {
  return <HomePage />;
}
