"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { AvivaMark, AvivaWordmark } from "@/components/brand/aviva";
import { IconBag, IconClose, IconMenu, IconSearch } from "@/components/icons/fine";
import { useHydrated, useScrolled } from "@/lib/hooks";
import { selectCount, useCart } from "@/lib/store/cart";
import { useUI } from "@/lib/store/ui";

/** Área de toque de 44 px sem mexer no layout (o pseudo-elemento cresce para fora). */
export const hitArea = "relative after:absolute after:-inset-x-2 after:-inset-y-3 after:content-['']";

/** Link de texto do header: só esmaece no hover (fade com ease in-out). */
const navLink = `nav-text ${hitArea} transition-opacity duration-300 ease-in-out hover:opacity-50`;

/** Rótulo antigo (algumas páginas ainda importam). */
export function Roll({ children }: { children: string }) {
  return <span>{children}</span>;
}

const checkoutSteps = ["Entrega", "Pagamento", "Confirmação"];

/*
 * Header da Aviva (inspiração direta: header da Givenchy; telas do Figma "Header" e "header mobile").
 * Desktop: MENU à esquerda, monograma AV centralizado logo abaixo da linha, BUSCA · SACOLA · CONTA à direita.
 * Celular: ícones finos (menu, busca, sacola) e o monograma no meio.
 * Na home ele flutua sobre o banner (preto ou branco conforme a foto); nas outras páginas fica branco.
 * No checkout, as etapas tomam o lugar do menu; na sacola (azul), AVIVA e FECHAR.
 */
export function Header() {
  const hydrated = useHydrated();
  const count = useCart(selectCount);
  const { panel, open, heroTone, checkoutStep } = useUI();
  const pathname = usePathname();
  const router = useRouter();
  const scrolled = useScrolled(8);
  const menuOpen = panel !== null;
  const bag = pathname.startsWith("/sacola");
  const checkout = pathname.startsWith("/checkout");
  const home = pathname === "/";
  // Na home (banner) e na página da peça (metade cinza) o header começa transparente.
  const overHero = (home || pathname.startsWith("/produto/")) && !scrolled;
  const n = hydrated ? count : 0;

  const tone = bag
    ? "bg-azul text-inverse"
    : overHero
      ? `bg-transparent ${home && heroTone === "dark" ? "text-inverse [--logo-red:#c2352b]" : "text-primary"}`
      : `bg-[#fff] text-primary ${scrolled ? "shadow-[0_1px_0_var(--line)]" : ""}`;

  const close = () => {
    if (window.history.length > 1) router.back();
    else router.push("/");
  };

  if (bag) {
    return (
      <header data-site-header className={`no-print fixed inset-x-0 top-0 z-50 ${tone}`} inert={menuOpen || undefined}>
        <div className="flex h-[var(--header-h)] items-center justify-between px-[var(--pad)]">
          <Link href="/" aria-label="Aviva, início" className={hitArea}>
            <AvivaWordmark className="h-4 w-auto lg:h-6" />
          </Link>
          <button type="button" onClick={close} className={navLink}>
            Fechar
          </button>
        </div>
      </header>
    );
  }

  return (
    <header
      data-site-header
      className={`no-print fixed inset-x-0 top-0 z-50 transition-[background-color,color,box-shadow] duration-500 ease-in-out ${tone}`}
      inert={menuOpen || undefined}
    >
      <div className="relative grid h-[var(--header-h)] grid-cols-[1fr_auto_1fr] items-start px-[var(--pad)] pt-[var(--bar-top)]">
        {/* Esquerda */}
        {checkout ? (
          <ol className="nav-text flex items-center gap-4 lg:gap-8" aria-label="Etapas da compra">
            {checkoutSteps.map((label, i) => (
              <li key={label} aria-current={checkoutStep === i + 1 ? "step" : undefined} className={checkoutStep === i + 1 ? "" : "opacity-40"}>
                <span className="tabular-nums">{i + 1}</span>
                <span className="hidden sm:inline"> {label}</span>
              </li>
            ))}
          </ol>
        ) : (
          <div className="flex items-center gap-8">
            <button
              type="button"
              onClick={() => open("menu")}
              aria-expanded={panel === "menu"}
              aria-controls="menu-principal"
              aria-label="Abrir menu"
              className={`${hitArea} -ml-1 lg:hidden`}
            >
              <IconMenu className="h-6 w-6" />
            </button>
            <button type="button" onClick={() => open("menu")} aria-expanded={panel === "menu"} aria-controls="menu-principal" className={`${navLink} hidden lg:block`}>
              Menu
            </button>
            <Link href="/pecas?colecao=remanesce" className={`${navLink} hidden xl:block`}>
              Remanesce
            </Link>
            <Link href="/pecas?colecao=novas" className={`${navLink} hidden xl:block`}>
              Novidades
            </Link>
          </div>
        )}

        {/* Centro: monograma */}
        <Link href="/" aria-label="Aviva, início" className={`${hitArea} mt-[var(--mark-top)] justify-self-center`}>
          <AvivaMark className="h-[var(--mark-h)] w-auto" />
        </Link>

        {/* Direita */}
        {checkout ? (
          <Link href="/sacola" className={`${navLink} justify-self-end underline underline-offset-4`}>
            <span className="hidden sm:inline">Voltar à sacola</span>
            <span className="sm:hidden">Sacola</span>
          </Link>
        ) : (
          <nav aria-label="Atalhos" className="flex items-center justify-end gap-5 lg:gap-8">
            <Link href="/busca" className={`${navLink} hidden lg:block`}>
              Busca
            </Link>
            <Link href="/sacola" className={`${navLink} hidden tabular-nums lg:block`} aria-label={`Sacola${n ? `, ${n} ${n === 1 ? "peça" : "peças"}` : ", vazia"}`}>
              Sacola{n > 0 ? ` (${n})` : ""}
            </Link>
            <Link href="/conta" className={`${navLink} hidden lg:block`}>
              Conta
            </Link>

            <Link href="/busca" aria-label="Buscar" className={`${hitArea} lg:hidden`}>
              <IconSearch className="h-6 w-6" />
            </Link>
            <Link href="/sacola" aria-label={`Sacola${n ? `, ${n} ${n === 1 ? "peça" : "peças"}` : ", vazia"}`} className={`${hitArea} -mr-1 flex items-start lg:hidden`}>
              <IconBag className="h-6 w-6" />
              {n > 0 && <span className="t-caption -ml-1 -mt-1 tabular-nums">{n}</span>}
            </Link>
          </nav>
        )}
      </div>
    </header>
  );
}

/** Botão de fechar fino, usado nos painéis (menu e busca). */
export function CloseButton({ onClick, label = "Fechar" }: { onClick: () => void; label?: string }) {
  return (
    <button type="button" onClick={onClick} aria-label={label} className={`${hitArea} transition-opacity duration-300 hover:opacity-50`}>
      <IconClose className="h-6 w-6" />
    </button>
  );
}
