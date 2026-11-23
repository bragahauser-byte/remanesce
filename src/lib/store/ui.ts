import { create } from "zustand";

type Panel = "menu" | "search" | null;

type UIState = {
  panel: Panel;
  /** Tom da área atrás do header na home (banner claro → header preto; escuro → branco). */
  heroTone: "light" | "dark" | null;
  /** Etapa atual do checkout (o header mostra 1 Entrega · 2 Pagamento · 3 Confirmação). */
  checkoutStep: number;
  setCheckoutStep: (n: number) => void;
  open: (panel: Exclude<Panel, null>) => void;
  close: () => void;
  toggle: (panel: Exclude<Panel, null>) => void;
  setHeroTone: (tone: "light" | "dark" | null) => void;
};

/** Painéis globais (menu, busca) e o tom do header sobre o banner. */
export const useUI = create<UIState>((set, get) => ({
  panel: null,
  heroTone: null,
  checkoutStep: 1,
  setCheckoutStep: (checkoutStep) => set({ checkoutStep }),
  open: (panel) => set({ panel }),
  close: () => set({ panel: null }),
  toggle: (panel) => set({ panel: get().panel === panel ? null : panel }),
  setHeroTone: (heroTone) => set({ heroTone }),
}));
