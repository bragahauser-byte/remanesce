/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import type { ReactNode } from "react";
import { AvivaLogo, AvivaMark, AvivaWordmark } from "@/components/brand/aviva";
import { IconAccount, IconArrowRight, IconBag, IconClose, IconHeart, IconMenu, IconPlus, IconSearch } from "@/components/icons/fine";
import { SiteFooter } from "@/components/layout/site-footer";
import { banners } from "@/data/banners";
import { asset } from "@/lib/paths";

export const metadata: Metadata = {
  title: "Manual da marca",
  description: "Identidade da Aviva: logotipo, monograma, cores, tipografia, ícones e aplicações.",
};

const palette = [
  { name: "Branco", hex: "#FFFFFF", rgb: "255 255 255", use: "Superfície principal: páginas, cards, fichas.", fg: "#0D0D0D", border: true },
  { name: "Preto", hex: "#0D0D0D", rgb: "13 13 13", use: "Texto, o A do monograma, botões.", fg: "#FFFFFF" },
  { name: "Azul", hex: "#263054", rgb: "38 48 84", use: "Sacola, menu de páginas, fundos de campanha.", fg: "#FFFFFF" },
  { name: "Vermelho pinhão", hex: "#A23E26", rgb: "162 62 38", use: "Acento raro: o que fica por dentro, alertas.", fg: "#FFFFFF" },
  { name: "Vermelho do monograma", hex: "#6B0B08", rgb: "107 11 8", use: "Só no V do monograma.", fg: "#FFFFFF" },
  { name: "Cinza de produto", hex: "#F5F5F4", rgb: "245 245 244", use: "Fundo das fotos de peça.", fg: "#0D0D0D", border: true },
];

const icons = [
  { C: IconMenu, n: "Menu" },
  { C: IconSearch, n: "Busca" },
  { C: IconBag, n: "Sacola" },
  { C: IconAccount, n: "Conta" },
  { C: IconHeart, n: "Favorito" },
  { C: IconClose, n: "Fechar" },
  { C: IconPlus, n: "Mais" },
  { C: IconArrowRight, n: "Seguir" },
];

function Section({ id, n, title, intro, children }: { id: string; n: string; title: string; intro: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-titulo`} className="scroll-mt-32 border-t border-line py-16 lg:py-24">
      <p className="t-caption tabular-nums uppercase tracking-[0.06em] text-secondary">{n}</p>
      <h2 id={`${id}-titulo`} className="display-m mt-3 font-display font-[200]">
        {title}
      </h2>
      <p className="t-small mt-4 max-w-[60ch] text-secondary">{intro}</p>
      <div className="mt-10">{children}</div>
    </section>
  );
}

/*
 * Manual da marca Aviva (rebrand de nov/2026): a marca se chama Aviva e Remanesce é a primeira
 * coleção. Logotipo e monograma vêm dos vetores da equipe (branding/*.svg).
 */
export default function BrandPage() {
  return (
    <>
      <div className="px-[var(--pad)] pb-8 pt-[calc(var(--header-h)+32px)] lg:pt-[calc(var(--header-h)+48px)]">
        <p className="t-caption uppercase tracking-[0.06em] text-secondary">Manual da marca · Novembro de 2026</p>
        <h1 className="display-xl mt-4 font-display font-[200]">Aviva</h1>
        <p className="t-lead mt-6 max-w-[40ch] text-secondary">
          Aviva é uma marca de moda autoral, feita de denim e de memória. O nome vem de reavivar: dar vida nova ao que já existe. Remanesce é a primeira coleção.
        </p>

        <Section id="logo" n="01" title="Logotipo e monograma" intro="O monograma cruza o A, em traço preto, com o V, em vermelho: duas letras, uma forma só, como a pinha e a semente. O logotipo AVIVA tem serifas cortadas e entra sozinho ou embaixo do monograma.">
          <div className="grid gap-[var(--gap)] md:grid-cols-3">
            <figure className="grid aspect-square place-items-center border border-line bg-[#fff]">
              <AvivaLogo title="Assinatura completa" className="h-1/2 w-auto" />
              <figcaption className="sr-only">Assinatura completa sobre branco</figcaption>
            </figure>
            <figure className="grid aspect-square place-items-center bg-[#0d0d0d] text-[#fff] [--logo-red:#c2352b]">
              <AvivaMark title="Monograma sobre preto" className="h-1/3 w-auto" />
            </figure>
            <figure className="grid aspect-square place-items-center bg-azul text-[#fff]">
              <AvivaWordmark title="Logotipo sobre azul" className="h-auto w-1/2" />
            </figure>
          </div>
          <ul className="t-small mt-6 grid gap-2 text-secondary md:grid-cols-3">
            <li>Assinatura completa: abertura, rodapé, embalagem.</li>
            <li>Monograma: header do site, favicon, etiquetas. Altura mínima de 16 px.</li>
            <li>Logotipo: menu, sacola, pé dos banners. Respiro igual à altura do I.</li>
          </ul>
        </Section>

        <Section id="cores" n="02" title="Cores" intro="Branco e preto sustentam tudo. O azul aparece em campanhas e na sacola; o vermelho, como na coleção, fica por dentro.">
          <ul className="grid grid-cols-2 gap-[var(--gap)] md:grid-cols-3 lg:grid-cols-6">
            {palette.map((c) => (
              <li key={c.hex}>
                <div className={`flex aspect-[3/4] flex-col justify-end p-3 ${c.border ? "border border-line" : ""}`} style={{ background: c.hex, color: c.fg }}>
                  <p className="t-caption uppercase tracking-[0.06em]">{c.hex}</p>
                </div>
                <p className="t-small mt-3">{c.name}</p>
                <p className="t-caption text-secondary">RGB {c.rgb}</p>
                <p className="t-caption mt-1 text-secondary">{c.use}</p>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="tipografia" n="03" title="Tipografia" intro="Duas famílias: PP Pangaia nos títulos e nomes, Instrument Sans (no lugar da PP Neue Montreal no site) no texto, nos rótulos e na navegação, sempre em caixa alta e corpo pequeno.">
          <div className="grid gap-12 md:grid-cols-2">
            <div>
              <p className="display-l font-display font-[200]">Remanesce</p>
              <p className="t-small mt-3 text-secondary">PP Pangaia Ultralight · títulos, nomes de coleção, abas do menu.</p>
            </div>
            <div>
              <p className="t-lead">Vestido Alba · R$ 507,98</p>
              <p className="nav-text mt-3">Adicionar à sacola</p>
              <p className="t-small mt-3 text-secondary">Instrument Sans · texto 12/14/16/20/24, navegação em caixa alta com 0,05em.</p>
            </div>
          </div>
        </Section>

        <Section id="icones" n="04" title="Ícones" intro="Traço de 1 px em grade de 24, pontas retas e nenhum preenchimento: finos como uma etiqueta de alta-costura. Usados no celular e nas ações.">
          <ul className="grid grid-cols-4 gap-[var(--gap)] md:grid-cols-8">
            {icons.map(({ C, n }) => (
              <li key={n} className="flex aspect-square flex-col items-center justify-center gap-3 border border-line">
                <C className="h-7 w-7" />
                <span className="t-caption text-secondary">{n}</span>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="aplicacoes" n="05" title="Aplicações" intro="Header no padrão das maisons: navegação pequena nas pontas, o monograma no centro e o logotipo no pé da foto. A gralha-azul, desenhada à mão, acompanha a sacola e o contato.">
          <div className="grid gap-[var(--gap)] md:grid-cols-[2fr_1fr]">
            <figure className="relative aspect-[16/10] overflow-hidden bg-azul">
              <img src={banners[2].desktopSmall} alt={banners[2].alt} className="absolute inset-0 h-full w-full object-cover" loading="lazy" />
              <div className="absolute inset-x-0 top-4 flex justify-center text-[#fff] [--logo-red:#c2352b]">
                <AvivaMark className="h-8 w-auto" />
              </div>
              <div className="absolute inset-x-0 bottom-4 flex justify-center text-[#fff]">
                <AvivaWordmark className="h-4 w-auto" />
              </div>
            </figure>
            <figure className="grid place-items-center border border-line bg-[#fff] p-8">
              <img src={asset("/images/marca/bird.svg")} alt="Gralha-azul em traço de pincel" className="h-40 w-auto" loading="lazy" />
            </figure>
          </div>
        </Section>
      </div>
      <SiteFooter />
    </>
  );
}
