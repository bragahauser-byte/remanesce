"use client";

/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { srcSetOf } from "@/components/look/figure";
import { IconMinus, IconPlus } from "@/components/icons/fine";
import { getColor, productHref } from "@/data/products";
import type { DetailedLine } from "@/lib/checkout";
import { formatPrice } from "@/lib/format";
import { useCart } from "@/lib/store/cart";
import { useStock } from "@/lib/stock";

/**
 * Linha da sacola (tela SACOLA do Figma): peça sobre branco à esquerda; nome, tamanho e cor,
 * preço; embaixo a quantidade (− 1 +) e "Deletar".
 */
export function CartLineItem({ line }: { line: DetailedLine }) {
  const { product } = line;
  const stockOf = useStock();
  const setQty = useCart((s) => s.setQty);
  const remove = useCart((s) => s.remove);
  const max = stockOf(product, line.size);
  const color = getColor(product, line.color);
  const thumb = color.images[0];
  const single = product.sizes.length === 1;
  const href = productHref(product.slug) + (line.color ? `?cor=${line.color}` : "");

  return (
    <li className="grid grid-cols-[minmax(96px,30%)_1fr] gap-x-[var(--gap)] border-b border-inverse/25 py-6 lg:grid-cols-[176px_1fr]">
      <Link href={href} tabIndex={-1} aria-hidden className="relative block aspect-[176/208] overflow-hidden bg-[#fff]">
        <img
          src={thumb.src}
          srcSet={srcSetOf(thumb.src)}
          sizes="176px"
          alt=""
          className={`absolute inset-0 h-full w-full ${thumb.kind === "peca" ? "object-contain p-[8%]" : "object-cover object-top"}`}
        />
      </Link>

      <div className="flex min-w-0 flex-col">
        <Link href={href} className="t-small block hover:underline hover:underline-offset-4">
          {product.name}
        </Link>
        <p className="t-caption mt-1 uppercase tracking-[0.04em] text-inverse-secondary">
          {single ? "Tamanho único" : line.size} · {color.name}
        </p>
        <p className="t-small mt-3 tabular-nums">{formatPrice(line.total)}</p>
        {line.qty > 1 && <p className="t-caption text-inverse-secondary">{formatPrice(product.price)} cada</p>}

        <div className="mt-auto flex flex-wrap items-center gap-x-8 gap-y-2 pt-6">
          <div className="flex items-center gap-1" role="group" aria-label={`Quantidade de ${product.name}`}>
            <button type="button" onClick={() => setQty(product.slug, line.size, line.qty - 1, max, line.color)} aria-label="Diminuir" className="grid h-9 w-9 place-items-center hover:opacity-60">
              <IconMinus className="h-4 w-4" />
            </button>
            <span className="t-small w-6 text-center tabular-nums" aria-live="polite">
              {line.qty}
            </span>
            <button
              type="button"
              onClick={() => setQty(product.slug, line.size, line.qty + 1, max, line.color)}
              disabled={line.qty >= max}
              aria-label="Aumentar"
              className="grid h-9 w-9 place-items-center hover:opacity-60 disabled:opacity-30"
            >
              <IconPlus className="h-4 w-4" />
            </button>
          </div>
          <button type="button" onClick={() => remove(product.slug, line.size, line.color)} className="nav-text underline underline-offset-4 hover:opacity-60">
            Deletar
          </button>
        </div>
        {line.qty > max && <p className="t-caption mt-2 text-[#ffc2c2]">Só restam {max} neste tamanho.</p>}
      </div>
    </li>
  );
}
