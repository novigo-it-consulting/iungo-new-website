import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { PaginaLegal } from "@/components/PaginaLegal";
import { Footer } from "@/components/Footer";
import { paginaTermos } from "@/content/site";

const titulo = "Termos de Uso do site da Iungo";
const descricao = "Regras para usar o site da Iungo: uso permitido, propriedade intelectual, responsabilidade e lei aplicável.";

export const metadata: Metadata = {
  title: titulo,
  description: descricao,
  alternates: { canonical: "/termos-de-uso" },
  openGraph: { url: "/termos-de-uso", title: titulo, description: descricao, type: "website" },
};

/** Página /termos-de-uso. Texto em content/site.ts (paginaTermos). */
export default function TermosPage() {
  return (
    <>
      <Header />
      <main>
        <PaginaLegal conteudo={paginaTermos} />
      </main>
      <Footer />
    </>
  );
}
