import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { CollectAbertura } from "@/components/CollectAbertura";
import { CollectVideo } from "@/components/CollectVideo";
import { CollectRecursos } from "@/components/CollectRecursos";
import { CollectTour } from "@/components/CollectTour";
import { Footer } from "@/components/Footer";
import { paginaCollect } from "@/content/site";
import { urlSite } from "@/content/seo";

export const metadata: Metadata = {
  title: "Iungo Collect: plataforma de dados de clientes (CDP)",
  description: paginaCollect.definicao,
  alternates: { canonical: "/collect" },
  openGraph: {
    url: "/collect",
    title: "Iungo Collect: plataforma de dados de clientes (CDP)",
    description: paginaCollect.definicao,
    type: "website",
  },
};

/** Dados estruturados (schema.org) para buscadores e assistentes de IA entenderem o produto. */
const dadosEstruturados = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Iungo Collect",
  applicationCategory: "BusinessApplication",
  applicationSubCategory: "Plataforma de dados de clientes (CDP, Customer Data Platform)",
  operatingSystem: "Web",
  description: paginaCollect.definicao,
  brand: { "@type": "Brand", name: "Iungo" },
  url: `${urlSite}/collect`,
  isPartOf: { "@type": "SoftwareApplication", name: "Iungo Omni Suite", "@id": `${urlSite}/#omni-suite` },
  publisher: { "@type": "Organization", name: "Iungo", "@id": `${urlSite}/#organizacao` },
  // as qualidades por etapa, as mesmas da seção 3 da página
  featureList: paginaCollect.recursos.categorias.flatMap((c) => c.itens.map((i) => `${c.nome}: ${i.t}`)),
};

/** Página do Collect: 1 textos, 2 vídeo de apresentação, 3 o que faz em cada etapa, 4 tour pelo dashboard. */
export default function CollectPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(dadosEstruturados) }} />
      <Header />
      <main>
        <CollectAbertura />
        <CollectVideo />
        <CollectRecursos />
        <CollectTour />
      </main>
      <Footer />
    </>
  );
}
