import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";

import { ThemeProvider } from "@/components/layout/theme-provider";
import { Toaster } from "@/components/ui/sonner";
import { brand, profile, seo, ui } from "@/content/data";
import { SITE_URL, THEME_COLOR_DARK, THEME_COLOR_LIGHT } from "@/lib/constants";

import "./globals.css";

/* Fontes da marca, servidas pelo próprio site (o Next baixa e hospeda no build):
   Geist no display e no texto, Geist Mono nos rótulos técnicos. */
const geist = Geist({ subsets: ["latin"], variable: "--font-geist", display: "swap" });
const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: seo.title, template: `%s | ${brand.name}` },
  description: seo.description,
  applicationName: brand.name,
  authors: [{ name: profile.name, url: SITE_URL }],
  creator: profile.name,
  /* Título, descrição, canonical e previews de cada página vêm de `pageMetadata`. */
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: `${brand.name} ${brand.descriptor}`,
  },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: THEME_COLOR_LIGHT },
    { media: "(prefers-color-scheme: dark)", color: THEME_COLOR_DARK },
  ],
  colorScheme: "dark light",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-BR"
      data-scroll-behavior="smooth"
      className={`${geist.variable} ${geistMono.variable}`}
      suppressHydrationWarning
    >
      <body>
        <a
          href="#conteudo"
          className="absolute -top-25 left-4 z-100 rounded-md bg-primary px-4 py-2.5 font-medium text-primary-foreground focus:top-4"
        >
          {ui.skip}
        </a>
        <ThemeProvider>
          {children}
          <Toaster position="bottom-center" />
        </ThemeProvider>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
