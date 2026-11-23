"use client";

/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { srcSetOf } from "@/components/look/figure";
import { IconChevronDown } from "@/components/icons/fine";
import { FavoriteButton } from "@/components/shop/product-card";
import { editHref, edits } from "@/data/collection";
import { categorySingular, collections, getProduct, productHref, type Product } from "@/data/products";
import { FREE_SHIPPING_FROM } from "@/lib/checkout";
import { formatPrice, installmentsLabel } from "@/lib/format";
import { useCart } from "@/lib/store/cart";
import { useStock } from "@/lib/stock";

function Swatch({ hex, accent }: { hex: string; accent?: string }) {
  return <span className="block h-full w-full rounded-full" style={{ background: accent ? `linear-gradient(90deg, ${hex} 50%, ${accent} 50%)` : hex }} />;
}

/** Linha de detalhe que abre e fecha (Detalhes, Composição, Envio). */
function Disclosure({ title, children, defaultOpen }: { title: string; children: React.ReactNode; defaultOpen?: boolean }) {
  return (
    <details className="group border-b border-line" open={defaultOpen}>
      <summary className="nav-text flex min-h-12 cursor-pointer list-none items-center justify-between [&::-webkit-details-marker]:hidden">
        {title}
        <IconChevronDown className="h-4 w-4 transition-transform duration-300 group-open:rotate-180" />
      </summary>
      <div className="t-small pb-5 text-secondary">{children}</div>
    </details>
  );
}

/*
 * Página da peça (telas PRODUTO da Givenchy/“update header”): metade esquerda com as fotos
 * sobre cinza (rolam no desktop, deslizam no celular com o contador 1/5), metade direita com
 * a ficha fixa no meio da tela: nome, preço, cor, tamanhos e o botão preto.
 */
export function ProductView({ product }: { product: Product }) {
  const id = useId();
  const stockOf = useStock();
  const add = useCart((s) => s.add);
  const lines = useCart((s) => s.lines);
  const [colorIndex, setColorIndex] = useState(0);
  const color = product.colors[colorIndex];
  const multiColor = product.colors.length > 1;
  const single = product.sizes.length === 1;
  const [size, setSize] = useState<string | null>(single ? product.sizes[0].label : null);
  const [status, setStatus] = useState<"idle" | "need-size" | "added" | "limit">("idle");
  const [slide, setSlide] = useState(0);
  const strip = useRef<HTMLDivElement>(null);

  // Cor pela URL (?cor=verde), útil para links das cores e da busca.
  useEffect(() => {
    const key = new URLSearchParams(window.location.search).get("cor");
    const i = product.colors.findIndex((c) => c.key === key);
    // eslint-disable-next-line react-hooks/set-state-in-effect -- a URL só existe no navegador (export estático)
    if (i > 0) setColorIndex(i);
  }, [product.colors]);

  const images = color.images;
  const soldOut = product.sizes.every((s) => stockOf(product, s.label) === 0);
  const colorKey = multiColor ? color.key : undefined;

  function onAdd() {
    if (!size) return setStatus("need-size");
    const available = stockOf(product, size);
    const already = lines.find((l) => l.slug === product.slug && l.size === size && (l.color ?? "") === (colorKey ?? ""))?.qty ?? 0;
    if (available - already <= 0) return setStatus("limit");
    add({ slug: product.slug, size, qty: 1, color: colorKey }, available);
    setStatus("added");
  }

  const look = product.look ? edits.find((e) => e.pieces.some((p) => p.slug === product.slug)) : null;
  const related = (product.set ?? []).map((s) => getProduct(s)!).filter(Boolean);

  return (
    <div className="lg:grid lg:grid-cols-2">
      {/* Fotos */}
      <div className="relative bg-product lg:min-h-dvh">
        <div
          ref={strip}
          onScroll={(e) => {
            const el = e.currentTarget;
            setSlide(Math.round(el.scrollLeft / el.clientWidth));
          }}
          className="flex snap-x snap-mandatory overflow-x-auto [scrollbar-width:none] lg:block lg:overflow-visible"
        >
          {images.map((img, i) => (
            <figure key={img.src + i} className="relative aspect-[3/4] w-full shrink-0 snap-center lg:aspect-auto lg:h-dvh">
              <img
                src={img.src}
                srcSet={srcSetOf(img.src)}
                sizes="(min-width: 1025px) 50vw, 100vw"
                alt={img.alt}
                loading={i === 0 ? "eager" : "lazy"}
                decoding="async"
                className={`absolute inset-0 h-full w-full ${img.kind === "peca" ? "object-contain p-[10%] pt-[calc(var(--header-h)+4%)] mix-blend-multiply lg:p-[12%]" : "object-cover object-top"}`}
              />
            </figure>
          ))}
        </div>
        {images.length > 1 && (
          <p className="t-caption absolute bottom-4 left-[var(--pad)] tabular-nums lg:hidden" aria-hidden>
            {slide + 1} / {images.length}
          </p>
        )}
      </div>

      {/* Ficha */}
      <div className="px-[var(--pad)] pb-20 pt-8 lg:sticky lg:top-0 lg:flex lg:h-dvh lg:items-center lg:self-start lg:pt-[var(--header-h)]">
        <div className="mx-auto w-full max-w-[400px]">
          <p className="t-caption uppercase tracking-[0.06em] text-secondary">
            {product.isNew ? "Novo · " : ""}
            <Link href={collections[product.collection].href} className="hover:underline">
              {collections[product.collection].label}
            </Link>
          </p>
          <div className="mt-3 flex items-start justify-between gap-4">
            <h1 className="t-lead">{product.name}</h1>
            <FavoriteButton slug={product.slug} name={product.name} className="-mr-2 -mt-2 shrink-0" />
          </div>
          <p className="t-small mt-1 tabular-nums">{formatPrice(product.price)}</p>
          <p className="t-caption mt-1 text-secondary">
            {installmentsLabel(product.price)}
            {installmentsLabel(product.price).startsWith("ou") ? " sem juros" : ""}
          </p>

          {/* Cor */}
          <div className="mt-8">
            <div className="flex items-baseline justify-between">
              <p className="t-small">{color.name}</p>
              {multiColor && <p className="nav-text text-secondary">{product.colors.length} cores</p>}
            </div>
            {multiColor && (
              <div role="radiogroup" aria-label="Cor" className="mt-3 flex flex-wrap gap-2">
                {product.colors.map((c, i) => (
                  <button
                    key={c.key}
                    type="button"
                    role="radio"
                    aria-checked={i === colorIndex}
                    aria-label={c.name}
                    title={c.name}
                    onClick={() => {
                      setColorIndex(i);
                      setSlide(0);
                      strip.current?.scrollTo({ left: 0 });
                    }}
                    className={`h-7 w-7 rounded-full p-1 ring-1 transition-shadow duration-300 ${i === colorIndex ? "ring-primary" : "ring-transparent hover:ring-line"}`}
                  >
                    <Swatch hex={c.hex} accent={c.accent} />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Tamanho */}
          {!single && (
            <fieldset className="mt-6">
              <div className="flex items-baseline justify-between">
                <legend className="sr-only">Tamanho</legend>
                <div className="flex flex-wrap gap-x-4 gap-y-2">
                  {product.sizes.map((s) => {
                    const out = stockOf(product, s.label) === 0;
                    return (
                      <label
                        key={s.label}
                        className={`t-small relative min-w-6 cursor-pointer py-1 text-center transition-opacity has-checked:underline has-checked:underline-offset-[6px] has-focus-visible:outline-2 has-focus-visible:outline-offset-2 ${
                          out ? "cursor-not-allowed text-muted line-through" : "hover:opacity-60"
                        }`}
                      >
                        <input
                          type="radio"
                          name={`${id}-tamanho`}
                          value={s.label}
                          checked={size === s.label}
                          disabled={out}
                          onChange={() => {
                            setSize(s.label);
                            setStatus("idle");
                          }}
                          className="sr-only"
                        />
                        {s.label}
                        {out && <span className="sr-only"> (esgotado)</span>}
                      </label>
                    );
                  })}
                </div>
                <a href="#medidas" className="nav-text shrink-0 pl-4 text-secondary hover:text-primary">
                  Guia de medidas
                </a>
              </div>
            </fieldset>
          )}

          <button
            type="button"
            onClick={onAdd}
            disabled={soldOut}
            aria-describedby={`${id}-status`}
            className="nav-text mt-8 flex h-12 w-full items-center justify-center bg-[#0d0d0d] text-inverse transition-opacity duration-300 ease-in-out hover:opacity-85 disabled:opacity-40"
          >
            {soldOut ? "Esgotado" : "Adicionar à sacola"}
          </button>
          <p id={`${id}-status`} role="status" aria-live="polite" className="t-caption mt-3 min-h-4 text-secondary">
            {status === "need-size" && "Escolha um tamanho."}
            {status === "limit" && "Você já tem todas as unidades deste tamanho."}
            {status === "added" && (
              <>
                Guardado na sacola ·{" "}
                <Link href="/sacola" className="text-primary underline underline-offset-4">
                  ver sacola
                </Link>
              </>
            )}
          </p>

          <div className="mt-6 border-t border-line">
            <Disclosure title="Detalhes do produto">
              <p className="text-primary">{product.short}</p>
              <p className="mt-3">{product.story}</p>
              <ul className="mt-3 list-inside list-disc space-y-1">
                {product.details.map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ul>
              <p className="mt-3 tabular-nums">Ref. {product.code}</p>
            </Disclosure>
            <Disclosure title="Composição e cuidados">
              <p>{product.composition}</p>
              <ul className="mt-3 space-y-1">
                {product.care.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            </Disclosure>
            <div id="medidas">
              <Disclosure title="Guia de medidas">
                <table className="w-full text-left tabular-nums">
                  <thead>
                    <tr className="text-primary">
                      <th className="py-1 font-normal">Tam.</th>
                      <th className="py-1 font-normal">Busto</th>
                      <th className="py-1 font-normal">Cintura</th>
                      <th className="py-1 font-normal">Quadril</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      ["PP · 34", "80", "62", "88"],
                      ["P · 36", "84", "66", "92"],
                      ["M · 38", "88", "70", "96"],
                      ["G · 40/42", "94", "76", "102"],
                      ["GG · 44", "100", "82", "108"],
                    ].map((r) => (
                      <tr key={r[0]} className="border-t border-line">
                        {r.map((c) => (
                          <td key={c} className="py-1">
                            {c}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
                <p className="mt-2">Medidas do corpo em centímetros (ABNT NBR 12071, protótipo P/40).</p>
              </Disclosure>
            </div>
            <Disclosure title="Envio e trocas">
              <p>Frete grátis acima de {formatPrice(FREE_SHIPPING_FROM)}. Primeira troca grátis em até 30 dias.</p>
              <p className="mt-2">A tag e o envelope são de papel-semente e podem ser plantados.</p>
            </Disclosure>
          </div>

          {look && (
            <Link href={editHref(look.slug)} className="nav-text mt-6 inline-block underline underline-offset-4 hover:opacity-60">
              Ver o look {look.title}
            </Link>
          )}
          {related.length > 0 && (
            <p className="t-caption mt-6 text-secondary">
              Também vendidos separados:{" "}
              {related.map((r, i) => (
                <span key={r.slug}>
                  {i > 0 && " · "}
                  <Link href={productHref(r.slug)} className="text-primary underline underline-offset-4">
                    {r.name}
                  </Link>
                </span>
              ))}
            </p>
          )}
          <p className="t-caption mt-6 text-muted">{categorySingular(product.category)} · {product.collection === "remanesce" ? "Coleção Remanesce" : "Fora da coleção"}</p>
        </div>
      </div>
    </div>
  );
}
