/*
 * Os seis looks da coleção Remanesce (marca Aviva).
 * Nomes conforme a ficha técnica da equipe (nov/2026): o look que era "Bráctea" agora é Gralha
 * e o antigo "Gralha" agora é Pinha; as pastas de fotos mantêm os nomes antigos (`folder`).
 * Fotos em public/images/pecas/<look>/ (geradas por `npm run imagens` a partir de
 * "modelos e roupas/"): frente e atrás com a modelo, e as peças sozinhas sobre branco.
 * A ordem aqui é a numeração da coleção (códigos RMN-0N); a ordem da vitrine fica em
 * collection.ts.
 */

import { asset } from "@/lib/paths";

export type Look = {
  number: number;
  slug: string;
  /** Pasta das fotos em public/images/pecas/. */
  folder: string;
  name: string;
  line: string;
  /** Descrição curta para alt e textos de apoio. */
  description: string;
  /** Foto de frente e de costas do look inteiro. */
  front: string;
  back: string;
  /**
   * "cover": foto quadrada de estúdio, preenche a moldura (só o fundo fica de fora).
   * "contain": recorte sem fundo, flutua sobre o painel.
   */
  fit: "cover" | "contain";
  /** Texto longo do look (a declaração grande que rola ao lado do título). */
  manifesto: string;
  /**
   * Filme do look em tela cheia. Enquanto o vídeo não chega, só o quadro (poster);
   * quando houver, basta preencher `video` com o caminho do .mp4 em public/.
   */
  film: { poster: string; video?: string };
};

/** Foto da pasta de um look (versão de 1600 px; a de 800 px entra pelo srcset). */
export const photo = (look: string, name: string) => asset(`/images/pecas/${look}/${name}-1600.webp`);

/** Quadro do filme (2400 px; a versão de 1600 entra pelo srcset). */
const film = (look: string) => ({ poster: asset(`/images/pecas/${look}/filme-2400.webp`) });

export const looks: Look[] = [
  {
    number: 1,
    slug: "gralha",
    folder: "bractea",
    name: "Gralha",
    line: "Uma asa aberta, levando a semente adiante.",
    description: "Top de uma alça com camadas removíveis em um ombro e saia de barra assimétrica com cascata de camadas no quadril.",
    front: photo("bractea", "frente"),
    back: photo("bractea", "atras"),
    fit: "cover",
    manifesto:
      "A gralha-azul enterra pinhões pensando que são gotas do sangue de Curiaçu, e assim planta florestas sem saber. As camadas sobem por um ombro como uma asa aberta e descem em cascata pela saia, cortadas uma a uma do próprio denim. A barra assimétrica deixa a peça sempre em voo: ela não termina na costura, continua no uso.",
    film: film("bractea"),
  },
  {
    number: 2,
    slug: "semente",
    folder: "semente",
    name: "Semente",
    line: "Cada losango guarda o que vai nascer.",
    description: "Vestido midi de denim em recortes de losango, com travetes vermelhos em cada encontro e barra em pontas.",
    front: photo("semente", "frente"),
    back: photo("semente", "atras"),
    fit: "cover",
    manifesto:
      "Cada losango é uma semente guardada. O vestido é montado em recortes que se encontram em travetes vermelhos, pequenos pontos de vida presos no denim. Nada nele é liso por acaso: as pontas da barra lembram a pinha madura, pronta para soltar o que carrega e começar de novo em outro lugar.",
    film: film("semente"),
  },
  {
    number: 3,
    slug: "curiacu",
    folder: "curiacu",
    name: "Curiaçu",
    line: "De pé, como a árvore que ele virou.",
    description: "Top frente única de gola camisa com zíper e pantalona de cintura alta com escamas descendo pelas laterais.",
    front: photo("curiacu", "frente"),
    back: photo("curiacu", "atras"),
    fit: "cover",
    manifesto:
      "Curiaçu era o mais alto da tribo e, ferido, virou a primeira araucária. O look fica de pé como ele: um top frente única de gola camisa e uma pantalona de cintura alta com escamas descendo pelas laterais, como galhos que parecem flechas cravadas no tronco. Força e sacrifício na mesma linha vertical.",
    film: film("curiacu"),
  },
  {
    number: 4,
    slug: "guacira",
    folder: "guacira",
    name: "Guacira",
    line: "O vermelho escondido sob as escamas.",
    description: "Top de ombro único coberto de escamas e saia longa de escamas com fenda e franjas vermelhas por baixo.",
    front: photo("guacira", "frente"),
    back: photo("guacira", "atras"),
    fit: "cover",
    manifesto:
      "Guacira procurou Curiaçu na mata e nunca o encontrou; Tupã a transformou em gralha-azul. Por fora, escamas de denim; por baixo, o vermelho que só aparece quando a saia se abre na fenda. É a memória que não se mostra inteira, mas sustenta tudo o que está à vista.",
    film: film("guacira"),
  },
  {
    number: 5,
    slug: "raiz",
    folder: "raiz",
    name: "Raiz",
    line: "O que corre por dentro, de geração em geração.",
    description: "Jaqueta bomber cropped com losangos vermelhos nas costuras, top faixa e calça wide leg com recortes em losango vermelho.",
    front: photo("raiz", "frente"),
    back: photo("raiz", "atras"),
    fit: "cover",
    manifesto:
      "O vermelho corre pelas costuras como seiva. Os losangos ficam embutidos na jaqueta e na calça e só aparecem quando o corpo se move: o que passa de geração em geração não se mostra inteiro de uma vez. Raiz é o look da herança, do que vem de baixo e segura a árvore de pé por dois séculos.",
    film: film("raiz"),
  },
  {
    number: 6,
    slug: "pinha",
    folder: "gralha",
    name: "Pinha",
    line: "A pinha inteira, escama por escama.",
    description: "Jaqueta cropped de ombros vazados com mangas de camadas, capa saia removível de camadas com pontas vermelhas e short five pockets.",
    front: photo("gralha", "frente"),
    back: photo("gralha", "atras"),
    fit: "cover",
    manifesto:
      "A pinha guarda cada pinhão entre escamas, até o dia em que se abre e solta tudo de uma vez. A jaqueta tem os ombros vazados e mangas de camadas; a capa saia se veste por cima do short e se tira em segundos, com as pontas vermelhas aparecendo entre as escamas. Um look que se monta e desmonta, como a pinha que se abre.",
    film: film("gralha"),
  },
];

export const getLook = (n: number) => looks.find((l) => l.number === n);
