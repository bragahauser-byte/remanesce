import type { Metadata } from "next";
import { SiteFooter } from "@/components/layout/site-footer";
import { SearchView } from "@/components/shop/search-view";

export const metadata: Metadata = { title: "Busca", description: "Busque peças, looks e histórias da Aviva." };

export default function SearchPage() {
  return (
    <>
      <SearchView />
      <SiteFooter />
    </>
  );
}
