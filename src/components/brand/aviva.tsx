import type { SVGProps } from "react";
import { full, mark, wordmark, type LogoData } from "./aviva-paths";

type Props = SVGProps<SVGSVGElement> & {
  title?: string;
  /** "brand": V em vermelho (padrão); "mono": tudo na cor do texto. */
  tone?: "brand" | "mono";
};

function Logo({ data, title, tone = "brand", ...rest }: Props & { data: LogoData }) {
  return (
    <svg viewBox={data.viewBox} fill="none" role={title ? "img" : undefined} aria-hidden={title ? undefined : true} {...rest}>
      {title && <title>{title}</title>}
      {data.paths.map((p, i) => (
        <path key={i} d={p.d} fill={p.red && tone === "brand" ? "var(--logo-red)" : "currentColor"} />
      ))}
    </svg>
  );
}

/** Monograma AV (o A em traço preto e o V em vermelho), o símbolo do header. */
export const AvivaMark = (props: Props) => <Logo data={mark} {...props} />;

/** Logotipo tipográfico AVIVA. */
export const AvivaWordmark = (props: Props) => <Logo data={wordmark} tone="mono" {...props} />;

/** Assinatura completa: monograma sobre o logotipo. */
export const AvivaLogo = (props: Props) => <Logo data={full} {...props} />;
