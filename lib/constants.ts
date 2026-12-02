/**
 * URL pública do site, sem barra final. Usada em metadata, sitemap, robots e
 * JSON-LD. Ordem: variável do projeto, domínio de produção informado pela
 * Vercel e, só fora da Vercel, localhost.
 */
const vercelProductionUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : undefined;

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  vercelProductionUrl ||
  "http://localhost:3000"
).replace(/\/$/, "");

if (process.env.VERCEL_ENV === "production" && !process.env.NEXT_PUBLIC_SITE_URL) {
  console.warn(
    `[seo] NEXT_PUBLIC_SITE_URL não definida em produção; usando ${SITE_URL}. Defina-a na Vercel.`,
  );
}

/** Cor de fundo do tema escuro (padrão). Usada em `theme-color` e no manifest. */
export const THEME_COLOR_DARK = "#05070A";
export const THEME_COLOR_LIGHT = "#F5F5F7";

/** Data da última atualização relevante do conteúdo, para o sitemap. */
export const CONTENT_UPDATED_AT = "2026-10-09";

/** Limites do formulário de contato (compartilhados pelo schema e pelos campos). */
export const CONTACT_LIMITS = {
  nameMin: 2,
  nameMax: 80,
  companyMax: 120,
  contactMax: 30,
  emailMax: 120,
  messageMin: 10,
  messageMax: 2000,
} as const;

/** Envios mais rápidos que isto (desde a abertura do formulário) são tratados como robô. */
export const CONTACT_MIN_FILL_MS = 3000;
