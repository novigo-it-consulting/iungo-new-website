import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { PaginaLegal } from "@/components/PaginaLegal";
import { Footer } from "@/components/Footer";
import { paginaLegal } from "@/content/site";

const titulo = "Informações Legais da Iungo";
const descricao = "Dados da empresa responsável pelo site da Iungo, marcas e documentos legais.";

export const metadata: Metadata = {
  title: titulo,
  description: descricao,
  alternates: { canonical: "/legal" },
  openGraph: { url: "/legal", title: titulo, description: descricao, type: "website" },
};

/** Página /legal. Texto em content/site.ts (paginaLegal). */
export default function LegalPage() {
  return (
    <>
      <Header />
      <main>
        <PaginaLegal conteudo={paginaLegal} />
      </main>
      <Footer />
    </>
  );
}
