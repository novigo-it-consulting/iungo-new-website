import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { ProdutoAbertura } from "@/components/ProdutoAbertura";
import { ProdutoRecursos } from "@/components/ProdutoRecursos";
import { Footer } from "@/components/Footer";
import { paginaAdvisor } from "@/content/site";
import { urlSite } from "@/content/seo";

export const metadata: Metadata = {
  title: "Iungo Advisor: atendimento e venda guiada por IA",
  description: paginaAdvisor.definicao,
  alternates: { canonical: "/advisor" },
  openGraph: {
    url: "/advisor",
    title: "Iungo Advisor: atendimento e venda guiada por IA",
    description: paginaAdvisor.definicao,
    type: "website",
  },
};

/** Dados estruturados (schema.org) para buscadores e assistentes de IA entenderem o produto. */
const dadosEstruturados = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Iungo Advisor",
  applicationCategory: "BusinessApplication",
  applicationSubCategory: "Atendimento e venda guiada por IA (site, WhatsApp, redes sociais e telefone)",
  operatingSystem: "Web",
  description: paginaAdvisor.definicao,
  brand: { "@type": "Brand", name: "Iungo" },
  url: `${urlSite}/advisor`,
  isPartOf: { "@type": "SoftwareApplication", name: "Iungo Omni Suite", "@id": `${urlSite}/#omni-suite` },
  publisher: { "@type": "Organization", name: "Iungo", "@id": `${urlSite}/#organizacao` },
  // as qualidades por etapa, as mesmas da seção 2 da página
  featureList: paginaAdvisor.recursos.categorias.flatMap((c) => c.itens.map((i) => `${c.nome}: ${i.t}`)),
};

/** Página do Advisor: 1 textos, 2 o que faz em cada etapa (as mesmas categorias do modal da home). */
export default function AdvisorPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(dadosEstruturados) }} />
      <Header />
      <main>
        <ProdutoAbertura id="advisor" pagina={paginaAdvisor} />
        <ProdutoRecursos id="advisor" cor={paginaAdvisor.tema.cor} recursos={paginaAdvisor.recursos} />
      </main>
      <Footer />
    </>
  );
}
