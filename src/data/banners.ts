/*
 * Banners da home (componente "Aviva/Banner · Home" do Figma): sete fotos da campanha
 * Remanesce, cada uma com versão de desktop e de celular. O site sorteia uma a cada visita.
 * `tone` diz se o fundo da foto é claro (header preto) ou escuro (header branco).
 */

import { asset } from "@/lib/paths";

export type Banner = {
  n: number;
  tone: "light" | "dark";
  desktop: string;
  desktopSmall: string;
  mobile: string;
  alt: string;
  /** Ponto focal no celular, quando a foto de desktop é usada em telas médias. */
  focus: string;
  /** Look ligado ao banner (o "Descobrir" leva até ele). */
  look: string;
};

const make = (n: number, tone: Banner["tone"], look: string, alt: string, focus = "50% 40%"): Banner => ({
  n,
  tone,
  desktop: asset(`/images/banner/banner-${n}-2400.webp`),
  desktopSmall: asset(`/images/banner/banner-${n}-1440.webp`),
  mobile: asset(`/images/banner/banner-${n}-mobile.webp`),
  alt,
  focus,
  look,
});

export const banners: Banner[] = [
  make(1, "light", "raiz", "Modelo com camisa e calça de denim com losangos vermelhos, perna erguida, sobre fundo claro."),
  make(2, "dark", "guacira", "Modelo deitada em um divã de couro preto, de top de um ombro e saia longa de camadas de denim, sobre fundo vermelho."),
  make(3, "dark", "raiz", "Modelo de jaqueta de denim com o vento no cabelo, sobre fundo azul-marinho."),
  make(4, "light", "curiacu", "Modelo de top frente única com camadas de denim e gola, sobre fundo claro."),
  make(5, "dark", "pinha", "Modelo de jaqueta de ombros vazados e saia de camadas, apoiada em um bloco, em um cenário vermelho."),
  make(6, "dark", "guacira", "Modelo de top de um ombro com camadas de denim, sobre fundo azul-marinho."),
  make(7, "light", "gralha", "Modelo sentada no chão, de top de camadas em um ombro e saia de denim, sobre fundo claro."),
];
