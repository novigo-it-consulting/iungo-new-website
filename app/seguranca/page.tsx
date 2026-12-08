import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { PaginaLegal } from "@/components/PaginaLegal";
import { Footer } from "@/components/Footer";
import { paginaSeguranca } from "@/content/site";

const titulo = "Segurança no site da Iungo";
const descricao = "Como a Iungo protege as informações no site e como relatar um problema de segurança.";

export const metadata: Metadata = {
  title: titulo,
  description: descricao,
  alternates: { canonical: "/seguranca" },
  openGraph: { url: "/seguranca", title: titulo, description: descricao, type: "website" },
};

/** Página /seguranca. Texto em content/site.ts (paginaSeguranca). */
export default function SegurancaPage() {
  return (
    <>
      <Header />
      <main>
        <PaginaLegal conteudo={paginaSeguranca} />
      </main>
      <Footer />
    </>
  );
}
