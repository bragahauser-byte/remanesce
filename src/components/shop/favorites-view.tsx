"use client";

import Link from "next/link";
import { ProductCard } from "./product-card";
import { getProduct } from "@/data/products";
import { useHydrated } from "@/lib/hooks";
import { useFavorites } from "@/lib/store/favorites";

/** Favoritos (tela FAVORITOS do Figma): título, contagem e a grade das peças guardadas. */
export function FavoritesView() {
  const hydrated = useHydrated();
  const slugs = useFavorites((s) => s.slugs);
  const list = hydrated ? slugs.map((s) => getProduct(s)).filter((p) => p !== undefined) : [];
  return (
    <div className="min-h-[70dvh] pb-16 pt-[calc(var(--header-h)+32px)] lg:pt-[calc(var(--header-h)+48px)]">
      <div className="px-[var(--pad)]">
        <h1 className="display-m font-display font-[200]">Favoritos</h1>
        <p className="t-caption mt-2 tabular-nums text-secondary" aria-live="polite">
          {hydrated ? `${list.length} ${list.length === 1 ? "peça salva" : "peças salvas"}` : " "}
        </p>
      </div>
      {hydrated && list.length === 0 && (
        <div className="px-[var(--pad)] pt-12">
          <p className="t-small max-w-[44ch] text-secondary">Nada guardado ainda. Toque no coração de uma peça para salvá-la aqui.</p>
          <Link href="/pecas" className="nav-text mt-8 inline-flex h-12 items-center bg-[#0d0d0d] px-10 text-inverse hover:opacity-85">
            Ver as peças
          </Link>
        </div>
      )}
      <ul className="mt-8 grid grid-cols-2 gap-x-[var(--gap)] gap-y-10 px-[var(--pad)] md:grid-cols-3 lg:grid-cols-4">
        {list.map((p) => (
          <li key={p.slug}>
            <ProductCard product={p} />
          </li>
        ))}
      </ul>
    </div>
  );
}
