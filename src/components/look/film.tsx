/* eslint-disable @next/next/no-img-element */

const small = (src: string) => src.replace(/-(2400|1600)\.webp$/, "-800.webp");

/**
 * Filme do look em tela cheia (tela PRODUTO SCROLL 4). Enquanto os vídeos não chegam,
 * duas fotos do conjunto (verticais, da campanha) ficam lado a lado como uma página dupla,
 * cada uma na proporção do próprio quadro, e se aproximam devagar com a rolagem; no celular
 * fica só a primeira. Com `video`, o .mp4 toca mudo, em loop, com o quadro como poster.
 */
export function Film({ poster, pair, video, alt }: { poster: string; pair?: string; video?: string; alt: string }) {
  if (video) {
    return (
      <section aria-label="Filme do look" className="px-[var(--pad)] pt-16 lg:pt-0">
        <div className="relative aspect-[4/5] w-full overflow-hidden bg-panel md:aspect-video">
          <video src={video} poster={poster} autoPlay muted loop playsInline aria-label={alt} className="absolute inset-0 h-full w-full object-cover" />
        </div>
      </section>
    );
  }

  const frames = pair ? [poster, pair] : [poster];
  return (
    <section aria-label="Filme do look" className="px-[var(--pad)] pt-16 lg:pt-0">
      <div className={`grid gap-[var(--gap)] ${frames.length === 2 ? "md:grid-cols-2" : ""}`}>
        {frames.map((src, i) => (
          <div key={src} className={`relative aspect-[2/3] w-full overflow-hidden bg-panel ${i > 0 ? "hidden md:block" : ""}`}>
            <img
              data-zoom
              src={src}
              srcSet={`${small(src)} 800w, ${src} 1600w`}
              sizes={frames.length === 2 ? "(min-width: 768px) 50vw, 100vw" : "100vw"}
              alt={i === 0 ? alt : ""}
              loading="lazy"
              decoding="async"
              className="absolute inset-0 h-full w-full object-cover will-change-transform"
            />
          </div>
        ))}
      </div>
    </section>
  );
}
