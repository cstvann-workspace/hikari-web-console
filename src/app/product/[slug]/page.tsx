import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductPage } from "@/components/ProductPage";
import { getProduct, products } from "@/lib/catalog";

type Props = PageProps<"/product/[slug]">;

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return { title: "Not found" };
  return {
    title: product.copy.en.name,
    description: product.copy.en.summary,
  };
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  if (!getProduct(slug)) notFound();
  return <ProductPage key={slug} slug={slug} />;
}
