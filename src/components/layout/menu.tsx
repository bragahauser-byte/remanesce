"use client";

/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AvivaWordmark } from "@/components/brand/aviva";
import { edits, editHref } from "@/data/collection";
import { categories, productHref, products, productsByCollection } from "@/data/products";
import { useFocusTrap } from "@/lib/focus-trap";
import { useUI } from "@/lib/store/ui";
import { CloseButton } from "./header";
import { getLenis } from "./smooth-scroll";

type Tab = "remanesce" | "novidades" | "pecas" | "aviva";

const tabs: { key: Tab; label: string }[] = [
  { key: "remanesce", label: "Remanesce" },
  { key: "novidades", label: "Novidades" },
  { key: "pecas", label: "Peças" },
  { key: "aviva", label: "Aviva" },
];

const suggestions = ["jaqueta-raiz", "vestido-semente", "calca-curiacu", "vestido-alba", "conjunto-cora"];

const listLink = "t-small block py-1.5 uppercase tracking-[0.04em] transition-opacity duration-300 ease-in-out hover:opacity-50";

/** Bloco numerado do menu: "|01| SUGESTÕES" à esquerda e os links à direita (tela MENU · mobile). */
function Group({ n, title, children }: { n: number; title: string; children: React.ReactNode }) {
  return (
    <section className="grid grid-cols-[minmax(0,5fr)_minmax(0,7fr)] gap-x-4 border-t border-line pt-5">
      <h3 className="t-caption uppercase tracking-[0.04em] text-secondary">
        |{String(n).padStart(2, "0")}| {title}
      </h3>
      <ul>{children}</ul>
    </section>
  );
}

/** Imagem de cartão: frente da peça ou do look, em proporção 2:3 sobre o cinza de produto. */
function Thumb({ src, alt, contain }: { src: string; alt: string; contain?: boolean }) {
  return (
    <span className="relative block aspect-[2/3] w-full overflow-hidden bg-product">
      <img src={src} alt={alt} loading="lazy" decoding="async" className={`absolute inset-0 h-full w-full ${contain ? "object-contain p-[6%]" : "object-cover"}`} />
    </span>
  );
}

/*
 * Menu (referência: menu do app da Zara, tela "MENU · mobile" do Figma).
 * Painel branco que entra pela esquerda (tela inteira no celular, 520 px no desktop), com o
 * logotipo AVIVA, um X fino e as abas em PP Pangaia que rolam na horizontal.
 */
export function Menu() {
  const { panel, close } = useUI();
  const open = panel === "menu";
  const pathname = usePathname();
  const search = useSearchParams();
  const ref = useRef<HTMLDivElement>(null);
  const [tab, setTab] = useState<Tab>("remanesce");

  useFocusTrap(ref, open, close);

  // Fecha ao navegar.
  useEffect(() => {
    close();
  }, [pathname, search, close]);

  // Trava a rolagem da página enquanto o menu está aberto.
  useEffect(() => {
    if (!open) return;
    const lenis = getLenis();
    lenis?.stop();
    const prev = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    return () => {
      lenis?.start();
      document.documentElement.style.overflow = prev;
    };
  }, [open]);

  const novas = productsByCollection("novas").filter((p) => !p.set || p.category === "conjuntos");
  const remanesceCats = categories.filter((c) => productsByCollection("remanesce").some((p) => p.category === c.key));

  return (
    <div className={`fixed inset-0 z-[80] ${open ? "" : "pointer-events-none"}`} aria-hidden={!open}>
      {/* Fundo: escurece a página (só aparece no desktop, onde o painel não cobre tudo). */}
      <button
        type="button"
        tabIndex={-1}
        aria-label="Fechar menu"
        onClick={close}
        className={`absolute inset-0 bg-[#0d0d0d]/30 transition-opacity duration-500 ease-in-out ${open ? "opacity-100" : "opacity-0"}`}
      />

      <div
        ref={ref}
        id="menu-principal"
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        inert={!open || undefined}
        className={`absolute inset-y-0 left-0 flex w-full flex-col bg-[#fff] text-primary transition-transform duration-700 ease-[cubic-bezier(0.77,0,0.175,1)] md:w-[min(560px,100vw)] ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-[var(--header-h)] shrink-0 items-start justify-between px-[var(--pad)] pt-[var(--bar-top)]">
          <Link href="/" aria-label="Aviva, início" className="pt-1">
            <AvivaWordmark className="h-4 w-auto md:h-5" />
          </Link>
          <CloseButton onClick={close} label="Fechar menu" />
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain pb-16" data-lenis-prevent>
          {/* Abas */}
          <div role="tablist" aria-label="Seções do menu" className="flex gap-6 overflow-x-auto px-[var(--pad)] pb-6 pt-8 [scrollbar-width:none] md:pt-4">
            {tabs.map((t) => (
              <button
                key={t.key}
                role="tab"
                type="button"
                id={`aba-${t.key}`}
                aria-selected={tab === t.key}
                aria-controls={`painel-${t.key}`}
                onClick={() => setTab(t.key)}
                className={`display-s shrink-0 font-display font-[200] uppercase transition-colors duration-300 ease-in-out ${
                  tab === t.key ? "text-primary" : "text-[#c9c7c3] hover:text-secondary"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          {tab === "remanesce" && (
            <div role="tabpanel" id="painel-remanesce" aria-labelledby="aba-remanesce" className="space-y-10">
              <ul className="flex gap-2 overflow-x-auto px-[var(--pad)] [scrollbar-width:none]">
                {edits.map((e) => (
                  <li key={e.slug} className="w-[30vw] shrink-0 md:w-[148px]">
                    <Link href={editHref(e.slug)} className="group block">
                      <Thumb src={e.image.front} alt="" />
                      <span className="t-caption mt-2 block uppercase tracking-[0.06em] group-hover:opacity-50">{e.title}</span>
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="space-y-6 px-[var(--pad)]">
                <Group n={1} title="Sugestões">
                  {suggestions.slice(0, 3).map((s) => {
                    const p = products.find((x) => x.slug === s)!;
                    return (
                      <li key={s}>
                        <Link href={productHref(s)} className={listLink}>
                          {p.name}
                        </Link>
                      </li>
                    );
                  })}
                </Group>
                <Group n={2} title="Peças">
                  <li>
                    <Link href="/pecas?colecao=remanesce" className={listLink}>
                      Ver tudo
                    </Link>
                  </li>
                  {remanesceCats.map((c) => (
                    <li key={c.key}>
                      <Link href={`/pecas?colecao=remanesce&categoria=${c.key}`} className={listLink}>
                        {c.label}
                      </Link>
                    </li>
                  ))}
                </Group>
                <Group n={3} title="A coleção">
                  <li>
                    <Link href="/sobre" className={listLink}>
                      Remanesce
                    </Link>
                  </li>
                  <li>
                    <Link href="/raiz" className={listLink}>
                      Raiz, a lenda
                    </Link>
                  </li>
                  {edits.map((e) => (
                    <li key={e.slug}>
                      <Link href={editHref(e.slug)} className={listLink}>
                        Look {String(e.number).padStart(2, "0")} · {e.title}
                      </Link>
                    </li>
                  ))}
                </Group>
              </div>
            </div>
          )}

          {tab === "novidades" && (
            <div role="tabpanel" id="painel-novidades" aria-labelledby="aba-novidades" className="px-[var(--pad)]">
              <ul className="space-y-3">
                {novas.map((p) => (
                  <li key={p.slug}>
                    <Link href={productHref(p.slug)} className="group grid grid-cols-[96px_1fr] items-end gap-4 md:grid-cols-[112px_1fr]">
                      <Thumb src={p.images.front.src} alt="" contain />
                      <span className="pb-1">
                        <span className="t-caption block uppercase tracking-[0.06em] group-hover:opacity-50">{p.name}</span>
                        <span className="t-caption mt-1 block text-secondary">{p.colors.length > 1 ? `${p.colors.length} cores` : p.colors[0].name}</span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
              <Link href="/pecas?colecao=novas" className={`${listLink} mt-8 underline underline-offset-4`}>
                Ver todas as novidades
              </Link>
            </div>
          )}

          {tab === "pecas" && (
            <div role="tabpanel" id="painel-pecas" aria-labelledby="aba-pecas" className="space-y-6 px-[var(--pad)]">
              <Group n={1} title="Todas as peças">
                <li>
                  <Link href="/pecas" className={listLink}>
                    Ver tudo
                  </Link>
                </li>
                {categories.map((c) => (
                  <li key={c.key}>
                    <Link href={`/pecas?categoria=${c.key}`} className={listLink}>
                      {c.label}
                    </Link>
                  </li>
                ))}
              </Group>
              <Group n={2} title="Por coleção">
                <li>
                  <Link href="/pecas?colecao=remanesce" className={listLink}>
                    Coleção Remanesce
                  </Link>
                </li>
                <li>
                  <Link href="/pecas?colecao=novas" className={listLink}>
                    Novas peças
                  </Link>
                </li>
              </Group>
            </div>
          )}

          {tab === "aviva" && (
            <div role="tabpanel" id="painel-aviva" aria-labelledby="aba-aviva" className="space-y-6 px-[var(--pad)]">
              <Group n={1} title="A marca">
                {[
                  ["/sobre", "Sobre nós"],
                  ["/contato", "Contato"],
                  ["/marca", "Manual da marca"],
                ].map(([href, label]) => (
                  <li key={href}>
                    <Link href={href} className={listLink}>
                      {label}
                    </Link>
                  </li>
                ))}
              </Group>
              <Group n={2} title="Sua conta">
                {[
                  ["/conta", "Iniciar sessão"],
                  ["/favoritos", "Favoritos"],
                  ["/sacola", "Sacola"],
                  ["/busca", "Busca"],
                ].map(([href, label]) => (
                  <li key={href}>
                    <Link href={href} className={listLink}>
                      {label}
                    </Link>
                  </li>
                ))}
              </Group>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
