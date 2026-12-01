"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { desktopBanners, mobileBanners, type Banner } from "@/data/banners";
import { editHref, getEdit } from "@/data/collection";
import { useUI } from "@/lib/store/ui";

/** Sorteia um banner da lista (sem repetir o último da sessão). */
function pick(list: Banner[], key: string): Banner {
  let last = -1;
  try {
    last = Number(sessionStorage.getItem(key) ?? -1);
  } catch {}
  const options = list.filter((b) => b.n !== last);
  const chosen = options[Math.floor(Math.random() * options.length)];
  try {
    sessionStorage.setItem(key, String(chosen.n));
  } catch {}
  return chosen;
}

/** Tela em pé (celular ou tablet na vertical) usa a série de celular. */
const PORTRAIT = "(max-width: 767px), (orientation: portrait)";

/*
 * Abertura da home (componente "Aviva/Banner · Home" do Figma + header da Givenchy):
 * foto da campanha em tela cheia, sorteada a cada visita, com a chamada pequena logo abaixo
 * do monograma. O logotipo AVIVA já vem aplicado na arte de cada banner pela equipe.
 * Computador e celular sorteiam cada um na sua série (são fotos diferentes).
 */
export function Hero() {
  const [pair, setPair] = useState<{ desktop: Banner; mobile: Banner } | null>(null);
  const [portrait, setPortrait] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const setHeroTone = useUI((s) => s.setHeroTone);

  useEffect(() => {
    const mq = window.matchMedia(PORTRAIT);
    const sync = () => setPortrait(mq.matches);
    sync();
    // eslint-disable-next-line react-hooks/set-state-in-effect -- o sorteio só pode acontecer no navegador
    setPair({ desktop: pick(desktopBanners, "aviva:banner"), mobile: pick(mobileBanners, "aviva:banner-celular") });
    setHeroTone("dark");
    mq.addEventListener("change", sync);
    return () => {
      mq.removeEventListener("change", sync);
      setHeroTone(null);
    };
  }, [setHeroTone]);

  const banner = pair ? (portrait ? pair.mobile : pair.desktop) : null;
  const edit = banner?.look ? getEdit(banner.look) : null;

  return (
    <section aria-label="Coleção Remanesce" className="relative h-[100svh] min-h-[560px] overflow-hidden bg-[#1f2a22] text-inverse">
      {pair && banner && (
        <picture>
          <source media={PORTRAIT} srcSet={pair.mobile.src} />
          <source media="(max-width: 1440px)" srcSet={pair.desktop.small} />
          <img
            src={pair.desktop.src}
            alt={banner.alt}
            onLoad={() => setLoaded(true)}
            ref={(el) => {
              if (el?.complete) setLoaded(true);
            }}
            // O logotipo da arte fica embaixo (à esquerda no computador): a foto se ancora para ele não sair da tela.
            className={`absolute inset-0 h-full w-full object-cover ${portrait ? "object-[50%_85%]" : "object-[0%_60%]"} transition-opacity duration-1000 ease-in-out ${loaded ? "opacity-100" : "opacity-0"}`}
          />
        </picture>
      )}

      {/* Chamada logo abaixo do monograma, como na Givenchy. */}
      <div className="absolute inset-x-0 top-[calc(var(--header-h)+12px)] flex flex-col items-center gap-2 text-center lg:top-[calc(var(--header-h)+8px)]">
        <p className="t-small">Remanesce · Coleção 01</p>
        <Link
          href={edit ? editHref(edit.slug) : "/pecas?colecao=remanesce"}
          className="nav-text underline-offset-4 transition-opacity duration-300 ease-in-out hover:underline hover:opacity-70"
        >
          Descobrir
        </Link>
      </div>

      {/* O logotipo está na própria arte do banner: aqui fica só o título para leitores de tela. */}
      <h1 className="sr-only">Aviva · coleção Remanesce</h1>
    </section>
  );
}
