import { Hero } from "@/components/home/hero";
import { FeaturePanel, LooksRow, ProductGrid } from "@/components/home/sections";
import { SiteFooter } from "@/components/layout/site-footer";

/*
 * Home da Aviva (inspiração: zara.com/br e o header da Givenchy).
 * 1. Banner da campanha Remanesce em tela cheia, sorteado a cada visita.
 * 2. Telas de produto das peças novas (uma peça por tela, sobre cinza).
 * 3. Fileira dos seis looks da coleção e grade das novidades.
 */
export default function HomePage() {
  return (
    <>
      <Hero />
      <LooksRow />
      <FeaturePanel slug="vestido-alba" kicker="Novas peças · Vestido Alba" />
      <ProductGrid title="Novidades" href="/pecas?colecao=novas" limit={8} />
      <FeaturePanel slug="conjunto-cora" kicker="Novas peças · Conjunto Cora" />
      <ProductGrid
        title="Remanesce · peças"
        href="/pecas?colecao=remanesce"
        slugs={["jaqueta-raiz", "calca-raiz", "vestido-semente", "cropped-curiacu", "calca-curiacu", "cropped-gralha", "saia-gralha", "cropped-pinha"]}
      />
      <SiteFooter />
    </>
  );
}
