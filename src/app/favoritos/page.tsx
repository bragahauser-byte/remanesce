import type { Metadata } from "next";
import { SiteFooter } from "@/components/layout/site-footer";
import { FavoritesView } from "@/components/shop/favorites-view";

export const metadata: Metadata = { title: "Favoritos" };

export default function FavoritesPage() {
  return (
    <>
      <FavoritesView />
      <SiteFooter />
    </>
  );
}
