import type { SVGProps } from "react";

/*
 * Ícones finos da Aviva (celular e ações): traço de 1 px em uma grade de 24, pontas retas,
 * desenhados para parecer gravados à mão, como as etiquetas de alta-costura.
 * Todos usam currentColor e escalam pela altura (h-5, h-6...).
 */

type Props = Omit<SVGProps<SVGSVGElement>, "stroke"> & { weight?: number };

function Base({ children, weight = 1, ...rest }: Props) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={weight}
      strokeLinecap="square"
      strokeLinejoin="miter"
      aria-hidden
      {...rest}
    >
      {children}
    </svg>
  );
}

/** Menu: dois fios de comprimentos diferentes, como no header da referência. */
export const IconMenu = (p: Props) => (
  <Base {...p}>
    <path d="M3.5 9.5h17M3.5 14.5h11" />
  </Base>
);

/** Fechar: um X longo e fino. */
export const IconClose = (p: Props) => (
  <Base {...p}>
    <path d="M5 5l14 14M19 5L5 19" />
  </Base>
);

/** Busca: lente aberta e cabo curto em diagonal. */
export const IconSearch = (p: Props) => (
  <Base {...p}>
    <circle cx="10.5" cy="10.5" r="6" />
    <path d="M15 15l5 5" />
  </Base>
);

/** Sacola: corpo trapezoidal e alça em arco, sem preenchimento. */
export const IconBag = (p: Props) => (
  <Base {...p}>
    <path d="M5.5 8.5h13l-1 12h-11z" />
    <path d="M9 8.5V7a3 3 0 0 1 6 0v1.5" />
  </Base>
);

/** Conta: cabeça e ombros em dois traços. */
export const IconAccount = (p: Props) => (
  <Base {...p}>
    <circle cx="12" cy="8" r="3.5" />
    <path d="M4.5 20.5c1-4 4-6 7.5-6s6.5 2 7.5 6" />
  </Base>
);

/** Favorito: coração de linha. */
export const IconHeart = ({ filled, ...p }: Props & { filled?: boolean }) => (
  <Base {...p}>
    <path
      d="M12 19.5s-7.5-4.6-7.5-10A4 4 0 0 1 12 7.2a4 4 0 0 1 7.5 2.3c0 5.4-7.5 10-7.5 10z"
      fill={filled ? "currentColor" : "none"}
    />
  </Base>
);

export const IconArrowRight = (p: Props) => (
  <Base {...p}>
    <path d="M4 12h16M15 7l5 5-5 5" />
  </Base>
);

export const IconArrowLeft = (p: Props) => (
  <Base {...p}>
    <path d="M20 12H4M9 7l-5 5 5 5" />
  </Base>
);

export const IconPlus = (p: Props) => (
  <Base {...p}>
    <path d="M12 5v14M5 12h14" />
  </Base>
);

export const IconMinus = (p: Props) => (
  <Base {...p}>
    <path d="M5 12h14" />
  </Base>
);

export const IconChevronDown = (p: Props) => (
  <Base {...p}>
    <path d="M6 9.5l6 6 6-6" />
  </Base>
);
