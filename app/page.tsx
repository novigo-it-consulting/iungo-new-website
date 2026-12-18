import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Visao } from "@/components/Visao";
import { VideoSuite } from "@/components/VideoSuite";
import { Footer } from "@/components/Footer";
import { marca, produtosSeo, urlSite } from "@/content/seo";
import { site } from "@/content/site";

/** Dados estruturados (schema.org) da Home: empresa, site e a Suite com os cinco produtos. */
const dadosEstruturados = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${urlSite}/#organizacao`,
      name: marca.nome,
      url: urlSite,
      logo: `${urlSite}${marca.logo}`,
      description: marca.descricao,
      parentOrganization: { "@type": "Organization", name: marca.grupo },
    },
    {
      "@type": "WebSite",
      "@id": `${urlSite}/#site`,
      name: marca.nome,
      url: urlSite,
      inLanguage: "pt-BR",
      publisher: { "@id": `${urlSite}/#organizacao` },
    },
    {
      "@type": "SoftwareApplication",
      "@id": `${urlSite}/#omni-suite`,
      name: "Iungo Omni Suite",
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web",
      description: site.hero.apoio,
      publisher: { "@id": `${urlSite}/#organizacao` },
      featureList: site.visao.motores.itens.map((m) => `Motor ${m.nome.toLowerCase()}: ${m.texto}`),
      hasPart: produtosSeo.map((p) => ({
        "@type": "SoftwareApplication",
        name: p.nome,
        applicationCategory: "BusinessApplication",
        applicationSubCategory: p.categoria,
        ...(p.url ? { url: `${urlSite}${p.url}` } : {}),
      })),
    },
  ],
};

/**
 * Home. As seções entram uma de cada vez, conforme o documento
 * "Iungo · Estrutura do novo site".
 */
export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(dadosEstruturados) }} />
      <Header />
      <main>
        <Hero />
        <Visao />
        <VideoSuite />
      </main>
      <Footer />
    </>
  );
}
