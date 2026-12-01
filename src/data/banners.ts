/*
 * Banners da home (dez/2026): fotos reais da campanha Remanesce, montadas pela equipe com o
 * logotipo AVIVA já aplicado. Computador (1920 × 1080) e celular (1080 × 1920) são séries
 * diferentes, cada uma sorteada na sua tela (npm run imagens:dezembro).
 * Todas têm fundo de mata escura: o header fica branco por cima.
 */

import { asset } from "@/lib/paths";

export type Banner = {
  n: number;
  src: string;
  /** Versão menor (só computador), para telas de até 1440 px. */
  small?: string;
  alt: string;
  /** Look ligado ao banner (o "Descobrir" leva até ele); null = coleção inteira. */
  look: string | null;
};

const desktop = (n: number, look: string | null, alt: string): Banner => ({
  n,
  src: asset(`/images/banner/desktop-${n}-1920.webp`),
  small: asset(`/images/banner/desktop-${n}-1440.webp`),
  alt,
  look,
});

const mobile = (n: number, look: string | null, alt: string): Banner => ({
  n,
  src: asset(`/images/banner/mobile-${n}.webp`),
  alt,
  look,
});

export const desktopBanners: Banner[] = [
  desktop(1, "gralha", "Modelo de top de camadas de denim em um ombro e saia longa, olhando para o alto entre folhas de palmeira."),
  desktop(2, "curiacu", "Modelo deitada sobre um tronco caído na mata, com o colete e a calça de camadas do look Curiaçu."),
  desktop(3, "semente", "Modelo com o Vestido Semente encostada em uma folha de palmeira, de rosto corado."),
  desktop(4, "pinha", "Detalhe da Jaqueta Cropped Pinha: gola alta, zíper e franzidos com pontos vermelhos, ombro vazado."),
];

export const mobileBanners: Banner[] = [
  mobile(1, null, "Três modelos lado a lado no gramado, com os looks Curiaçu, Guacira e Raiz, segurando pinhas."),
  mobile(2, "curiacu", "Modelo com o colete de gola do look Curiaçu, segurando uma pinha sobre um tronco."),
  mobile(3, "gralha", "Duas modelos diante de uma árvore: o top de camadas do look Gralha e o Vestido Semente."),
  mobile(4, "gralha", "Modelo agachada na mata com o top e a saia de camadas do look Gralha."),
  mobile(5, "curiacu", "Modelo apoiada em um tronco com uma pinha na mão, de colete e calça do look Curiaçu."),
  mobile(6, "raiz", "Detalhe do bolso de trás da Calça Raiz, com pesponto vermelho e uma pinha no bolso."),
  mobile(7, "gralha", "Modelo de top de camadas em um ombro e saia longa, olhando para o alto na mata."),
];
