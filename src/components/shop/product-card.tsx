"use client";

/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { srcSetOf } from "@/components/look/figure";
import { IconHeart } from "@/components/icons/fine";
import { productHref, type Product, type ProductImage } from "@/data/products";
import { formatPrice } from "@/lib/format";
import { useHydrated } from "@/lib/hooks";
import { useFavorites } from "@/lib/store/favorites";

/** Foto de cartão: peça sobre o cinza de produto (inteira) ou foto do look (preenche). */
export function CardImage({ image, sizes, priority, className = "" }: { image: ProductImage; sizes: string; priority?: boolean; className?: string }) {
  const piece = image.kind === "peca";
  return (
    <img
      src={image.src}
      srcSet={srcSetOf(image.src)}
      sizes={srcSetOf(image.src) ? sizes : undefined}
      alt={image.alt}
      loading={priority ? "eager" : "lazy"}
      decoding="async"
      className={`absolute inset-0 h-full w-full ${piece ? "object-contain p-[8%] mix-blend-multiply" : "object-cover object-top"} ${className}`}
    />
  );
}

/** Coração fino de favoritar (guarda neste navegador). */
export function FavoriteButton({ slug, name, className = "" }: { slug: string; name: string; className?: string }) {
  const hydrated = useHydrated();
  const on = useFavorites((s) => s.slugs.includes(slug));
  const toggle = useFavorites((s) => s.toggle);
  const active = hydrated && on;
  return (
    <button
      type="button"
      onClick={(e) => {
        e.preventDefault();
        toggle(slug);
      }}
      aria-pressed={active}
      aria-label={active ? `Tirar ${name} dos favoritos` : `Guardar ${name} nos favoritos`}
      className={`relative grid h-10 w-10 place-items-center transition-opacity duration-300 hover:opacity-60 ${className}`}
    >
      <IconHeart filled={active} className="h-5 w-5" />
    </button>
  );
}

/*
 * Cartão de peça (grade da Givenchy/Zara): foto alta sobre cinza-claro, nome e preço pequenos
 * embaixo, centralizados no estilo da referência; no hover aparece a segunda foto.
 */
export function ProductCard({ product, priority, sizes = "(min-width: 1025px) 25vw, 50vw" }: { product: Product; priority?: boolean; sizes?: string }) {
  const second = product.images.details[1];
  return (
    <article className="group relative">
      <Link href={productHref(product.slug)} className="block" tabIndex={-1} aria-hidden>
        <div className="relative aspect-[3/4] overflow-hidden bg-product">
          <CardImage image={product.images.front} sizes={sizes} priority={priority} className={second ? "transition-opacity duration-700 ease-in-out pointer-fine:group-hover:opacity-0" : ""} />
          {second && (
            <CardImage image={{ ...second, alt: "" }} sizes={sizes} className="opacity-0 transition-opacity duration-700 ease-in-out pointer-fine:group-hover:opacity-100" />
          )}
          {product.isNew && <span className="t-caption absolute left-3 top-3 uppercase tracking-[0.06em] text-secondary">Novo</span>}
        </div>
      </Link>
      <div className="mt-3 flex items-start justify-between gap-2">
        <Link href={productHref(product.slug)} className="min-w-0">
          <h3 className="t-caption uppercase tracking-[0.04em]">{product.name}</h3>
          <p className="t-caption mt-0.5 tabular-nums text-secondary">{formatPrice(product.price)}</p>
          {product.colors.length > 1 && (
            <ul className="mt-2 flex gap-1.5" aria-label={`${product.colors.length} cores`}>
              {product.colors.slice(0, 5).map((c) => (
                <li key={c.key} title={c.name} className="h-2 w-2 overflow-hidden rounded-full ring-1 ring-line" style={{ background: c.accent ? `linear-gradient(90deg, ${c.hex} 50%, ${c.accent} 50%)` : c.hex }} />
              ))}
              {product.colors.length > 5 && <li className="t-caption -mt-1 leading-4 text-secondary">+{product.colors.length - 5}</li>}
            </ul>
          )}
        </Link>
        <FavoriteButton slug={product.slug} name={product.name} className="-mr-2 -mt-3 shrink-0" />
      </div>
    </article>
  );
}
