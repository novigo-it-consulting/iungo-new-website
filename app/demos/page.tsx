import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { Demos } from "@/components/Demos";
import { Footer } from "@/components/Footer";
import { paginaDemos } from "@/content/site";

export const metadata: Metadata = {
  title: "Demos da Iungo Omni Suite",
  description: paginaDemos.definicao,
  alternates: { canonical: "/demos" },
  openGraph: { url: "/demos", title: "Demos da Iungo Omni Suite", description: paginaDemos.definicao, type: "website" },
};

/** Página de demos: faixa de abertura e um tour narrado por produto (Organizer, Collect e Engagement). */
export default function DemosPage() {
  return (
    <>
      <Header />
      <main>
        <Demos />
      </main>
      <Footer />
    </>
  );
}
