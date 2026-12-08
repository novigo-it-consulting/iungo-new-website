/**
 * SEO e GEO (otimização para buscadores e para assistentes de IA).
 *
 * Endereço oficial: www.iungo-ai.com (será conectado no Vercel quando o site estiver pronto).
 * Enquanto a variável NEXT_PUBLIC_SITE_URL não estiver definida no Vercel, o site fica fora
 * dos buscadores (noindex), para o endereço provisório .vercel.app não ser indexado.
 * No dia da conexão do domínio: Vercel > Settings > Environment Variables >
 * NEXT_PUBLIC_SITE_URL = https://www.iungo-ai.com e fazer um novo deploy.
 */
export const dominioOficial = "https://www.iungo-ai.com";
export const urlSite = (process.env.NEXT_PUBLIC_SITE_URL || dominioOficial).replace(/\/$/, "");
export const indexar = Boolean(process.env.NEXT_PUBLIC_SITE_URL);

export const marca = {
  nome: "Iungo",
  descricao:
    "A Iungo é uma empresa de inteligência artificial que potencializa vendas por meio da hiperpersonalização em todos os canais digitais.",
  logo: "/logo-iungo.svg",
  grupo: "Grupo Novigo",
};

/** Produtos da Iungo Omni Suite, na ordem dos cards da Home, com a categoria de cada um. */
export const produtosSeo = [
  { nome: "Iungo Organizer", categoria: "Catálogo de ofertas com IA", url: "/organizer" },
  { nome: "Iungo Collect", categoria: "Plataforma de dados de clientes (CDP)", url: "/collect" },
  { nome: "Iungo Hyper-Personalization", categoria: "Motor comportamental", url: "/hyper-personalization" },
  { nome: "Iungo Engagement", categoria: "Plataforma de engajamento de clientes", url: "/engagement" },
  { nome: "Iungo Advisor", categoria: "Atendimento e venda guiada por IA", url: "/advisor" },
  { nome: "Iungo Concierge", categoria: "E-commerce simplificado", url: "/concierge" },
];

/** Páginas que entram no sitemap. */
export const paginasSeo = [
  { caminho: "/", prioridade: 1 },
  { caminho: "/organizer", prioridade: 0.8 },
  { caminho: "/collect", prioridade: 0.8 },
  { caminho: "/engagement", prioridade: 0.8 },
  { caminho: "/hyper-personalization", prioridade: 0.8 },
  { caminho: "/advisor", prioridade: 0.8 },
  { caminho: "/concierge", prioridade: 0.8 },
  { caminho: "/demos", prioridade: 0.7 },
  { caminho: "/estatisticas", prioridade: 0.6 },
  { caminho: "/privacidade", prioridade: 0.3 },
  { caminho: "/termos-de-uso", prioridade: 0.3 },
  { caminho: "/seguranca", prioridade: 0.3 },
  { caminho: "/legal", prioridade: 0.3 },
];
