import type { Metadata } from "next";

import { brand } from "@/content/data";

import { SITE_URL } from "./constants";

/**
 * `true` quando `NEXT_PUBLIC_SITE_URL` aponta para um domínio próprio.
 * Enquanto o site estiver em *.vercel.app (ou local), não declaramos URL
 * canônica: assim a troca para o domínio definitivo não deixa canonicals
 * antigos indexados.
 */
export const HAS_CUSTOM_DOMAIN = !/(\.vercel\.app|localhost|127\.0\.0\.1)$/.test(
  new URL(SITE_URL).hostname,
);

/** `alternates` com a URL canônica, só quando o domínio próprio estiver confirmado. */
export function canonical(path: string): Metadata["alternates"] {
  return HAS_CUSTOM_DOMAIN ? { canonical: path } : undefined;
}

/** Campos fixos do Open Graph (o Next substitui o objeto inteiro em cada página). */
const openGraphBase = {
  type: "website",
  locale: "pt_BR",
  siteName: `${brand.name} ${brand.descriptor}`,
} as const;

/**
 * Metadados de uma página: título, descrição, canonical e os previews de
 * compartilhamento (Open Graph e X) com o título e a URL da própria página,
 * e não os da página inicial.
 */
export function pageMetadata({
  title,
  description,
  path,
  absoluteTitle = false,
}: {
  title: string;
  description: string;
  path: string;
  /** `true` usa o título sem o sufixo "| SSNEX" (página inicial). */
  absoluteTitle?: boolean;
}): Metadata {
  const shareTitle = absoluteTitle ? title : `${title} | ${brand.name}`;
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: canonical(path),
    openGraph: { ...openGraphBase, url: path, title: shareTitle, description },
    twitter: { card: "summary_large_image", title: shareTitle, description },
  };
}
