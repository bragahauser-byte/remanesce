/*
 * Catálogo da Aviva (nov/2026).
 * - Coleção Remanesce: as 13 peças das fichas técnicas (Grupo 04, Design de Moda UAM), com os
 *   nomes da ficha da equipe e os preços da tabela oficial de dez/2026. Fotos reais da campanha em
 *   public/images/pecas/<look>/ (quais são de cada peça: remanesce-fotos.ts).
 * - Peças novas (fora da coleção): textos e preços enviados pela equipe em 18/nov
 *   ("produtos novos.txt"); ilustrações em public/images/novas/ (npm run imagens:aviva).
 * Preços em centavos. Estoques são fictícios (projeto acadêmico).
 */

import { asset } from "@/lib/paths";
import { getLook, photo } from "./looks";
import { piecePhotos } from "./remanesce-fotos";

export type Category = "jaquetas" | "tops" | "blusas" | "vestidos" | "macacoes" | "calcas" | "saias" | "shorts" | "conjuntos";

export const categories: { key: Category; label: string; singular: string }[] = [
  { key: "jaquetas", label: "Jaquetas", singular: "Jaqueta" },
  { key: "tops", label: "Tops e croppeds", singular: "Top" },
  { key: "blusas", label: "Blusas", singular: "Blusa" },
  { key: "vestidos", label: "Vestidos", singular: "Vestido" },
  { key: "macacoes", label: "Macacões", singular: "Macacão" },
  { key: "calcas", label: "Calças", singular: "Calça" },
  { key: "saias", label: "Saias", singular: "Saia" },
  { key: "shorts", label: "Shorts e bermudas", singular: "Short" },
  { key: "conjuntos", label: "Conjuntos", singular: "Conjunto" },
];

export type CollectionKey = "remanesce" | "novas";

export const collections: Record<CollectionKey, { label: string; short: string; href: string }> = {
  remanesce: { label: "Coleção Remanesce", short: "Remanesce", href: "/pecas?colecao=remanesce" },
  novas: { label: "Novas peças", short: "Novidades", href: "/pecas?colecao=novas" },
};

export type ProductImage = {
  src: string;
  kind: "look" | "detalhe" | "peca";
  /** Fotos de look: "cover" (foto de estúdio) ou "contain" (recorte sem fundo). */
  fit?: "cover" | "contain";
  alt: string;
  /** Só para recortes: ponto focal e ampliação. */
  objectPosition?: string;
  zoom?: number;
};

export type Size = { label: string; stock: number };

export type ColorOption = {
  key: string;
  name: string;
  /** Cor principal e, quando houver, a do vivo/detalhe (amostra dividida). */
  hex: string;
  accent?: string;
  images: ProductImage[];
};

export type Product = {
  slug: string;
  code: string;
  name: string;
  category: Category;
  collection: CollectionKey;
  /** Número do look da coleção Remanesce (null para as peças novas). */
  look: number | null;
  short: string;
  /** Texto longo da página da peça. */
  story: string;
  price: number;
  /** Cor padrão, por extenso (sacola, pedido). */
  color: string;
  colors: ColorOption[];
  images: { front: ProductImage; back: ProductImage; details: ProductImage[] };
  sizes: Size[];
  composition: string;
  care: string[];
  /** Lista de detalhes técnicos (ficha). */
  details: string[];
  /** Peças que formam o conjunto (vendidas também separadas). */
  set?: string[];
  isNew: boolean;
  createdAt: string;
};

const letters = (stock: [number, number, number, number, number]): Size[] =>
  ["PP", "P", "M", "G", "GG"].map((label, i) => ({ label, stock: stock[i] }));

const numbers = (stock: [number, number, number, number, number, number]): Size[] =>
  ["34", "36", "38", "40", "42", "44"].map((label, i) => ({ label, stock: stock[i] }));

const DENIM = "Denim 99% algodão e 1% elastano. Travetes e forros em vermelho pinhão.";
const CARE_DENIM = [
  "Lavar do avesso, em água fria.",
  "Não usar alvejante. Secar à sombra.",
  "Passar em temperatura média, pelo avesso.",
  "Quanto menos lavar, mais ela guarda sua forma.",
];
const CARE_LIGHT = ["Lavar à mão ou em ciclo delicado, em água fria.", "Não torcer. Secar à sombra, na horizontal.", "Passar em temperatura baixa."];

/* -------------------------------------------------- coleção Remanesce */

const INDIGO: Omit<ColorOption, "images"> = { key: "indigo", name: "Índigo · vermelho pinhão", hex: "#1d2436", accent: "#7a1a14" };

/**
 * Fotos da peça (pasta dela em "coleção remanesce", na ordem da equipe) e, depois, a frente e a
 * segunda vista do look. Peça sem pasta própria usa só as do look.
 */
function pieceImages(slug: string, n: number, piece: string) {
  const look = getLook(n)!;
  const second = look.backLabel === "Costas" ? "de costas" : look.backLabel.toLowerCase();
  const own: ProductImage[] = (piecePhotos[slug] ?? []).map((id, i) => ({
    src: photo(look.folder, id),
    kind: "look",
    fit: "cover",
    alt: `${piece}, foto ${i + 1} da peça, na campanha do look ${look.name}`,
  }));
  const front: ProductImage = { src: look.front, kind: "look", fit: look.fit, alt: `${piece} no look ${look.name}, de frente` };
  const back: ProductImage = { src: look.back, kind: "look", fit: look.fit, alt: `${piece} no look ${look.name}, ${second}` };
  const details = [...own, front, back].filter((img, i, all) => all.findIndex((o) => o.src === img.src) === i);
  return { images: { front: details[0], back: details[1] ?? back, details }, colors: [{ ...INDIGO, images: details }] };
}

type RemanesceInput = Omit<Product, "collection" | "colors" | "images" | "composition" | "care" | "color" | "isNew">;

const remanesce = (p: RemanesceInput): Product => {
  const pics = pieceImages(p.slug, p.look!, p.name);
  return { ...p, collection: "remanesce", color: INDIGO.name, composition: DENIM, care: CARE_DENIM, isNew: false, ...pics };
};

const remanesceProducts: Product[] = [
  // Look 05 · Raiz
  remanesce({
    slug: "jaqueta-raiz",
    code: "AVV-RMN-05-JAQ",
    name: "Jaqueta Raiz",
    category: "jaquetas",
    look: 5,
    price: 99365,
    short: "Jaqueta cropped de gola alta, com pregas na frente e nas costas, zíper escondido por vista e travetes em linha vermelha.",
    story:
      "Por dentro, o forro é vermelho, como o pinhão guardado na pinha. As pregas descem pela frente e pelas costas e se prendem em travetes vermelhos; barra e punhos de 4 cm fecham a silhueta ampla das mangas.",
    details: ["Gola alta", "Fecho com zíper sob vista", "Pregas na frente e nas costas", "Travetes em linha vermelha", "Forro vermelho interno", "Punho e barra de 4 cm"],
    sizes: letters([2, 4, 5, 3, 1]),
    createdAt: "2026-05-10",
  }),
  remanesce({
    slug: "cropped-raiz",
    code: "AVV-RMN-05-TOP",
    name: "Cropped Raiz",
    category: "tops",
    look: 5,
    price: 59470,
    short: "Top cropped com pregas frontais, alças finas e amarração nas costas em tecido bordô.",
    story: "A camada de baixo do look Raiz. As pregas da frente repetem o desenho da jaqueta, e a amarração bordô nas costas ajusta a peça ao corpo.",
    details: ["Pregas frontais", "Alças", "Amarração traseira em tecido bordô"],
    sizes: letters([2, 3, 4, 3, 1]),
    createdAt: "2026-05-10",
  }),
  remanesce({
    slug: "calca-raiz",
    code: "AVV-RMN-05-CAL",
    name: "Calça Raiz",
    category: "calcas",
    look: 5,
    price: 110315,
    short: "Calça de pregas com bolso faca e martingale de botão para ajustar o cós, marcada por travetes vermelhos.",
    story: "As pregas correm pelas laterais como seiva, presas em travetes vermelhos que só aparecem quando o corpo se move. Pernas amplas, bolso faca e martingale com botão para ajustar a cintura.",
    details: ["Pregas com travetes vermelhos", "Bolso faca", "Martingale com botão para ajuste no cós", "Barra de 1,5 cm"],
    sizes: numbers([1, 3, 4, 4, 2, 1]),
    createdAt: "2026-05-10",
  }),
  // Look 02 · Semente
  remanesce({
    slug: "vestido-semente",
    code: "AVV-RMN-02-VES",
    name: "Vestido Semente",
    category: "vestidos",
    look: 2,
    price: 150857,
    short: "Vestido midi de decote arredondado, com pregas na frente e nas costas presas por travetes vermelhos.",
    story: "Cada losango é uma semente guardada. As pregas se encontram em travetes vermelhos, pequenos pontos de vida presos no denim, e a barra termina em pontas, como a pinha madura.",
    details: ["Decote arredondado", "Pregas na frente e nas costas", "Travetes vermelhos", "Zíper invisível na lateral"],
    sizes: letters([1, 2, 3, 2, 1]),
    createdAt: "2026-04-02",
  }),
  // Look 03 · Curiaçu
  remanesce({
    slug: "cropped-curiacu",
    code: "AVV-RMN-03-COL",
    name: "Cropped Curiaçu",
    category: "tops",
    look: 3,
    price: 72511,
    short: "Colete cropped de gola, com fecho frontal em zíper e camadas sobrepostas feitas do próprio tecido.",
    story: "Curiaçu era o mais alto da tribo e, ferido, virou a primeira araucária. As camadas descem pelo corpo como galhos, e o zíper frontal mantém a peça de pé, reta como um tronco.",
    details: ["Gola", "Fecho frontal com zíper", "Camadas sobrepostas do próprio tecido", "Pala reta"],
    sizes: letters([2, 3, 4, 2, 1]),
    createdAt: "2026-04-18",
  }),
  remanesce({
    slug: "calca-curiacu",
    code: "AVV-RMN-03-CAL",
    name: "Calça Curiaçu",
    category: "calcas",
    look: 3,
    price: 107201,
    short: "Calça wide leg de cintura alta com camadas sobrepostas descendo pelas laterais.",
    story: "As camadas, cortadas do próprio denim, descem pelas laterais como galhos que parecem flechas cravadas no tronco. Força e sacrifício na mesma linha vertical.",
    details: ["Modelagem wide leg", "Camadas sobrepostas nas laterais", "Bolso relógio", "Barra de 1,5 cm"],
    sizes: numbers([1, 2, 4, 4, 2, 1]),
    createdAt: "2026-04-18",
  }),
  // Look 04 · Guacira
  remanesce({
    slug: "cropped-guacira",
    code: "AVV-RMN-04-TOP",
    name: "Cropped Guacira",
    category: "tops",
    look: 4,
    price: 84089,
    short: "Top cropped com prega invertida, gola alta com fecho por botão e amarração nas costas em tecido bordô.",
    story: "Guacira procurou Curiaçu na mata e virou gralha-azul. A prega invertida guarda o vermelho por dentro; por fora, só a gola alta e o desenho limpo do denim.",
    details: ["Prega invertida frontal", "Gola alta com fecho por botão", "Sem alças", "Amarração traseira em tecido bordô"],
    sizes: letters([2, 3, 4, 3, 1]),
    createdAt: "2026-04-25",
  }),
  remanesce({
    slug: "bermuda-guacira",
    code: "AVV-RMN-04-BER",
    name: "Bermuda Guacira",
    category: "shorts",
    look: 4,
    price: 98450,
    short: "Bermuda com pregas e ajuste no cós, bolso faca e martingale de botão.",
    story: "Pregas com o vermelho por dentro, que aparece só no movimento. Bolso faca, bolso chapado com detalhe e martingale com botão para ajustar a cintura.",
    details: ["Pregas com tecido interno vermelho", "Bolso faca", "Bolso chapado com detalhe", "Martingale com botão", "Barra de 1,5 cm"],
    sizes: numbers([1, 2, 3, 3, 2, 1]),
    createdAt: "2026-04-25",
  }),
  // Look 01 · Gralha
  remanesce({
    slug: "cropped-gralha",
    code: "AVV-RMN-01-TOP",
    name: "Cropped Gralha",
    category: "tops",
    look: 1,
    price: 82007,
    short: "Top de uma alça só, com camadas removíveis presas por botões, como uma asa aberta.",
    story: "As camadas sobem por um ombro como penas de uma asa. São removíveis: presas por botões de massa em elástico, deixam o top liso quando a ocasião pede.",
    details: ["Uma alça", "Camadas removíveis", "Botões de massa em elástico", "Recortes de modelagem"],
    sizes: letters([2, 4, 5, 3, 1]),
    createdAt: "2026-03-12",
  }),
  remanesce({
    slug: "saia-gralha",
    code: "AVV-RMN-01-SAI",
    name: "Saia Gralha",
    category: "saias",
    look: 1,
    price: 89295,
    short: "Saia de barra assimétrica com pala em V e cascata de camadas sobrepostas no quadril.",
    story: "A cascata de camadas desce pelo quadril como a gralha em voo. As camadas são cortadas do próprio tecido, e a barra assimétrica deixa a saia sempre em movimento.",
    details: ["Barra assimétrica", "Pala em V", "Camadas sobrepostas do próprio tecido"],
    sizes: letters([1, 3, 4, 2, 1]),
    createdAt: "2026-03-12",
  }),
  // Look 06 · Pinha
  remanesce({
    slug: "cropped-pinha",
    code: "AVV-RMN-06-JAQ",
    name: "Jaqueta Cropped Pinha",
    category: "jaquetas",
    look: 6,
    price: 60843,
    short: "Jaqueta cropped de ombros vazados, gola alta, zíper e camadas sobrepostas nas mangas.",
    story: "As mangas são feitas de camadas, como escamas de uma pinha, e os ombros vazados deixam a peça leve. Gola alta e zíper frontal fecham a silhueta curta.",
    details: ["Ombros vazados", "Camadas sobrepostas nas mangas", "Gola alta", "Fecho com zíper"],
    sizes: letters([1, 3, 3, 2, 1]),
    createdAt: "2026-05-20",
  }),
  remanesce({
    slug: "capa-saia-pinha",
    code: "AVV-RMN-06-SAI",
    name: "Saia Pinha",
    category: "saias",
    look: 6,
    price: 63943,
    short: "Saia removível de camadas, com fecho por botão na lateral e fenda frontal, para usar sobre o short.",
    story: "Uma capa de escamas que se veste por cima do short. O fecho lateral de botão permite tirar e pôr a saia em segundos; as pontas vermelhas aparecem entre as camadas.",
    details: ["Camadas sobrepostas do próprio tecido", "Fecho por botão na lateral", "Fenda frontal", "Removível"],
    sizes: letters([2, 3, 3, 2, 1]),
    createdAt: "2026-05-20",
  }),
  shortsAurora(),
];

/** Shorts Aurora (dez/2026): as ilustrações da equipe em três cores. */
function shortsAurora(): Product {
  const name = "Shorts Aurora";
  const colors: ColorOption[] = [
    { key: "azul", name: "Azul", hex: "#34476a" },
    { key: "verde", name: "Verde", hex: "#2f4a2c" },
    { key: "vermelho", name: "Vermelho", hex: "#6e2a26" },
  ].map((t) => ({
    ...t,
    images: [{ src: asset(`/images/novas/shorts-aurora-${t.key}-800.webp`), kind: "peca" as const, alt: `${name}, ${t.name.toLowerCase()}, ilustração da peça` }],
  }));
  const first = colors[0];
  return {
    slug: "shorts-aurora",
    code: "AVV-RMN-06-SHO",
    name,
    category: "shorts",
    look: 6,
    collection: "remanesce",
    price: 23682,
    short: "Shorts curto five pockets em denim, com cós de passantes e fecho por botão e zíper.",
    story: "Um five pockets curto e limpo, de cós com passantes e botão no mesmo tom do denim. Uma base simples para compor com as peças da coleção ou para ser usado sozinho.",
    details: ["Five pockets", "Cós com passantes", "Fecho por botão e zíper", "Comprimento curto"],
    colors,
    color: first.name,
    composition: DENIM,
    care: CARE_DENIM,
    images: { front: first.images[0], back: first.images[0], details: first.images },
    sizes: numbers([1, 2, 3, 3, 2, 1]),
    isNew: false,
    createdAt: "2026-05-20",
  };
}

/* ------------------------------------------------------- peças novas */

type Tone = { key: string; name: string; hex: string; accent?: string };

const TONES: Record<string, Tone> = {
  verde: { key: "verde", name: "Verde", hex: "#2f4a2c" },
  azul: { key: "azul", name: "Azul", hex: "#34476a" },
  vermelho: { key: "vermelho", name: "Vermelho", hex: "#6e2a26" },
  preto: { key: "preto", name: "Preto", hex: "#161616" },
  marrom: { key: "marrom", name: "Marrom", hex: "#4a3a2c" },
  "verde-vermelho": { key: "verde-vermelho", name: "Verde com vivo vermelho", hex: "#2f4a2c", accent: "#6e2a26" },
  "verde-azul": { key: "verde-azul", name: "Verde com vivo azul", hex: "#2f4a2c", accent: "#34476a" },
  "vermelho-vermelho": { key: "vermelho-vermelho", name: "Vermelho tom sobre tom", hex: "#6e2a26", accent: "#4d1a17" },
  "vermelho-azul": { key: "vermelho-azul", name: "Vermelho com vivo azul", hex: "#6e2a26", accent: "#34476a" },
  "azul-verde": { key: "azul-verde", name: "Azul com vivo verde", hex: "#34476a", accent: "#2f4a2c" },
  "azul-vermelho": { key: "azul-vermelho", name: "Azul com vivo vermelho", hex: "#34476a", accent: "#6e2a26" },
};

/** Ilustração da peça (800 px; a de 1600 entra pelo srcset). */
const novaSrc = (slug: string, tone: string) => asset(`/images/novas/${slug}-${tone}-800.webp`);

/** Cores de uma peça nova: cada cor tem as ilustrações de uma ou mais peças (conjuntos). */
function tones(name: string, tonesList: string[], sources: string[]): ColorOption[] {
  return tonesList.map((t) => ({
    ...TONES[t],
    images: sources.map((s) => ({ src: novaSrc(s, t), kind: "peca" as const, alt: `${name}, ${TONES[t].name.toLowerCase()}, ilustração da peça` })),
  }));
}

type NovaInput = Omit<Product, "collection" | "look" | "images" | "color" | "isNew" | "care" | "composition"> & {
  composition: string;
  care?: string[];
};

const nova = (p: NovaInput): Product => {
  const first = p.colors[0];
  return {
    ...p,
    collection: "novas",
    look: null,
    color: first.name,
    care: p.care ?? CARE_DENIM,
    images: { front: first.images[0], back: first.images[1] ?? first.images[0], details: first.images },
    isNew: true,
  };
};

const SARJA = "Sarja de algodão com elastano.";
const JEANS = "Jeans 99% algodão e 1% elastano.";

const novasProducts: Product[] = [
  nova({
    slug: "vestido-alba",
    code: "AVV-NOV-ALBA",
    name: "Vestido Alba",
    category: "vestidos",
    price: 50798,
    short: "Vestido longo frente única em sarja, de caimento estruturado e visual atemporal.",
    story:
      "O vestido longo Alba traduz elegância e personalidade em uma silhueta marcante. Confeccionado em sarja, possui modelagem frente única que valoriza os ombros e traz um toque contemporâneo à peça. Com caimento estruturado e visual atemporal, é uma escolha versátil para composições que expressam autenticidade e sofisticação.",
    colors: tones("Vestido Alba", ["verde", "azul", "vermelho", "preto"], ["vestido-alba"]),
    details: ["Comprimento longo", "Modelagem frente única", "Alças finas cruzadas nas costas", "Caimento estruturado"],
    composition: SARJA,
    sizes: letters([2, 3, 4, 3, 2]),
    createdAt: "2026-11-18",
  }),
  nova({
    slug: "conjunto-cora",
    code: "AVV-NOV-CORA",
    name: "Conjunto Cora",
    category: "conjuntos",
    price: 61643,
    short: "Jaqueta cropped em nylon Taslan e shorts em sarja, de inspiração esportiva.",
    story:
      "Conjunto de inspiração esportiva e estética contemporânea, composto por jaqueta cropped em nylon Taslan e shorts em sarja. A combinação de volumes, recortes e texturas traz personalidade à produção, equilibrando leveza e estrutura. Uma proposta marcante que une funcionalidade e design em uma composição cheia de atitude.",
    colors: tones(
      "Conjunto Cora",
      ["verde", "vermelho", "azul", "verde-vermelho", "verde-azul", "vermelho-vermelho", "vermelho-azul", "azul-verde", "azul-vermelho"],
      ["conjunto-cora"],
    ),
    details: ["Jaqueta cropped em nylon Taslan", "Shorts em sarja", "Vendidos também separados", "Combinações de cor no zíper e nos punhos"],
    set: ["jaqueta-cora", "shorts-cora"],
    composition: "Jaqueta em nylon Taslan; shorts em sarja de algodão.",
    sizes: letters([2, 3, 4, 3, 2]),
    createdAt: "2026-11-18",
  }),
  nova({
    slug: "jaqueta-cora",
    code: "AVV-NOV-CORA-J",
    name: "Jaqueta Cora",
    category: "jaquetas",
    price: 34130,
    short: "Jaqueta cropped em nylon Taslan, com gola alta, zíper frontal e mangas de volumes arredondados.",
    story:
      "Jaqueta cropped confeccionada em nylon Taslan, com gola alta, fechamento frontal por zíper e modelagem de mangas amplas. O destaque fica por conta dos volumes arredondados nas mangas, criados por recortes e franzimentos que conferem uma construção diferenciada à peça. Possui acabamento ajustado na barra e nos punhos.",
    colors: tones("Jaqueta Cora", ["verde", "vermelho", "azul", "verde-vermelho", "vermelho-azul", "azul-vermelho"], ["conjunto-cora"]),
    details: ["Nylon Taslan", "Gola alta", "Fecho frontal com zíper", "Mangas com volumes franzidos", "Barra e punhos ajustados"],
    composition: "Nylon Taslan.",
    care: CARE_LIGHT,
    sizes: letters([2, 3, 4, 3, 2]),
    createdAt: "2026-11-18",
  }),
  nova({
    slug: "shorts-cora",
    code: "AVV-NOV-CORA-S",
    name: "Shorts Cora",
    category: "shorts",
    price: 29367,
    short: "Shorts de sarja de cintura alta, com bolsos laterais e bolso aplicado na perna.",
    story:
      "Shorts confeccionado em sarja, com modelagem de cintura alta e comprimento curto. Possui cós com passantes, fechamento frontal por botão e zíper, bolsos laterais e detalhe de bolso aplicado na perna. Uma peça de visual utilitário, com estrutura e personalidade.",
    colors: tones("Shorts Cora", ["verde", "vermelho", "azul"], ["shorts-cora"]),
    details: ["Cintura alta", "Cós com passantes", "Botão e zíper", "Bolsos laterais", "Bolso aplicado na perna"],
    composition: SARJA,
    sizes: numbers([1, 2, 4, 4, 2, 1]),
    createdAt: "2026-11-18",
  }),
  nova({
    slug: "blusa-estela",
    code: "AVV-NOV-ESTELA",
    name: "Blusa Estela",
    category: "blusas",
    price: 29842,
    short: "Blusa cropped transpassada em crepe georgette, com gola alta e mangas bufantes de volume duplo.",
    story:
      "Blusa cropped transpassada em crepe georgette, de caimento fluido e corpo estruturado. A gola alta contrasta com o decote em V profundo do transpasse, que forma um drapeado suave na frente. As mangas longas e bufantes têm volume duplo, com elástico no meio e punhos justos. A barra é finalizada com elástico franzido, que ajusta a peça ao corpo.",
    colors: tones("Blusa Estela", ["vermelho", "azul", "verde"], ["blusa-estela"]),
    details: ["Crepe georgette", "Gola alta", "Decote em V transpassado", "Mangas bufantes de volume duplo", "Barra com elástico franzido"],
    composition: "Crepe georgette.",
    care: CARE_LIGHT,
    sizes: letters([2, 3, 4, 3, 2]),
    createdAt: "2026-11-18",
  }),
  nova({
    slug: "calca-musseline",
    code: "AVV-NOV-MUSS",
    name: "Calça Musseline",
    category: "calcas",
    price: 58482,
    short: "Calça fluida de musseline com cós elástico em losangos, que vira pantacourt na cintura alta e pantalona na cintura baixa.",
    story:
      "Calça de modelagem ampla e fluida em musseline, com caimento leve e movimento nas pernas. O cós elástico em losangos marca a cintura e dá ajuste confortável. As pernas se alargam em direção à barra, com recortes verticais que valorizam o caimento. Versátil, pode ser usada na cintura alta, ficando como pantacourt, ou na cintura baixa, ficando como pantalona.",
    colors: tones("Calça Musseline", ["verde", "vermelho", "azul", "marrom"], ["calca-musseline"]).map((c) => ({ ...c, name: `Cós ${c.name.toLowerCase()}` })),
    details: ["Musseline", "Cós elástico em losangos", "Recortes verticais", "Duas alturas de uso: pantacourt ou pantalona"],
    composition: "Musseline de algodão.",
    care: CARE_LIGHT,
    sizes: letters([2, 3, 4, 3, 2]),
    createdAt: "2026-11-18",
  }),
  nova({
    slug: "macacao-utilitario",
    code: "AVV-NOV-MAC-U",
    name: "Macacão Utilitário",
    category: "macacoes",
    price: 62892,
    short: "Macacão de sarja com gola alta, transpasse diagonal, bolsos cargo e barra balonê com punhos.",
    story:
      "Macacão de sarja de modelagem utilitária e estruturada. A parte de cima tem gola alta com um botão na gola e fechamento transpassado na diagonal, finalizado com outro botão no peito. As mangas curtas têm a barra dobrada, e os recortes e pences marcam o corpo. A cintura é definida por um cós com botão e braguilha. A calça é de cintura alta e pernas amplas, com caimento reto e solto que se afunila em direção à barra, formando um volume balonê fechado por punhos justos no tornozelo. Os bolsos cargo laterais, com aba, reforçam o estilo utilitário.",
    colors: tones("Macacão Utilitário", ["vermelho", "azul", "verde"], ["macacao-utilitario"]),
    details: ["Gola alta com botão", "Transpasse diagonal", "Mangas curtas com barra dobrada", "Bolsos cargo com aba", "Barra balonê com punhos"],
    composition: SARJA,
    sizes: letters([1, 3, 4, 3, 1]),
    createdAt: "2026-11-18",
  }),
  nova({
    slug: "macacao-pantalona",
    code: "AVV-NOV-MAC-P",
    name: "Macacão Pantalona",
    category: "macacoes",
    price: 57396,
    short: "Macacão pantalona de sarja com ombros estruturados e decote profundo em V.",
    story:
      "Macacão pantalona de sarja, com modelagem estruturada e elegante. Os ombros são marcados e estruturados, e o decote profundo em V alonga a silhueta. A parte de cima é ajustada ao corpo, com pences que modelam o busto e a cintura, definida por um cós fino. As pernas são amplas e retas, com caimento solto e alongado até a barra.",
    colors: tones("Macacão Pantalona", ["azul", "verde", "vermelho"], ["macacao-pantalona"]),
    details: ["Ombros estruturados", "Decote profundo em V", "Pences no busto e na cintura", "Cós fino", "Pernas amplas e retas"],
    composition: SARJA,
    sizes: letters([1, 3, 4, 3, 1]),
    createdAt: "2026-11-18",
  }),
  nova({
    slug: "conjunto-utilitario",
    code: "AVV-NOV-CONJ-U",
    name: "Conjunto Utilitário",
    category: "conjuntos",
    price: 67534,
    short: "Cropped sem manga de botões diagonais e calça ampla transpassada com bolsos cargo e cinto de argola.",
    story:
      "Conjunto de duas peças em jeans ou sarja, com visual utilitário e estruturado. O cropped sem manga, de gola alta e botões na diagonal, contrasta com a calça ampla transpassada, de bolsos cargo e cinto com argola.",
    colors: tones("Conjunto Utilitário", ["verde", "azul", "vermelho"], ["conjunto-utilitario"]),
    details: ["Cropped sem manga", "Calça ampla transpassada", "Bolsos cargo com aba", "Cinto fino com argola", "Vendidos também separados"],
    set: ["cropped-transpassado", "calca-transpassada"],
    composition: `${JEANS} Também em sarja.`,
    sizes: letters([1, 3, 4, 3, 1]),
    createdAt: "2026-11-18",
  }),
  nova({
    slug: "cropped-transpassado",
    code: "AVV-NOV-CROP-T",
    name: "Cropped Transpassado",
    category: "tops",
    price: 28633,
    short: "Cropped sem manga, ajustado, com gola alta e sequência de botões no transpasse diagonal.",
    story:
      "Cropped sem manga, ajustado ao corpo, com gola alta e fechamento transpassado na diagonal, marcado por uma sequência de botões. Pences e recortes modelam o busto e a cintura, e a barra é curta e reta.",
    colors: tones("Cropped Transpassado", ["verde", "azul", "vermelho"], ["cropped-transpassado"]),
    details: ["Sem manga", "Gola alta", "Transpasse diagonal com botões", "Pences e recortes", "Barra curta e reta"],
    composition: `${JEANS} Também em sarja.`,
    sizes: letters([1, 3, 4, 3, 1]),
    createdAt: "2026-11-18",
  }),
  nova({
    slug: "calca-transpassada",
    code: "AVV-NOV-CAL-T",
    name: "Calça Transpassada",
    category: "calcas",
    price: 39380,
    short: "Calça ampla de frente transpassada, bolsos cargo com aba e cinto fino com argola.",
    story:
      "Calça de cintura média e pernas amplas, com frente transpassada em diagonal e caimento solto e reto. O cós recebe um cinto fino com argola, que prende o transpasse e deixa a ponta solta na lateral. Os bolsos cargo, com aba, ficam na lateral das pernas e reforçam o estilo utilitário.",
    colors: tones("Calça Transpassada", ["verde", "azul", "vermelho"], ["calca-transpassada"]),
    details: ["Cintura média", "Frente transpassada em diagonal", "Cinto fino com argola", "Bolsos cargo com aba"],
    composition: `${JEANS} Também em sarja.`,
    sizes: numbers([1, 2, 4, 4, 2, 1]),
    createdAt: "2026-11-18",
  }),
  nova({
    slug: "top-peplum",
    code: "AVV-NOV-TOP-P",
    name: "Top Peplum",
    category: "tops",
    price: 23757,
    short: "Top estruturado de um ombro só, com decote diagonal e peplum assimétrico e angular.",
    story:
      "Top estruturado de um ombro só, em sarja de algodão com elastano. O decote assimétrico em diagonal alonga a silhueta, e a modelagem é ajustada ao corpo, com pences e recortes verticais que marcam o busto e a cintura. A parte de baixo forma um peplum assimétrico e angular, que se projeta na lateral e cria um contraste com a cintura marcada.",
    colors: tones("Top Peplum", ["vermelho", "azul", "verde"], ["top-peplum"]),
    details: ["Um ombro só", "Decote diagonal", "Pences e recortes verticais", "Peplum assimétrico"],
    composition: SARJA,
    sizes: letters([2, 3, 4, 3, 1]),
    createdAt: "2026-11-18",
  }),
  nova({
    slug: "corset-trancado",
    code: "AVV-NOV-CORSET",
    name: "Corset Trançado",
    category: "tops",
    price: 20389,
    short: "Corset em jeans sem alças, com bojo marcado e trançado de tiras em losangos no centro.",
    story:
      "Corset em jeans, de modelagem estruturada e sem alças. O bojo é bem marcado e define o busto, e os recortes verticais ajustam a peça ao corpo e acentuam a cintura. O centro da frente tem um trançado em losangos feito com tiras de tecido, que serve de detalhe principal e dá ajuste ao corset. A barra tem acabamento curvo, com pontas levemente projetadas nas laterais.",
    colors: tones("Corset Trançado", ["verde", "vermelho", "azul"], ["corset-trancado"]),
    details: ["Sem alças", "Bojo marcado", "Trançado em losangos com tiras de tecido", "Barra curva com pontas"],
    composition: JEANS,
    sizes: letters([2, 3, 4, 3, 1]),
    createdAt: "2026-11-18",
  }),
  nova({
    slug: "conjunto-corset-jorts",
    code: "AVV-NOV-CONJ-C",
    name: "Conjunto Corset e Jorts",
    category: "conjuntos",
    price: 60632,
    short: "Corset sem alças e jorts balonê em jeans, unidos pelo trançado de tiras.",
    story:
      "Conjunto de duas peças em jeans, que une estrutura e volume. O corset sem alças, com cintura marcada e babado na barra, contrasta com o jorts balonê, de pernas amplas e arredondadas. O trançado em tiras aparece nas duas peças: no centro do corset e nas laterais do jorts.",
    colors: tones("Conjunto Corset e Jorts", ["verde", "vermelho", "azul"], ["corset-trancado", "jorts-balone"]),
    details: ["Corset sem alças", "Jorts balonê", "Trançado de tiras nas duas peças", "Vendidos também separados"],
    set: ["corset-trancado", "jorts-balone"],
    composition: JEANS,
    sizes: letters([2, 3, 4, 3, 1]),
    createdAt: "2026-11-18",
  }),
  nova({
    slug: "jorts-balone",
    code: "AVV-NOV-JORTS",
    name: "Jorts Balonê",
    category: "shorts",
    price: 39642,
    short: "Jorts amplo abaixo do joelho, de pernas balonê e trançado de tiras nas laterais.",
    story:
      "Jorts em jeans, de modelagem ampla e volumosa, com comprimento abaixo do joelho. As pernas têm formato balonê, mais largas no meio e fechadas na barra, o que cria uma silhueta arredondada. As laterais recebem um trançado de tiras de tecido, que acompanha o contorno da peça e funciona como detalhe principal. O cós é simples e ajustado à cintura.",
    colors: tones("Jorts Balonê", ["vermelho", "verde", "azul"], ["jorts-balone"]),
    details: ["Abaixo do joelho", "Pernas balonê", "Trançado de tiras nas laterais", "Cós simples"],
    composition: JEANS,
    sizes: numbers([1, 2, 4, 4, 2, 1]),
    createdAt: "2026-11-18",
  }),
  nova({
    slug: "blusa-triangulos",
    code: "AVV-NOV-TRIANG",
    name: "Blusa Triângulos",
    category: "blusas",
    price: 24783,
    short: "Blusa cropped translúcida, de ombros à mostra, com triângulos aplicados e mangas em sino.",
    story:
      "Blusa cropped transparente, com decote reto e ombros à mostra. A peça é feita em tecido translúcido e recebe aplicações de triângulos de tamanhos variados, distribuídos de forma irregular, que criam um jogo gráfico entre transparência e volume. As mangas longas se abrem em formato de sino e terminam em pontas. A barra frontal também tem acabamento em pontas, que reforça o visual geométrico e desconstruído.",
    colors: tones("Blusa Triângulos", ["verde", "vermelho", "azul"], ["blusa-triangulos"]),
    details: ["Tecido translúcido", "Decote reto, ombros à mostra", "Triângulos aplicados", "Mangas em sino com pontas", "Barra em pontas"],
    composition: "Tule translúcido com aplicações.",
    care: CARE_LIGHT,
    sizes: letters([2, 3, 4, 3, 2]),
    createdAt: "2026-11-18",
  }),
  nova({
    slug: "calca-reta",
    code: "AVV-NOV-CAL-R",
    name: "Calça Reta",
    category: "calcas",
    price: 30289,
    short: "Calça de sarja de cintura alta, reta e ampla, com vinco frontal marcado.",
    story:
      "Calça de sarja de cintura alta e modelagem reta e ampla. O caimento é solto e alongado, com as pernas levemente arredondadas no quadril e vinco frontal marcado, que valoriza a silhueta. O cós tem passantes e fechamento com botão e braguilha, e os bolsos laterais são embutidos, com acabamento discreto.",
    colors: tones("Calça Reta", ["vermelho", "azul", "marrom", "verde"], ["calca-reta"]),
    details: ["Cintura alta", "Vinco frontal", "Cós com passantes", "Botão e braguilha", "Bolsos laterais embutidos"],
    composition: SARJA,
    sizes: numbers([1, 3, 4, 4, 2, 1]),
    createdAt: "2026-11-18",
  }),
  nova({
    slug: "saia-losangos",
    code: "AVV-NOV-SAIA-L",
    name: "Saia Losangos",
    category: "saias",
    price: 34167,
    short: "Saia midi lápis em jeans, com pregas em losangos, tachas nos encontros e barra em pontas.",
    story:
      "Saia midi em jeans, de modelagem lápis ajustada ao corpo e cintura alta. A peça inteira é trabalhada com pregas em losangos, que criam volume e textura em toda a sua extensão, com tachas nos pontos de encontro. A barra é recortada em pontas, seguindo o desenho dos losangos, e dá um acabamento geométrico e marcante.",
    colors: tones("Saia Losangos", ["azul", "vermelho"], ["saia-losangos"]),
    details: ["Midi lápis", "Cintura alta", "Pregas em losangos", "Tachas nos encontros", "Barra em pontas"],
    composition: JEANS,
    sizes: numbers([1, 2, 4, 4, 2, 1]),
    createdAt: "2026-11-18",
  }),
];

export const products: Product[] = [...novasProducts, ...remanesceProducts];

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);
export const getProductByCode = (code: string) => products.find((p) => p.code.toLowerCase() === code.toLowerCase());
export const productsByLook = (n: number) => products.filter((p) => p.look === n);
export const productsByCollection = (c: CollectionKey) => products.filter((p) => p.collection === c);
export const categoryLabel = (key: Category) => categories.find((c) => c.key === key)?.label ?? key;
export const categorySingular = (key: Category) => categories.find((c) => c.key === key)?.singular ?? "";
export const totalStock = (p: Product) => p.sizes.reduce((n, s) => n + s.stock, 0);
export const productHref = (slug: string) => `/produto/${slug}`;
export const getColor = (p: Product, key?: string | null) => p.colors.find((c) => c.key === key) ?? p.colors[0];
