import { fileURLToPath } from "node:url";

import type { NextConfig } from "next";

/** Raiz do projeto: impede o Next de adotar um package-lock.json de uma pasta acima. */
const projectRoot = fileURLToPath(new URL(".", import.meta.url));

const isDev = process.env.NODE_ENV !== "production";

/**
 * CSP em modo Report-Only: o navegador só relata violações no console, sem
 * bloquear nada. Depois de validar em produção, trocar a chave para
 * `Content-Security-Policy`. `unsafe-inline` em script é exigido pelo Next sem
 * nonce; `unsafe-eval` só no dev (React Refresh).
 */
const contentSecurityPolicy = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self' data:",
  `connect-src 'self'${isDev ? " ws:" : ""}`,
  "worker-src 'self' blob:",
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "object-src 'none'",
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy-Report-Only", value: contentSecurityPolicy },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "DENY" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), payment=(), usb=(), browsing-topics=()",
  },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
];

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  poweredByHeader: false,
  reactStrictMode: true,
  outputFileTracingRoot: projectRoot,
  experimental: {
    agentUpgrade: "security",
    // A única Server Action é o formulário de contato, que envia poucos KB.
    serverActions: { bodySizeLimit: "64kb" },
  },
  turbopack: {
    root: projectRoot,
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
  async redirects() {
    // Endereços antigos dos cases, que podem já ter sido compartilhados.
    return [
      { source: "/cases/:slug", destination: "/projetos/:slug", permanent: true },
      {
        source: "/projetos/integracao-omie",
        destination: "/projetos/erp-no-atendimento",
        permanent: true,
      },
      {
        source: "/projetos/integracao-cielo",
        destination: "/projetos/pagamentos-integrados",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
