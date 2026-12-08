import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { EngagementAbertura } from "@/components/EngagementAbertura";
import { EngagementVideo } from "@/components/EngagementVideo";
import { EngagementRecursos } from "@/components/EngagementRecursos";
import { EngagementTour } from "@/components/EngagementTour";
import { Footer } from "@/components/Footer";
import { paginaEngagement } from "@/content/site";
import { urlSite } from "@/content/seo";

export const metadata: Metadata = {
  title: "Iungo Engagement: plataforma de engajamento de clientes",
  description: paginaEngagement.definicao,
  alternates: { canonical: "/engagement" },
  openGraph: {
    url: "/engagement",
    title: "Iungo Engagement: plataforma de engajamento de clientes",
    description: paginaEngagement.definicao,
    type: "website",
  },
};

/** Dados estruturados (schema.org) para buscadores e assistentes de IA entenderem o produto. */
const dadosEstruturados = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Iungo Engagement",
  applicationCategory: "BusinessApplication",
  applicationSubCategory: "Plataforma de engajamento de clientes (réguas de relacionamento por e-mail, SMS e WhatsApp)",
  operatingSystem: "Web",
  description: paginaEngagement.definicao,
  brand: { "@type": "Brand", name: "Iungo" },
  url: `${urlSite}/engagement`,
  isPartOf: { "@type": "SoftwareApplication", name: "Iungo Omni Suite", "@id": `${urlSite}/#omni-suite` },
  publisher: { "@type": "Organization", name: "Iungo", "@id": `${urlSite}/#organizacao` },
  // as qualidades por etapa, as mesmas da seção 3 da página
  featureList: paginaEngagement.recursos.categorias.flatMap((c) => c.itens.map((i) => `${c.nome}: ${i.t}`)),
};

/** Página do Engagement: 1 textos, 2 vídeo de apresentação, 3 o que faz em cada etapa, 4 tour pelo dashboard. */
export default function EngagementPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(dadosEstruturados) }} />
      <Header />
      <main>
        <EngagementAbertura />
        <EngagementVideo />
        <EngagementRecursos />
        <EngagementTour />
      </main>
      <Footer />
    </>
  );
}
