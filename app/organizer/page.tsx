import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { OrganizerAbertura } from "@/components/OrganizerAbertura";
import { OrganizerVideo } from "@/components/OrganizerVideo";
import { OrganizerRecursos } from "@/components/OrganizerRecursos";
import { OrganizerTour } from "@/components/OrganizerTour";
import { Footer } from "@/components/Footer";
import { paginaOrganizer, site } from "@/content/site";
import { urlSite } from "@/content/seo";

export const metadata: Metadata = {
  title: "Iungo Organizer: PIM com IA para catálogo de produtos",
  description: paginaOrganizer.definicao,
  alternates: { canonical: "/organizer" },
  openGraph: {
    url: "/organizer",
    title: "Iungo Organizer: PIM com IA para catálogo de produtos",
    description: paginaOrganizer.definicao,
    type: "website",
  },
};

/** Dados estruturados (schema.org) para buscadores e assistentes de IA entenderem o produto. */
const dadosEstruturados = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Iungo Organizer",
  applicationCategory: "BusinessApplication",
  applicationSubCategory: "PIM (Product Information Management) com inteligência artificial",
  operatingSystem: "Web",
  description: paginaOrganizer.definicao,
  brand: { "@type": "Brand", name: "Iungo" },
  url: `${urlSite}/organizer`,
  isPartOf: { "@type": "SoftwareApplication", name: "Iungo Omni Suite", "@id": `${urlSite}/#omni-suite` },
  publisher: { "@type": "Organization", name: "Iungo", "@id": `${urlSite}/#organizacao` },
  // as qualidades por etapa, as mesmas da seção 3 da página
  featureList: site.visao.modalOrganizer.categorias.flatMap((c) => c.itens.map((i) => `${c.nome}: ${i.t}`)),
};

/** Página do Organizer: 1 textos, 2 vídeo de apresentação, 3 o que faz em cada etapa, 4 tour pelo dashboard. */
export default function OrganizerPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(dadosEstruturados) }} />
      <Header />
      <main>
        <OrganizerAbertura />
        <OrganizerVideo />
        <OrganizerRecursos />
        <OrganizerTour />
      </main>
      <Footer />
    </>
  );
}
