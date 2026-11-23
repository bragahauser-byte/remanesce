import Link from "next/link";
import type { ComponentProps } from "react";
import { productHref } from "@/data/products";

type Props = Omit<ComponentProps<typeof Link>, "href"> & { slug: string };

/** Link para a página da peça. */
export function ProductLink({ slug, ...rest }: Props) {
  return <Link href={productHref(slug)} {...rest} />;
}
