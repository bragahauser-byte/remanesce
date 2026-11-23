"use client";

import Link from "next/link";
import { useEffect, useId, useMemo, useRef, useState } from "react";
import { IconClose } from "@/components/icons/fine";
import { ProductCard } from "./product-card";
import { editHref, edits } from "@/data/collection";
import { categories, products, productHref } from "@/data/products";
import { normalize } from "@/lib/format";

const suggestions = ["Jaqueta Raiz", "Vestido Alba", "Conjunto Cora", "Calça Curiaçu", "Corset Trançado"];
const stories = [
  { label: "Sobre a Aviva", href: "/sobre" },
  { label: "Remanesce, a coleção", href: "/pecas?colecao=remanesce" },
  { label: "Raiz, a lenda", href: "/raiz" },
  { label: "Manual da marca", href: "/marca" },
  { label: "Contato e ateliê", href: "/contato" },
];

const col = "t-caption uppercase tracking-[0.06em] text-secondary";
const item = "t-small block py-1 transition-opacity duration-300 hover:opacity-50";

/** Texto de busca de uma peça: nome, categoria, cores, coleção, look e descrição. */
const haystack = products.map((p) => ({
  p,
  text: normalize(
    [p.name, categories.find((c) => c.key === p.category)?.label, p.colors.map((c) => c.name).join(" "), p.collection === "remanesce" ? "remanesce colecao denim" : "novidades novas", p.short].join(" "),
  ),
}));

/*
 * Busca (tela BUSCA do Figma): o termo digitado em PP Pangaia grande, com o resto da sugestão
 * em cinza (Tab completa), quatro colunas de atalhos e a grade de resultados.
 */
export function SearchView() {
  const id = useId();
  const input = useRef<HTMLInputElement>(null);
  const [q, setQ] = useState("");

  useEffect(() => {
    const initial = new URLSearchParams(window.location.search).get("q") ?? "";
    // eslint-disable-next-line react-hooks/set-state-in-effect -- a URL só existe no navegador (export estático)
    if (initial) setQ(initial);
    input.current?.focus({ preventScroll: true });
  }, []);

  const term = normalize(q.trim());
  const results = useMemo(() => {
    if (!term) return [];
    const words = term.split(/\s+/);
    return haystack.filter((h) => words.every((w) => h.text.includes(w))).map((h) => h.p);
  }, [term]);

  // Autocompletar: o primeiro nome que começa com o que foi digitado.
  const completion = useMemo(() => {
    if (!term) return "";
    const hit = products.map((p) => p.name).find((n) => normalize(n).startsWith(term));
    return hit ? hit.slice(q.trim().length) : "";
  }, [term, q]);

  useEffect(() => {
    const url = new URL(window.location.href);
    if (q.trim()) url.searchParams.set("q", q.trim());
    else url.searchParams.delete("q");
    window.history.replaceState(window.history.state, "", url);
  }, [q]);

  return (
    <div className="pb-16 pt-[calc(var(--header-h)+32px)] lg:pt-[calc(var(--header-h)+40px)]">
      <div className="px-[var(--pad)]">
        <p className="t-small">Busca</p>
        <p className="t-caption text-secondary">Peças, looks e histórias da Aviva.</p>

        <form
          role="search"
          onSubmit={(e) => {
            e.preventDefault();
            if (completion) setQ(q.trim() + completion);
          }}
          className="mt-6 flex items-end gap-4 border-b border-primary pb-2"
        >
          <label htmlFor={`${id}-q`} className="sr-only">
            Buscar
          </label>
          <div className="relative min-w-0 flex-1">
            <span aria-hidden className="display-l pointer-events-none absolute inset-0 overflow-hidden whitespace-pre font-display font-[200] lowercase">
              <span className="invisible">{q.trim()}</span>
              <span className="text-[#c9c7c3]">{completion.toLowerCase()}</span>
            </span>
            <input
              ref={input}
              id={`${id}-q`}
              type="search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              onKeyDown={(e) => {
                if ((e.key === "Tab" || e.key === "ArrowRight") && completion && !e.shiftKey) {
                  e.preventDefault();
                  setQ(q.trim() + completion);
                }
              }}
              placeholder="o que você procura?"
              autoComplete="off"
              spellCheck={false}
              className="display-l relative w-full bg-transparent font-display font-[200] lowercase outline-none placeholder:text-[#c9c7c3] [&::-webkit-search-cancel-button]:hidden"
            />
          </div>
          {q && (
            <button type="button" onClick={() => setQ("")} aria-label="Limpar busca" className="mb-2 grid h-10 w-10 place-items-center hover:opacity-50">
              <IconClose className="h-5 w-5" />
            </button>
          )}
        </form>

        <div className="mt-8 grid grid-cols-2 gap-x-[var(--gap)] gap-y-8 md:grid-cols-4">
          <div>
            <p className={col}>Sugestões</p>
            <ul className="mt-3">
              {suggestions.map((s) => (
                <li key={s}>
                  <button type="button" onClick={() => setQ(s)} className={item}>
                    {s}
                  </button>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className={col}>Peças</p>
            <ul className="mt-3">
              {categories.map((c) => (
                <li key={c.key}>
                  <Link href={`/pecas?categoria=${c.key}`} className={item}>
                    {c.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className={col}>Looks</p>
            <ul className="mt-3">
              {edits.map((e) => (
                <li key={e.slug}>
                  <Link href={editHref(e.slug)} className={item}>
                    {String(e.number).padStart(2, "0")} · <span className="capitalize">{e.title}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className={col}>A Aviva</p>
            <ul className="mt-3">
              {stories.map((s) => (
                <li key={s.href}>
                  <Link href={s.href} className={item}>
                    {s.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {term && (
        <section aria-live="polite" className="mt-16 lg:mt-24">
          <div className="flex items-baseline justify-between gap-6 px-[var(--pad)]">
            <h2 className="display-s font-display font-[200]">Resultados para “{q.trim()}”</h2>
            <p className="t-caption tabular-nums text-secondary">
              {results.length} {results.length === 1 ? "peça" : "peças"}
            </p>
          </div>
          {results.length ? (
            <ul className="mt-8 grid grid-cols-2 gap-x-[var(--gap)] gap-y-10 px-[var(--pad)] md:grid-cols-3 lg:grid-cols-4">
              {results.map((p) => (
                <li key={p.slug}>
                  <ProductCard product={p} />
                </li>
              ))}
            </ul>
          ) : (
            <p className="t-small mt-6 px-[var(--pad)] text-secondary">
              Nada encontrado. Tente “jaqueta”, “verde” ou{" "}
              <Link href={productHref("vestido-alba")} className="text-primary underline underline-offset-4">
                veja o Vestido Alba
              </Link>
              .
            </p>
          )}
        </section>
      )}
    </div>
  );
}
