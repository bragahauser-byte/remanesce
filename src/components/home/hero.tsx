"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AvivaWordmark } from "@/components/brand/aviva";
import { banners, type Banner } from "@/data/banners";
import { editHref, getEdit } from "@/data/collection";
import { useUI } from "@/lib/store/ui";

/** Sorteia um banner por visita (sem repetir o último da sessão). */
function pick(): Banner {
  let last = -1;
  try {
    last = Number(sessionStorage.getItem("aviva:banner") ?? -1);
  } catch {}
  const options = banners.filter((b) => b.n !== last);
  const chosen = options[Math.floor(Math.random() * options.length)];
  try {
    sessionStorage.setItem("aviva:banner", String(chosen.n));
  } catch {}
  return chosen;
}

/*
 * Abertura da home (componente "Aviva/Banner · Home" do Figma + header da Givenchy):
 * foto da campanha em tela cheia, sorteada a cada visita, com a chamada pequena logo abaixo
 * do monograma e o logotipo AVIVA no pé. Celular usa o recorte vertical da mesma foto.
 */
export function Hero() {
  const [banner, setBanner] = useState<Banner | null>(null);
  const [loaded, setLoaded] = useState(false);
  const setHeroTone = useUI((s) => s.setHeroTone);

  useEffect(() => {
    const b = pick();
    // eslint-disable-next-line react-hooks/set-state-in-effect -- o sorteio só pode acontecer no navegador
    setBanner(b);
    setHeroTone(b.tone);
    return () => setHeroTone(null);
  }, [setHeroTone]);

  const edit = banner ? getEdit(banner.look) : null;
  const dark = banner?.tone === "dark";

  return (
    <section aria-label="Coleção Remanesce" className={`relative h-[100svh] min-h-[560px] overflow-hidden ${dark ? "bg-azul text-inverse" : "bg-[#ebe8e7] text-primary"}`}>
      {banner && (
        <picture>
          <source media="(max-width: 767px)" srcSet={banner.mobile} />
          <source media="(max-width: 1440px)" srcSet={banner.desktopSmall} />
          <img
            src={banner.desktop}
            alt={banner.alt}
            onLoad={() => setLoaded(true)}
            ref={(el) => {
              if (el?.complete) setLoaded(true);
            }}
            className={`absolute inset-0 h-full w-full object-cover object-[50%_30%] transition-opacity duration-1000 ease-in-out ${loaded ? "opacity-100" : "opacity-0"}`}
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

      <h1 className="absolute inset-x-0 bottom-[max(28px,5vh)] flex justify-center text-[#fff] mix-blend-difference">
        <span className="sr-only">Aviva · coleção Remanesce</span>
        <AvivaWordmark aria-hidden className="h-6 w-auto md:h-8 lg:h-9" />
      </h1>
    </section>
  );
}
