import type { Metadata } from "next";
import { Reddit_Sans } from "next/font/google";
import "@iungo-ui/components/styles.css";
import "./globals.css";
import { indexar, urlSite } from "@/content/seo";

const reddit = Reddit_Sans({
  subsets: ["latin"],
  weight: ["200", "300", "400", "500", "600", "700"],
  variable: "--font-reddit",
  display: "swap",
});

const titulo = "Iungo Omni Suite: plataforma de IA para vendas omnichannel";
const descricao =
  "A Iungo Omni Suite é uma plataforma de inteligência artificial que contextualiza o catálogo de produtos e personaliza a comunicação com cada cliente em todos os canais digitais: e-mail, SMS, WhatsApp, redes sociais e assistentes de IA.";

export const metadata: Metadata = {
  metadataBase: new URL(urlSite),
  title: { default: titulo, template: "%s | Iungo" },
  description: descricao,
  applicationName: "Iungo Omni Suite",
  alternates: { canonical: "/" },
  openGraph: { type: "website", locale: "pt_BR", siteName: "Iungo", url: "/", title: titulo, description: descricao },
  twitter: { card: "summary_large_image", title: titulo, description: descricao },
  // fora dos buscadores até o domínio oficial ser conectado (ver content/seo.ts)
  robots: indexar ? { index: true, follow: true } : { index: false, follow: false },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={reddit.variable}>
      <body>{children}</body>
    </html>
  );
}
