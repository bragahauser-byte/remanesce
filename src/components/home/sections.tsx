"use client";

/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { useState } from "react";
import { srcSetOf } from "@/components/look/figure";
import { IconPlus } from "@/components/icons/fine";
import { ProductCard } from "@/components/shop/product-card";
import { editHref, edits, priceRange } from "@/data/collection";
import { getProduct, productHref, productsByCollection } from "@/data/products";

/*
 * Tela de produto da home (referência: telas brancas da Givenchy, uma peça por tela): a peça
 * inteira no meio, sobre o cinza de produto, com o nome e "Comprar" no alto e as cores embaixo.
 */
export function FeaturePanel({ slug, kicker }: { slug: string; kicker: string }) {
  const product = getProduct(slug)!;
  const [color, setColor] = useState(0);
  const c = product.colors[color];
  const image = c.images[0];
  return (
    <section aria-label={product.name} className="relative flex min-h-[100svh] flex-col items-center bg-product px-[var(--pad)] pb-10 pt-[calc(var(--header-h)+24px)] text-center">
      <p className="t-small">{kicker}</p>
      <Link href={productHref(slug)} className="nav-text mt-2 underline-offset-4 hover:underline">
        Comprar
      </Link>
      <Link href={productHref(slug)} className="relative mt-6 block w-full max-w-[520px] flex-1" aria-label={`${product.name}, ${c.name}`}>
        <img
          key={image.src}
          src={image.src}
          srcSet={srcSetOf(image.src)}
          sizes="(min-width: 768px) 520px, 90vw"
          alt={image.alt}
          loading="lazy"
          decoding="async"
          className="absolute inset-0 h-full w-full animate-[fade-in_0.6s_ease-in-out] object-contain mix-blend-multiply"
        />
      </Link>
      <div className="mt-6 flex flex-col items-center gap-3">
        <p className="t-caption uppercase tracking-[0.06em]">
          {product.name} · <span className="text-secondary">{c.name}</span>
        </p>
        <div role="radiogroup" aria-label="Cor" className="flex gap-2">
          {product.colors.slice(0, 6).map((o, i) => (
            <button
              key={o.key}
              type="button"
              role="radio"
              aria-checked={i === color}
              aria-label={o.name}
              onClick={() => setColor(i)}
              className={`grid h-6 w-6 place-items-center rounded-full ring-1 transition-shadow ${i === color ? "ring-primary" : "ring-transparent hover:ring-line"}`}
            >
              <span className="h-3.5 w-3.5 rounded-full" style={{ background: o.accent ? `linear-gradient(90deg, ${o.hex} 50%, ${o.accent} 50%)` : o.hex }} />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Cabeçalho de seção: título pequeno à esquerda e "Ver tudo" à direita (Zara). */
export function SectionHead({ title, href, count }: { title: string; href?: string; count?: number }) {
  return (
    <div className="flex items-baseline justify-between gap-6 px-[var(--pad)]">
      <h2 className="display-s font-display font-[200] uppercase">{title}</h2>
      <div className="flex items-baseline gap-6">
        {count !== undefined && <span className="t-caption text-secondary tabular-nums">{count} peças</span>}
        {href && (
          <Link href={href} className="nav-text underline underline-offset-4 transition-opacity hover:opacity-60">
            Ver tudo
          </Link>
        )}
      </div>
    </div>
  );
}

/*
 * Fileira dos looks da coleção (tela HOME do Figma): "Raiz — R$ 627 +" sobre cada foto,
 * cards altos que rolam na horizontal no celular e formam três colunas largas no desktop.
 */
export function LooksRow() {
  return (
    <section aria-labelledby="looks-titulo" className="py-16 lg:py-24">
      <div id="looks-titulo">
        <SectionHead title="Remanesce" href="/pecas?colecao=remanesce" />
      </div>
      <p className="t-small mt-3 max-w-[56ch] px-[var(--pad)] text-secondary">
        A primeira coleção da Aviva nasce da pinha da araucária e da lenda de Curiaçu e Guacira. Seis looks em denim, com o vermelho do pinhão por dentro.
      </p>
      <ul className="mt-8 flex snap-x snap-mandatory scroll-px-[var(--pad)] gap-[var(--gap)] overflow-x-auto px-[var(--pad)] pb-2 [scrollbar-width:none] lg:mt-10">
        {edits.map((e, i) => (
          <li key={e.slug} className="w-[78vw] shrink-0 snap-start sm:w-[46vw] lg:w-[calc((100vw-2*var(--pad)-2*var(--gap))/3)]">
            <Link href={editHref(e.slug)} className="group block">
              <p className="mb-3 flex items-center gap-3">
                <span className="t-small capitalize">{e.title}</span>
                <span className="t-small text-secondary">— {priceRange(e)}</span>
                <IconPlus className="h-4 w-4 transition-transform duration-500 ease-in-out group-hover:rotate-90" />
              </p>
              <div className="relative aspect-[544/719] overflow-hidden bg-panel">
                <img
                  src={e.image.front}
                  srcSet={srcSetOf(e.image.front)}
                  sizes="(min-width: 1025px) 33vw, 80vw"
                  alt={e.image.alt}
                  loading={i < 3 ? "eager" : "lazy"}
                  decoding="async"
                  className="absolute inset-0 h-full w-full object-cover transition-[opacity,transform] duration-700 ease-in-out pointer-fine:group-hover:scale-[1.02] pointer-fine:group-hover:opacity-0"
                />
                <img
                  src={e.image.back}
                  srcSet={srcSetOf(e.image.back)}
                  sizes="(min-width: 1025px) 33vw, 80vw"
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 h-full w-full object-cover opacity-0 transition-opacity duration-700 ease-in-out pointer-fine:group-hover:opacity-100"
                />
              </div>
              <p className="t-caption mt-3 uppercase tracking-[0.06em] text-secondary">
                Look {String(e.number).padStart(2, "0")} · {e.pieces.length} {e.pieces.length === 1 ? "peça" : "peças"}
              </p>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

/** Grade de peças (Zara: 2 colunas no celular, 4 no desktop). */
export function ProductGrid({ title, href, slugs, limit }: { title: string; href?: string; slugs?: string[]; limit?: number }) {
  const list = (slugs ? slugs.map((s) => getProduct(s)!) : productsByCollection("novas")).slice(0, limit);
  return (
    <section aria-label={title} className="py-16 lg:py-24">
      <SectionHead title={title} href={href} />
      <ul className="mt-8 grid grid-cols-2 gap-x-[var(--gap)] gap-y-10 px-[var(--pad)] md:grid-cols-3 lg:mt-10 lg:grid-cols-4">
        {list.map((p) => (
          <li key={p.slug}>
            <ProductCard product={p} />
          </li>
        ))}
      </ul>
    </section>
  );
}
