"use client";

/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { useEffect, useState } from "react";
import { srcSetOf } from "@/components/look/figure";
import { microcopy } from "@/data/copy";
import { getProduct, productHref } from "@/data/products";
import { totals, type ShippingOption } from "@/lib/checkout";
import { formatPrice, installmentsLabel } from "@/lib/format";
import { useHydrated } from "@/lib/hooks";
import { asset } from "@/lib/paths";
import { useCart } from "@/lib/store/cart";
import { CartLineItem } from "./cart-line";
import { CouponForm } from "./order-summary";
import { ShippingEstimate } from "./shipping-estimate";

const youMayLike = ["cropped-pinha", "vestido-alba", "jaqueta-raiz", "corset-trancado", "vestido-semente", "conjunto-cora"];

/**
 * Sacola sobre o azul da marca (#263054), tela SACOLA do Figma: "Sua seleção (n)" com as peças
 * à esquerda, o resumo com a gralha à direita, "Continuar" em branco e, embaixo,
 * "Você também pode gostar".
 */
export function BagView() {
  const hydrated = useHydrated();
  const lines = useCart((s) => s.lines);
  const coupon = useCart((s) => s.coupon);
  const [shipping, setShipping] = useState<ShippingOption | null>(null);
  const t = totals(hydrated ? lines : [], coupon, shipping?.price ?? null);

  // O fundo da página inteira (inclusive o "elástico" da rolagem) fica azul enquanto a sacola está aberta.
  useEffect(() => {
    const html = document.documentElement;
    const meta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
    const previous = meta?.content;
    html.style.background = "var(--azul)";
    meta?.setAttribute("content", "#263054");
    return () => {
      html.style.background = "";
      if (previous) meta?.setAttribute("content", previous);
    };
  }, []);

  const count = t.pieces;
  const inBag = new Set(t.detailed.map((l) => l.slug));
  const suggestions = youMayLike.filter((s) => !inBag.has(s)).slice(0, 4).map((s) => getProduct(s)!);
  const row = "flex items-baseline justify-between gap-6 py-1.5";

  return (
    <section aria-labelledby="sacola-titulo" className="surface-azul min-h-dvh px-[var(--pad)] pb-24 pt-[calc(var(--header-h)+24px)] lg:pt-[calc(var(--header-h)+40px)]">
      <div className="grid gap-x-[var(--gap)] gap-y-12 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <h1 id="sacola-titulo" className="nav-text border-b border-inverse/25 pb-3" aria-live="polite">
            Sua seleção {hydrated ? `(${count})` : ""}
          </h1>

          {!hydrated ? (
            <div className="min-h-[40vh]" aria-busy="true" />
          ) : t.detailed.length === 0 ? (
            <div className="border-b border-inverse/25 py-16">
              <p className="display-s max-w-[16ch] font-display font-[200]">{microcopy.emptyBag}</p>
              <p className="t-small mt-4 max-w-[40ch] text-inverse-secondary">As peças que você guardar aparecem aqui, com o tamanho e a cor escolhidos.</p>
              <Link href="/pecas" className="nav-text mt-10 flex h-12 w-full max-w-[343px] items-center justify-center bg-[#fff] text-[#111] transition-opacity duration-300 hover:opacity-85">
                {microcopy.emptyBagCta}
              </Link>
            </div>
          ) : (
            <ul>
              {t.detailed.map((l) => (
                <CartLineItem key={`${l.slug}:${l.size}:${l.color ?? ""}`} line={l} />
              ))}
            </ul>
          )}
        </div>

        {hydrated && t.detailed.length > 0 && (
          <aside aria-labelledby="resumo-titulo" className="lg:sticky lg:top-[calc(var(--header-h)+40px)] lg:col-span-4 lg:col-start-9 lg:self-start">
            <div className="flex items-end justify-between border-b border-inverse/25 pb-3">
              <h2 id="resumo-titulo" className="nav-text">
                Resumo
              </h2>
              <img src={asset("/images/marca/bird.svg")} alt="" width={40} height={40} className="h-8 w-auto invert" />
            </div>
            <dl className="t-caption mt-3 border-b border-inverse/25 pb-3 text-inverse-secondary">
              <div className={row}>
                <dt>Subtotal</dt>
                <dd className="tabular-nums text-inverse">{formatPrice(t.subtotal)}</dd>
              </div>
              {t.discount > 0 && (
                <div className={row}>
                  <dt>Cupom {t.coupon?.code}</dt>
                  <dd className="tabular-nums text-inverse">− {formatPrice(t.discount)}</dd>
                </div>
              )}
              <div className={row}>
                <dt>Frete</dt>
                <dd className="text-right">{shipping ? (shipping.price === 0 ? "Grátis" : formatPrice(shipping.price)) : "Calculado no próximo passo"}</dd>
              </div>
            </dl>
            <div className="mt-4 flex items-baseline justify-between">
              <p className="t-small">Total</p>
              <p className="t-small tabular-nums">{formatPrice(t.total)}</p>
            </div>
            <p className="t-caption mt-1 text-inverse-secondary">
              {installmentsLabel(t.total)}
              {installmentsLabel(t.total).startsWith("ou") ? " sem juros" : ""}
            </p>
            <Link
              href="/checkout"
              className="nav-text mt-6 flex h-12 w-full items-center justify-center bg-[#fff] text-[#111] transition-opacity duration-300 hover:opacity-85 focus-visible:outline-[#fff]"
            >
              Continuar ({count})
            </Link>
            <p className="t-caption mt-3 text-inverse-secondary">Ao continuar, você aceita os Termos de compra e a Política de privacidade. {microcopy.demo}</p>

            <div className="mt-10 grid gap-8">
              <ShippingEstimate subtotal={t.subtotal} freeByCoupon={!!t.coupon?.freeShipping} selected={shipping?.id ?? null} onSelect={setShipping} />
              <div className="[&>div]:mt-0 [&>form]:mt-0">
                <CouponForm />
              </div>
            </div>
          </aside>
        )}

        <section aria-labelledby="sugestoes-titulo" className="lg:col-span-7">
          <h2 id="sugestoes-titulo" className="nav-text border-b border-inverse/25 pb-3">
            Você também pode gostar
          </h2>
          <ul className="mt-6 grid grid-cols-2 gap-x-[var(--gap)] gap-y-8 md:grid-cols-4">
            {suggestions.map((p) => (
              <li key={p.slug}>
                <Link href={productHref(p.slug)} className="group block">
                  <span className="relative block aspect-[176/208] overflow-hidden bg-[#fff]">
                    <img
                      src={p.images.front.src}
                      srcSet={srcSetOf(p.images.front.src)}
                      sizes="(min-width: 1025px) 15vw, 45vw"
                      alt=""
                      loading="lazy"
                      className={`absolute inset-0 h-full w-full transition-transform duration-700 ease-in-out group-hover:scale-[1.03] ${p.images.front.kind === "peca" ? "object-contain p-[8%]" : "object-cover object-top"}`}
                    />
                  </span>
                  <span className="t-caption mt-2 block">{p.name}</span>
                  <span className="t-caption block tabular-nums text-inverse-secondary">{formatPrice(p.price)}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </section>
  );
}
