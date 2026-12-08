import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { Estatisticas } from "@/components/Estatisticas";
import { Footer } from "@/components/Footer";

const titulo = "Estatísticas da Iungo: resultados em números";
const descricao =
  "Participação nas vendas do CRM, ROAS de e-mail e SMS, conversão por régua e cobertura de réguas em uma operação de varejo de moda com seis marcas.";

export const metadata: Metadata = {
  title: titulo,
  description: descricao,
  alternates: { canonical: "/estatisticas" },
  openGraph: { url: "/estatisticas", title: titulo, description: descricao, type: "website" },
};

/** Página de estatísticas: números de uma operação de cliente, sem nomes. Conteúdo em content/site.ts (paginaEstatisticas). */
export default function EstatisticasPage() {
  return (
    <>
      <Header />
      <main>
        <Estatisticas />
      </main>
      <Footer />
    </>
  );
}
