import type { Metadata } from "next";
import { Suspense } from "react";
import { SiteFooter } from "@/components/layout/site-footer";
import { Catalog } from "@/components/shop/catalog";

export const metadata: Metadata = {
  title: "Peças",
  description: "Todas as peças da Aviva: a coleção Remanesce e as novidades.",
};

export default function PiecesPage() {
  return (
    <>
      <Suspense fallback={<div className="min-h-dvh" />}>
        <Catalog />
      </Suspense>
      <SiteFooter />
    </>
  );
}
