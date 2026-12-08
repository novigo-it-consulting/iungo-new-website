import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { ProdutoAbertura } from "@/components/ProdutoAbertura";
import { ProdutoRecursos } from "@/components/ProdutoRecursos";
import { Footer } from "@/components/Footer";
import { paginaConcierge } from "@/content/site";
import { urlSite } from "@/content/seo";

export const metadata: Metadata = {
  title: "Iungo Concierge: e-commerce simplificado na conversa",
  description: paginaConcierge.definicao,
  alternates: { canonical: "/concierge" },
  openGraph: {
    url: "/concierge",
    title: "Iungo Concierge: e-commerce simplificado na conversa",
    description: paginaConcierge.definicao,
    type: "website",
  },
};

/** Dados estruturados (schema.org) para buscadores e assistentes de IA entenderem o produto. */
const dadosEstruturados = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Iungo Concierge",
  applicationCategory: "BusinessApplication",
  applicationSubCategory: "E-commerce simplificado (carrinho, pagamento por Pix e pós-venda na conversa)",
  operatingSystem: "Web",
  description: paginaConcierge.definicao,
  brand: { "@type": "Brand", name: "Iungo" },
  url: `${urlSite}/concierge`,
  isPartOf: { "@type": "SoftwareApplication", name: "Iungo Omni Suite", "@id": `${urlSite}/#omni-suite` },
  publisher: { "@type": "Organization", name: "Iungo", "@id": `${urlSite}/#organizacao` },
  // as qualidades por etapa, as mesmas da seção 2 da página
  featureList: paginaConcierge.recursos.categorias.flatMap((c) => c.itens.map((i) => `${c.nome}: ${i.t}`)),
};

/** Página do Concierge: 1 textos, 2 o que faz em cada etapa (as mesmas categorias do modal da home). */
export default function ConciergePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(dadosEstruturados) }} />
      <Header />
      <main>
        <ProdutoAbertura id="concierge" pagina={paginaConcierge} />
        <ProdutoRecursos id="concierge" cor={paginaConcierge.tema.cor} recursos={paginaConcierge.recursos} />
      </main>
      <Footer />
    </>
  );
}
