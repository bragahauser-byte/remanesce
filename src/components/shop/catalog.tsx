"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { ProductCard } from "./product-card";
import { categories, collections, products, type Category, type CollectionKey } from "@/data/products";

const chip = (on: boolean) =>
  `nav-text shrink-0 py-1 transition-opacity duration-300 ease-in-out ${on ? "underline underline-offset-[6px]" : "text-secondary hover:text-primary"}`;

/** Monta o link do filtro mantendo o outro parâmetro. */
function hrefFor(colecao: string | null, categoria: string | null) {
  const q = new URLSearchParams();
  if (colecao) q.set("colecao", colecao);
  if (categoria) q.set("categoria", categoria);
  const s = q.toString();
  return s ? `/pecas?${s}` : "/pecas";
}

/*
 * Grade de peças (referência: listagem da Zara): título grande, filtros de coleção e categoria
 * em texto, contagem e o seletor de densidade (2 · 4 · 6 colunas no desktop, 1 · 2 no celular).
 */
export function Catalog() {
  const params = useSearchParams();
  const colecao = (params.get("colecao") as CollectionKey | null) ?? null;
  const categoria = (params.get("categoria") as Category | null) ?? null;
  const [dense, setDense] = useState<"s" | "m" | "l">("m");

  const list = products.filter((p) => (!colecao || p.collection === colecao) && (!categoria || p.category === categoria));
  const pool = products.filter((p) => !colecao || p.collection === colecao);
  const cats = categories.filter((c) => pool.some((p) => p.category === c.key));
  const title = colecao ? collections[colecao].label : "Todas as peças";

  const cols = { s: "grid-cols-1 md:grid-cols-2 lg:grid-cols-3", m: "grid-cols-2 md:grid-cols-3 lg:grid-cols-4", l: "grid-cols-3 md:grid-cols-4 lg:grid-cols-6" }[dense];

  return (
    <div className="pb-16 pt-[calc(var(--header-h)+32px)] lg:pt-[calc(var(--header-h)+48px)]">
      <div className="px-[var(--pad)]">
        <h1 className="display-m font-display font-[200] uppercase">{title}</h1>
        {colecao === "remanesce" && (
          <p className="t-small mt-3 max-w-[60ch] text-secondary">
            A primeira coleção da Aviva: treze peças em denim, nascidas da pinha da araucária e da lenda de Curiaçu e Guacira.{" "}
            <Link href="/sobre" className="text-primary underline underline-offset-4">
              Sobre a coleção
            </Link>
          </p>
        )}
        {colecao === "novas" && (
          <p className="t-small mt-3 max-w-[60ch] text-secondary">Peças novas, fora da coleção Remanesce: sarja, nylon, musseline e jeans em verde, azul, vermelho e preto.</p>
        )}

        <nav aria-label="Coleção" className="mt-8 flex gap-6 overflow-x-auto [scrollbar-width:none]">
          <Link href={hrefFor(null, categoria)} className={chip(!colecao)} aria-current={!colecao ? "page" : undefined}>
            Tudo
          </Link>
          {(Object.keys(collections) as CollectionKey[]).map((k) => (
            <Link key={k} href={hrefFor(k, null)} className={chip(colecao === k)} aria-current={colecao === k ? "page" : undefined}>
              {collections[k].short}
            </Link>
          ))}
        </nav>
        <div className="mt-3 flex items-center justify-between gap-6 border-b border-line pb-3">
          <nav aria-label="Categoria" className="flex gap-5 overflow-x-auto [scrollbar-width:none]">
            <Link href={hrefFor(colecao, null)} className={chip(!categoria)}>
              Ver tudo
            </Link>
            {cats.map((c) => (
              <Link key={c.key} href={hrefFor(colecao, c.key)} className={chip(categoria === c.key)}>
                {c.label}
              </Link>
            ))}
          </nav>
          <div className="flex shrink-0 items-center gap-3" role="group" aria-label="Tamanho da grade">
            {(["s", "m", "l"] as const).map((d, i) => (
              <button key={d} type="button" onClick={() => setDense(d)} aria-pressed={dense === d} aria-label={["Grade grande", "Grade média", "Grade pequena"][i]} className="grid h-8 w-8 place-items-center">
                <span className={`flex gap-[2px] ${dense === d ? "opacity-100" : "opacity-30"}`}>
                  {Array.from({ length: i + 1 }, (_, k) => (
                    <span key={k} className="block h-3 w-[3px] bg-primary" />
                  ))}
                </span>
              </button>
            ))}
          </div>
        </div>
        <p className="t-caption mt-3 text-secondary tabular-nums" aria-live="polite">
          {list.length} {list.length === 1 ? "peça" : "peças"}
        </p>
      </div>

      <ul className={`mt-6 grid gap-x-[var(--gap)] gap-y-10 px-[var(--pad)] ${cols}`}>
        {list.map((p, i) => (
          <li key={p.slug}>
            <ProductCard product={p} priority={i < 4} sizes={dense === "l" ? "(min-width: 1025px) 16vw, 33vw" : dense === "s" ? "(min-width: 1025px) 33vw, 100vw" : "(min-width: 1025px) 25vw, 50vw"} />
          </li>
        ))}
      </ul>
      {list.length === 0 && <p className="t-small px-[var(--pad)] text-secondary">Nenhuma peça nesta combinação.</p>}
    </div>
  );
}
