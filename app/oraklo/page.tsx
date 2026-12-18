import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { ProdutoAbertura } from "@/components/ProdutoAbertura";
import { ProdutoRecursos } from "@/components/ProdutoRecursos";
import { Footer } from "@/components/Footer";
import { paginaHyper } from "@/content/site";
import { urlSite } from "@/content/seo";

export const metadata: Metadata = {
  title: "Iungo Oraklo: motor comportamental de personalização",
  description: paginaHyper.definicao,
  alternates: { canonical: "/oraklo" },
  openGraph: {
    url: "/oraklo",
    title: "Iungo Oraklo: motor comportamental de personalização",
    description: paginaHyper.definicao,
    type: "website",
  },
};

/** Dados estruturados (schema.org) para buscadores e assistentes de IA entenderem o produto. */
const dadosEstruturados = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Iungo Oraklo",
  applicationCategory: "BusinessApplication",
  applicationSubCategory: "Motor comportamental de personalização (vitrine, busca e ofertas por pessoa)",
  operatingSystem: "Web",
  description: paginaHyper.definicao,
  brand: { "@type": "Brand", name: "Iungo" },
  url: `${urlSite}/oraklo`,
  isPartOf: { "@type": "SoftwareApplication", name: "Iungo Omni Suite", "@id": `${urlSite}/#omni-suite` },
  publisher: { "@type": "Organization", name: "Iungo", "@id": `${urlSite}/#organizacao` },
  // as qualidades por etapa, as mesmas da seção 2 da página
  featureList: paginaHyper.recursos.categorias.flatMap((c) => c.itens.map((i) => `${c.nome}: ${i.t}`)),
};

/** Página do Oraklo: 1 textos, 2 o que faz em cada etapa (as mesmas categorias do modal da home). */
export default function OrakloPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(dadosEstruturados) }} />
      <Header />
      <main>
        <ProdutoAbertura id="hyper" pagina={paginaHyper} />
        <ProdutoRecursos id="hyper" cor={paginaHyper.tema.cor} recursos={paginaHyper.recursos} />
      </main>
      <Footer />
    </>
  );
}
