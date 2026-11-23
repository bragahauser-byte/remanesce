import { create } from "zustand";
import { persist } from "zustand/middleware";

type FavoritesState = {
  slugs: string[];
  toggle: (slug: string) => void;
  has: (slug: string) => boolean;
};

/** Favoritos (tela FAVORITOS do Figma), guardados neste navegador. */
export const useFavorites = create<FavoritesState>()(
  persist(
    (set, get) => ({
      slugs: [],
      toggle: (slug) => set((s) => ({ slugs: s.slugs.includes(slug) ? s.slugs.filter((x) => x !== slug) : [slug, ...s.slugs] })),
      has: (slug) => get().slugs.includes(slug),
    }),
    { name: "aviva:favoritos", version: 1 },
  ),
);
