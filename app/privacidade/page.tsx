import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { PaginaLegal } from "@/components/PaginaLegal";
import { Footer } from "@/components/Footer";
import { paginaPrivacidade } from "@/content/site";

const titulo = "Política de Privacidade da Iungo";
const descricao = "Como a Iungo trata os dados pessoais de quem visita o site e entra em contato, de acordo com a LGPD.";

export const metadata: Metadata = {
  title: titulo,
  description: descricao,
  alternates: { canonical: "/privacidade" },
  openGraph: { url: "/privacidade", title: titulo, description: descricao, type: "website" },
};

/** Página /privacidade. Texto em content/site.ts (paginaPrivacidade). */
export default function PrivacidadePage() {
  return (
    <>
      <Header />
      <main>
        <PaginaLegal conteudo={paginaPrivacidade} />
      </main>
      <Footer />
    </>
  );
}
