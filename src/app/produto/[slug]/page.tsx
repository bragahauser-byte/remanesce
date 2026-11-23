import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SiteFooter } from "@/components/layout/site-footer";
import { ProductView } from "@/components/product/product-view";
import { ProductGrid } from "@/components/home/sections";
import { getProduct, products } from "@/data/products";

export const dynamicParams = false;

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/produto/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = getProduct(slug);
  if (!p) return {};
  return { title: p.name, description: p.short };
}

export default async function ProductPage({ params }: PageProps<"/produto/[slug]">) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();
  // Sugestões: as outras peças do mesmo look ou da mesma coleção, depois as da mesma categoria.
  const same = products.filter((p) => p.slug !== slug && (product.look ? p.look === product.look : p.collection === product.collection));
  const cat = products.filter((p) => p.slug !== slug && p.category === product.category && !same.includes(p));
  const suggestions = [...same, ...cat].slice(0, 4).map((p) => p.slug);
  return (
    <>
      <ProductView product={product} />
      <ProductGrid title={product.look ? "Completa o look" : "Você também pode gostar"} slugs={suggestions} />
      <SiteFooter />
    </>
  );
}
