import type { Metadata } from "next";

import { About, AboutApproach } from "@/components/sections/about";
import { Differentiators } from "@/components/sections/differentiators";
import { FinalCta } from "@/components/sections/final-cta";
import { Integrations } from "@/components/sections/integrations";
import { PageIntro } from "@/components/shared/page-intro";
import { about, links, profile } from "@/content/data";
import { SITE_URL } from "@/lib/constants";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = {
  ...pageMetadata({
    title: "Sobre a SSNEX",
    description:
      "Do atendimento ao cliente para a tecnologia: conheça a história do fundador da SSNEX e como ele trabalha, falando direto com você do diagnóstico à entrega.",
    path: "/sobre",
  }),
};

/** O fundador, com dados reais de trajetória. */
const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": `${SITE_URL}/#person`,
  name: profile.name,
  jobTitle: profile.role,
  url: `${SITE_URL}/sobre`,
  worksFor: { "@type": "Organization", name: profile.worksFor },
  alumniOf: { "@type": "CollegeOrUniversity", name: profile.alumniOf },
  sameAs: [links.linkedin, links.instagram],
};

export default function AboutPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c") }}
      />
      <PageIntro title={about.headline} intro={about.intro} />
      <AboutApproach />
      <About />
      <Differentiators />
      <Integrations />
      <FinalCta source="sobre" />
    </>
  );
}
