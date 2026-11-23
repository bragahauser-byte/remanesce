import { create } from "zustand";
import { persist } from "zustand/middleware";

export type CartLine = {
  slug: string;
  size: string;
  qty: number;
  /** Cor escolhida (chave de ColorOption); vazio = cor única da peça. */
  color?: string;
};

type CartState = {
  lines: CartLine[];
  coupon: string | null;
  setCoupon: (code: string | null) => void;
  add: (line: CartLine, max?: number) => void;
  remove: (slug: string, size: string, color?: string) => void;
  setQty: (slug: string, size: string, qty: number, max?: number, color?: string) => void;
  setSize: (slug: string, from: string, to: string, color?: string) => void;
  clear: () => void;
};

const same = (a: CartLine, slug: string, size: string, color?: string) =>
  a.slug === slug && a.size === size && (a.color ?? "") === (color ?? "");

export const useCart = create<CartState>()(
  persist(
    (set) => ({
      lines: [],
      coupon: null,
      setCoupon: (coupon) => set({ coupon }),
      add: (line, max = 99) =>
        set((s) => {
          const existing = s.lines.find((l) => same(l, line.slug, line.size, line.color));
          if (existing) {
            return {
              lines: s.lines.map((l) =>
                same(l, line.slug, line.size, line.color) ? { ...l, qty: Math.min(max, l.qty + line.qty) } : l,
              ),
            };
          }
          return { lines: [...s.lines, { ...line, qty: Math.min(max, line.qty) }] };
        }),
      remove: (slug, size, color) => set((s) => ({ lines: s.lines.filter((l) => !same(l, slug, size, color)) })),
      setQty: (slug, size, qty, max = 99, color) =>
        set((s) => ({
          lines:
            qty <= 0
              ? s.lines.filter((l) => !same(l, slug, size, color))
              : s.lines.map((l) => (same(l, slug, size, color) ? { ...l, qty: Math.min(max, qty) } : l)),
        })),
      setSize: (slug, from, to, color) =>
        set((s) => {
          if (from === to) return s;
          const moving = s.lines.find((l) => same(l, slug, from, color));
          if (!moving) return s;
          const target = s.lines.find((l) => same(l, slug, to, color));
          const rest = s.lines.filter((l) => !same(l, slug, from, color));
          if (target) {
            return { lines: rest.map((l) => (same(l, slug, to, color) ? { ...l, qty: l.qty + moving.qty } : l)) };
          }
          return { lines: s.lines.map((l) => (same(l, slug, from, color) ? { ...l, size: to } : l)) };
        }),
      clear: () => set({ lines: [], coupon: null }),
    }),
    {
      name: "aviva:sacola",
      version: 3,
      // v3: catálogo da Aviva; peças que não existem mais são descartadas ao montar a sacola.
      migrate: (persisted, version) => {
        const state = (persisted ?? {}) as Partial<CartState>;
    void version;
        const lines = Array.isArray(state.lines) ? state.lines : [];
        return { ...state, lines: version < 3 ? [] : lines } as CartState;
      },
    },
  ),
);

export const selectCount = (s: CartState) => s.lines.reduce((n, l) => n + l.qty, 0);
