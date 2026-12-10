/**
 * Conteúdo do site da Iungo.
 * Todo texto visível mora aqui; os componentes só montam a página.
 * Regras de texto: sem travessão, sem "agentes" para descrever a Iungo,
 * números de case só os aprovados.
 */

export type ProdutoId = "organizer" | "engagement" | "advisor" | "concierge" | "hyper" | "resolve" | "tracker";

/** Nome do desenho na biblioteca @iungo-ui/components (versão cinza e colorida). */
export type IconeProduto = "organizer" | "engage" | "advisor" | "concierge" | "behavior" | "resolve";
export type IconeProdutoCor = "organizer-verde" | "engage-vermelho" | "advisor-azul" | "concierge-roxo" | "behavior-cinza" | "resolve-laranja";

/** Conteúdo de um modal de produto (seção 2, cards de "A venda agêntica já começou"). */
export type ModalProduto = {
  categoria: string;
  titulo: string;
  texto: string;
  /** Sem href, o botão não aparece (página do produto ainda não existe). */
  ctaSecundario: { label: string; href: string };
  ctaPrimario: { label: string; href: string };
  categorias: { nome: string; itens: { t: string }[] }[];
};

export type Produto = {
  id: ProdutoId;
  name: string;
  category: string;
  type: string;
  grupo: "suite" | "apoio";
  /** Cor do produto, a mesma do ícone colorido da biblioteca. */
  cor: string;
  icone: IconeProduto | null;
  iconeCor: IconeProdutoCor | null;
  headline: string;
  notaVisual?: string;
  prova?: { v: string; t: string }[];
  dor: string;
  passos: { n: string; t: string; d: string }[];
  destaque?: { tag: string; texto: string };
  funcionalidades: string[];
  canais?: string[];
  diferenciais: string[];
  diferenciaisLabel?: string;
  cta: string;
  combinaCom: { name: string; targetId: string }[];
};

export const site = {
  nome: "iungo Intelligence",
  grupo: "Grupo Novigo IT",

  /** Ordem do menu: painel Quem Somos, painel da Suite e depois estes links. */
  nav: [
    { label: "Estatísticas", href: "/estatisticas" },
  ],
  /** Botão à direita. Trocar o href pelo endereço real do login. */
  ctaNav: { label: "Login", href: "#login" },

  hero: {
    eyebrow: "Hiperpersonalização",
    /** O selo é o H1 da página: só "eyebrow". "complemento" é a frase grande (visual H2 Headline). */
    complemento: "A nova era do comércio digital",
    /** Frase de apoio abaixo do título (B3 Body Regular). */
    apoio:
      "A Iungo é uma empresa de inteligência artificial que projetou e construiu três motores próprios para desenvolver produtos e soluções que potencializam vendas online em todos os canais digitais.",
    subtitulo:
      "Temos a solução omnichannel que vende melhor porque entende cada cliente: o que ele procura, quando está pronto e por onde responde.",
    ctaPrimario: { label: "Falar com a Iungo", href: "#contato" },
    ctaSecundario: { label: "Ver a jornada", href: "#jornada" },
    /** Ilustração 3D em camadas (content/heroCena.ts e public/media/hero-cena). */
    imagem: {
      alt: "Ilustração 3D de um funil que recebe o cliente, cercado por painéis de perfil, resultados, público e lista, até a conversão",
    },
  },
  /** Seção 2 (fundo branco). Os trechos em "destaques" ganham cor. */
  visao: {
    /** Abertura da seção 2: uma tela inteira com os três motores e as seis soluções. */
    motores: {
      tag: "Iungo Omni Suite",
      titulo: "Três motores proprietários e seis soluções em uma única plataforma.",
      itens: [
        { nome: "Semântico", texto: "Entende cada produto: extrai atributos, classifica pela taxonomia e relaciona os itens pelo significado." },
        { nome: "Comportamental", texto: "Entende cada pessoa: propensão e intenção a partir do comportamento real." },
        { nome: "Orquestração de abordagem", texto: "Entende o momento: quando, por qual canal e por meio de quem falar." },
      ],
      rotuloSolucoes: "Soluções",
      /** Mesma ordem dos cards abaixo. "produto" liga a pílula ao card; "nome" é o texto da pílula. */
      solucoes: [
        { produto: "Organizer", nome: "Organizer" },
        { produto: "Collect", nome: "Collect" },
        { produto: "Engagement", nome: "Engagement" },
        { produto: "Hyper-Personalization", nome: "Hyper-Personalization" },
        { produto: "Advisor", nome: "Advisor" },
        { produto: "Concierge", nome: "Concierge" },
      ],
      /** Solução que já começa selecionada. Vazio = nenhuma selecionada ao carregar a página. */
      inicial: "",
    },
    /** Título da segunda seção (com brilho azul). */
    titulo: "A venda agêntica já começou",
    /** Texto ao lado do título. */
    texto:
      "A Iungo Omni Suite organiza e contextualiza o catálogo de produtos para potencializar as vendas e levar a oferta certa a cada cliente.",
    /** Cartões: ícone do produto (em repouso) e ilustração 3D (no hover), com a frase que representam. */
    cards: [
      { produto: "Organizer", icone: "/media/icones/organizer.png", imagem: "/media/agentica/organizer.webp", titulo: "Catálogo pronto para a IA", texto: "Organiza, enriquece e distribui os produtos para sites, marketplaces e assistentes de IA." },
      { produto: "Collect", icone: "/media/icones/collect.png", imagem: "/media/agentica/collect.webp", titulo: "Um perfil para cada cliente", texto: "Junta loja, site, app e WhatsApp em um perfil 360, com consentimento." },
      { produto: "Engagement", icone: "/media/icones/engagement.png", imagem: "/media/agentica/engagement.webp", titulo: "A oferta certa no momento certo", texto: "Réguas automáticas por e-mail, SMS, WhatsApp e mídias sociais, com a receita de cada campanha medida." },
      { produto: "Hyper-Personalization", icone: "/media/icones/hyper.png", imagem: "/media/agentica/hyper.webp", titulo: "Uma vitrine para cada pessoa", texto: "Vitrine, busca e ofertas montadas a partir do comportamento de cada visitante, inclusive anônimo." },
      { produto: "Advisor", icone: "/media/icones/advisor.png", imagem: "/media/agentica/advisor.webp", titulo: "Atendimento que tira dúvidas e vende", texto: "Recomenda produtos na conversa, explicando o porquê, no site, no WhatsApp e no telefone." },
      { produto: "Concierge", icone: "/media/icones/concierge.png", imagem: "/media/agentica/concierge.webp", titulo: "A venda fecha na conversa", texto: "Carrinho, frete e pagamento por Pix dentro da conversa, com o pós-venda incluído." },
    ],
    /** Modal aberto pelo card do Organizer. */
    modalOrganizer: {
      categoria: "Catálogo de ofertas com IA",
      titulo: "Iungo Organizer",
      texto:
        "Organiza, enriquece e prepara catálogo de produtos para ser distribuído em sites, marketplaces e assistentes de IA. Veja o que ele faz em cada etapa.",
      ctaSecundario: { label: "Conhecer o Organizer", href: "/organizer" },
      ctaPrimario: { label: "Falar com especialista", href: "#contato" },
      categorias: [
        { nome: "Captação de dados", itens: [{ t: "Importa planilhas, PDF, XML e dados do ERP" }, { t: "Extrai atributos de imagens e fichas técnicas" }, { t: "Portal para fornecedores e sellers" }] },
        { nome: "Modelagem de dados", itens: [{ t: "Registro único do produto, do catálogo próprio e dos sellers" }, { t: "Taxonomia e categorização com IA" }] },
        { nome: "Qualidade de dados", itens: [{ t: "Validação com IA antes de publicar" }, { t: "Deduplicação de produtos" }, { t: "Validação de imagens" }, { t: "Identificação de lacunas no cadastro" }] },
        { nome: "Conteúdo de produto", itens: [{ t: "Títulos, descrições e destaques gerados com IA" }, { t: "Perguntas frequentes preparadas para as IAs" }] },
        { nome: "Distribuição", itens: [{ t: "Conexão com varejistas e marketplaces" }, { t: "Preço e disponibilidade por canal em tempo real" }, { t: "Conexão por API" }] },
        { nome: "Experiência do produto", itens: [{ t: "Sortimento guiado pelo comportamento do comprador" }] },
        { nome: "IA e compra por IA", itens: [{ t: "Automação da operação do catálogo" }, { t: "Feed para o ChatGPT (protocolo ACP)" }, { t: "Feed para Gemini e AI Mode do Google (protocolo UCP)" }, { t: "Otimização para buscas de IA (GEO)" }, { t: "JSON-LD e llms.txt" }] },
        { nome: "Integração", itens: [{ t: "Conectores com ERPs e plataformas de e-commerce" }, { t: "Loja de apps e extensões" }] },
        { nome: "Diferenciais", itens: [{ t: "Buy box unificada entre catálogo próprio e sellers" }, { t: "Catálogo que alimenta Engagement, Advisor e Concierge" }, { t: "Conectores nativos com Mercado Livre e VTEX, preço fixo em reais" }] },
      ] as { nome: string; itens: { t: string }[] }[],
    },
    /** Modal aberto pelo card do Engagement. Itens do manual de produto (novembro 2026). */
    modalEngagement: {
      categoria: "Plataforma de engajamento de clientes",
      titulo: "Iungo Engagement",
      texto:
        "Leva a oferta certa a cada cliente, no momento certo, por e-mail, SMS, WhatsApp e mídias sociais. Veja o que ele faz em cada etapa.",
      ctaSecundario: { label: "Conhecer o Engagement", href: "/engagement" },
      ctaPrimario: { label: "Falar com especialista", href: "#contato" },
      categorias: [
        { nome: "Canais", itens: [{ t: "Envio por e-mail, SMS e WhatsApp" }, { t: "Mensagens em Instagram, TikTok e Facebook" }] },
        { nome: "Orquestração", itens: [{ t: "Disparo em minutos após abandono, queda de preço ou volta ao estoque" }, { t: "15 réguas prontas, como carrinho abandonado, aniversário e complete o look" }, { t: "Editor visual de jornadas com caminhos por ação do cliente" }] },
        { nome: "Gestão das réguas", itens: [{ t: "Painel para acompanhar e gerenciar as réguas" }, { t: "Limite de envios por pessoa, horário de silêncio e consentimento" }] },
        { nome: "Segmentação", itens: [{ t: "Visão 360 de cada cliente: dados, histórico, pedidos e preferências" }, { t: "Segmentação de públicos pela visão 360 do cliente" }, { t: "Régua para clientes com risco de parar de comprar" }] },
        { nome: "IA", itens: [{ t: "Propensão de compra, inclusive de visitantes anônimos" }, { t: "Melhor horário, canal e mensagem para cada pessoa" }, { t: "Próxima melhor ação escolhida por IA para cada cliente" }] },
        { nome: "Conteúdo", itens: [{ t: "Ofertas montadas para cada pessoa na hora do envio" }, { t: "Texto da mensagem sugerido por IA generativa" }] },
        { nome: "Experimentação e medição", itens: [{ t: "Receita e conversão de cada campanha, medidas com UTM e Google Analytics" }, { t: "Testes A/B, inclusive de caminhos da jornada" }, { t: "Grupo de controle para medir a receita incremental" }] },
        { nome: "Dados e integração", itens: [{ t: "Integração com Google Analytics e plataformas de e-commerce" }, { t: "Coleta por tag no Google Tag Manager, SDK de app e conectores do Collect" }] },
        { nome: "Diferenciais", itens: [{ t: "Cupom só para quem precisa: quem já ia comprar recebe a oferta sem desconto" }, { t: "Resposta do cliente vira conversa no Advisor e o pedido fecha no Concierge" }, { t: "Produto certo na mensagem, com os dados do catálogo do Organizer" }] },
      ],
    } satisfies ModalProduto,
    /** Modal aberto pelo card do Collect. Itens do manual de produto (edição para validação, novembro 2026). */
    modalCollect: {
      categoria: "Plataforma de dados de clientes (CDP)",
      titulo: "Iungo Collect",
      texto:
        "Reúne dados de loja, site, app e WhatsApp em um perfil por cliente, com gestão de consentimento. Veja o que ele faz em cada etapa.",
      ctaSecundario: { label: "Conhecer o Collect", href: "/collect" },
      ctaPrimario: { label: "Falar com especialista", href: "#contato" },
      categorias: [
        { nome: "Coleta de dados", itens: [{ t: "Eventos do site e do app, por tag no Google Tag Manager e SDK" }, { t: "Conectores para PDV e ERPs" }, { t: "Conversas de WhatsApp, Instagram e TikTok" }, { t: "Compras da loja física por API, webhook do ERP ou lote noturno" }] },
        { nome: "Identidade", itens: [{ t: "Mesma identidade do cliente no site, no app e nos conectores" }, { t: "Propensão de compra também para visitantes anônimos" }] },
        { nome: "Perfil", itens: [{ t: "Perfil 360 de cada cliente" }] },
        { nome: "Segmentação e insights", itens: [{ t: "Segmentação de públicos" }, { t: "Propensão e intenção de compra calculadas pelo comportamento" }] },
        { nome: "Tempo real", itens: [{ t: "Propensão recalculada a cada clique" }] },
        { nome: "Ativação", itens: [{ t: "Perfis e públicos entregues aos produtos da Iungo" }] },
        { nome: "Governança", itens: [{ t: "Consentimento e LGPD nativos" }] },
        { nome: "IA", itens: [{ t: "Contexto do cliente para o Advisor e o Concierge" }] },
        { nome: "Diferenciais", itens: [{ t: "Dados do seu cliente combinados com sinais de mercado de cada produto, por EAN" }, { t: "Na mesma plataforma de Organizer, Engagement, Advisor e Concierge" }, { t: "O que o cliente pergunta e responde no WhatsApp vira dado de comportamento" }] },
      ],
    } satisfies ModalProduto,
    /** Modal aberto pelo card do Hyper-Personalization. Itens do manual de produto (novembro 2026). */
    modalHyper: {
      categoria: "Motor comportamental",
      titulo: "Iungo Hyper-Personalization",
      texto:
        "Monta a vitrine, a busca e as ofertas de cada pessoa a partir do comportamento dela. Veja o que ele faz em cada etapa.",
      ctaSecundario: { label: "Conhecer o Hyper-Personalization", href: "/hyper-personalization" },
      ctaPrimario: { label: "Falar com especialista", href: "#contato" },
      categorias: [
        { nome: "Comportamento em tempo real", itens: [{ t: "Leitura de cada clique do visitante em tempo real" }, { t: "Propensão de compra por visitante, inclusive anônimo" }, { t: "Motor comportamental que aprende com cada interação" }] },
        { nome: "Recomendação e descoberta", itens: [{ t: "Vitrine do site e do app montada para cada pessoa" }, { t: "Produtos similares e complementares, complete o look e tendências por gosto" }, { t: "Recomendação também de produto novo, sem histórico" }, { t: "Oferta montada para cada pessoa na busca do site" }, { t: "Curadoria na linguagem da marca, com apoio de IA generativa" }] },
        { nome: "Canais e ativação", itens: [{ t: "Conteúdo personalizado nas mensagens do Engagement" }] },
        { nome: "Integração e dados", itens: [{ t: "Perfil unificado do cliente, vindo do Collect" }, { t: "Lê o data lake do cliente e entrega por API" }, { t: "Contratação avulsa, por API, para quem já tem outra plataforma de disparo" }, { t: "Comportamento do produto no mercado, por EAN, via Collect" }] },
        { nome: "Privacidade", itens: [{ t: "Consentimento e LGPD nativos, pelo Collect" }] },
        { nome: "Decisão e medição", itens: [{ t: "Explicação de por que cada oferta e cada score foram escolhidos" }, { t: "Grupo de controle para medir a receita incremental" }, { t: "Testes A/B" }, { t: "Relatórios, com receita atribuída no Google Analytics" }] },
        { nome: "Diferenciais", itens: [{ t: "Vetores de comportamento que ligam produtos comprados juntos" }, { t: "Usa o catálogo do Organizer e entrega o contexto ao Advisor e ao Concierge" }, { t: "Preço fixo em reais" }] },
      ],
    } satisfies ModalProduto,
    /** Modal aberto pelo card do Advisor. Itens do manual de produto (novembro 2026). */
    modalAdvisor: {
      categoria: "Atendimento e venda guiada por IA",
      titulo: "Iungo Advisor",
      texto:
        "Tira dúvidas e recomenda produtos na conversa, explicando o porquê, no site, no WhatsApp e no telefone. Veja o que ele faz em cada etapa.",
      ctaSecundario: { label: "Conhecer o Advisor", href: "/advisor" },
      ctaPrimario: { label: "Falar com especialista", href: "#contato" },
      categorias: [
        { nome: "Conversa e regras", itens: [{ t: "Conversa em português, com o motor Semântico e IA generativa" }, { t: "Segue as regras de negócio e os fluxos dos vendedores do cliente" }, { t: "Responde a partir do catálogo e das regras do cliente, com travas contra respostas inventadas" }] },
        { nome: "Canais", itens: [{ t: "Atende no site, WhatsApp, Instagram, TikTok, telefone e URA" }, { t: "URA inteligente: a IA atende a ligação" }, { t: "Atende 24 horas e responde em segundos" }] },
        { nome: "Atendimento", itens: [{ t: "Passa para um atendente com a conversa inteira, sempre que o cliente pede" }, { t: "Usa o histórico do cliente e o Hyper-Personalization para recomendar" }, { t: "Copiloto do vendedor no balcão e no televendas" }] },
        { nome: "Venda", itens: [{ t: "Consulta o catálogo do Organizer, o estoque e o histórico do cliente" }, { t: "Tira dúvidas e recomenda explicando o porquê" }, { t: "Fecha a venda dentro da conversa" }, { t: "Entrega o cliente decidido ao Concierge" }] },
        { nome: "Medição e privacidade", itens: [{ t: "Medição da taxa de resolução" }, { t: "Consentimento e LGPD tratados no Collect" }] },
        { nome: "Diferenciais", itens: [{ t: "Perguntas guiadas para produtos complexos, como colchão e autopeça" }, { t: "Com o Concierge, o cliente decide na conversa e paga com Pix no WhatsApp" }, { t: "Feito para o comprador brasileiro" }, { t: "Funciona com a VTEX ou o e-commerce próprio, sem exigir um CRM específico" }] },
      ],
    } satisfies ModalProduto,
    /** Modal aberto pelo card do Concierge. Itens do manual de produto (novembro 2026). */
    modalConcierge: {
      categoria: "E-commerce simplificado",
      titulo: "Iungo Concierge",
      texto:
        "Fecha a venda na conversa, do carrinho ao pagamento por Pix, e cuida do pós-venda. Veja o que ele faz em cada etapa.",
      ctaSecundario: { label: "Conhecer o Concierge", href: "/concierge" },
      ctaPrimario: { label: "Falar com especialista", href: "#contato" },
      categorias: [
        { nome: "Carrinho e checkout", itens: [{ t: "Carrinho, checkout e conta na conversa e por API" }, { t: "Monta e valida o carrinho, aplica cupom, calcula frete e prazo e fecha o pedido" }] },
        { nome: "Integração e dados", itens: [{ t: "Catálogo, carrinho, pagamento, frete e status do pedido por API" }, { t: "Integração com OMS, ERP, billing e core banking do cliente" }, { t: "Catálogo do Organizer, com preço, estoque e política da loja lidos dos sistemas do cliente" }] },
        { nome: "Loja e pedidos", itens: [{ t: "Atendimento no balcão da loja física e conexão com o PDV" }, { t: "Registra o pedido e executa ações no OMS do cliente" }] },
        { nome: "IA e conversa", itens: [{ t: "Fecha o pedido no WhatsApp, SMS e e-mail, com link de pagamento" }, { t: "Pagamento por Pix dentro da conversa" }, { t: "Recebe do Advisor o cliente já decidido" }, { t: "Checkout nas interfaces de IA do Google e da OpenAI (protocolos UCP e ACP)" }] },
        { nome: "Pós-venda", itens: [{ t: "Rastreio, troca, devolução, estorno, segunda via e reagendamento" }] },
        { nome: "Diferenciais", itens: [{ t: "Pós-venda de serviços para banco, seguro e saúde: segunda via, desbloqueio, agendamento e sinistro" }, { t: "Faz o papel do e-commerce para quem não tem, do carrinho ao pedido" }, { t: "Roda sobre VTEX, Shopify ou e-commerce próprio, com o catálogo do Organizer" }] },
      ],
    } satisfies ModalProduto,
  },
  /** Seção 3: vídeo de apresentação da Suite. */
  videoSuite: {
    mp4: "/media/omni-suite.mp4",
    poster: "/media/omni-suite-poster.webp",
    legenda: "Apresentação da Iungo Omni Suite",
  },


  /**
   * A frase com ícones entre as palavras. Cada trecho termina num ícone,
   * que depois voa até a sua etapa da jornada.
   */
  historia: {
    eyebrow: "Uma inteligência, cinco momentos",
    frase: [
      { antes: "A Iungo", produto: "organizer", depois: "organiza a oferta," },
      { antes: "", produto: "hyper", depois: "entende cada pessoa," },
      { antes: "", produto: "concierge", depois: "fecha a venda na conversa," },
      { antes: "", produto: "advisor", depois: "responde cada dúvida" },
      { antes: "e", produto: "engagement", depois: "traz o cliente de volta." },
    ] as { antes: string; produto: ProdutoId; depois: string }[],
    fecho: "Cinco produtos, uma só relação com o seu cliente.",
  },

  jornada: {
    eyebrow: "Interação omnichannel com clientes",
    titulo: "Seu cliente fala com você por muitos canais. A Iungo atende todos.",
    etapas: [
      { id: "descoberta", nome: "Descoberta", frase: "Seu produto aparece onde o cliente procura: no site, no marketplace e na resposta da IA.", produto: "organizer" },
      { id: "escolha", nome: "Escolha", frase: "Cada pessoa vê a sua vitrine, montada pelo que ela já mostrou que quer.", produto: "hyper" },
      { id: "compra", nome: "Compra", frase: "A venda fecha no canal que o cliente escolheu, sem trocar de tela.", produto: "concierge" },
      { id: "relacionamento", nome: "Relacionamento", frase: "Dúvida, pedido, troca e entrega resolvidos na mesma conversa.", produto: "advisor" },
      { id: "volta", nome: "Volta", frase: "O cliente volta porque recebe a oferta certa, no momento certo.", produto: "engagement" },
    ] as { id: string; nome: string; frase: string; produto: ProdutoId }[],
  },

  rodape: {
    texto: "Uma suíte completa para potencializar vendas personalizadas em todos os canais digitais.",
    /** Botão abaixo da frase: abre o painel Contato do menu. */
    cta: { label: "Fale com a Iungo", href: "#contato" },
    copyright: "© 2026 iungo Intelligence · Grupo Novigo IT. Todos os direitos reservados.",
    /** Colunas do rodapé: as mesmas seções do menu. Quem Somos, Clientes e Contato abrem o painel do menu. */
    institucional: {
      titulo: "Iungo",
      links: [
        { label: "Quem Somos", href: "#quem-somos" },
        { label: "Clientes", href: "#clientes" },
        { label: "Demos", href: "#demos" },
        { label: "Estatísticas", href: "/estatisticas" },
        { label: "Contato", href: "#contato" },
      ],
    },
    suiteTitulo: "Iungo Omni Suite",
    /** Termos: as páginas serão criadas depois. "Gerenciar consentimento" abrirá as preferências de cookies. */
    legal: [
      { label: "Política de Privacidade", href: "/privacidade" },
      { label: "Termos de Uso", href: "/termos-de-uso" },
      { label: "Segurança", href: "/seguranca" },
      { label: "Informações Legais", href: "/legal" },
      { label: "Gerenciar consentimento", href: "#consentimento" },
    ],
  },
};

/** Página do Organizer (/organizer). */
export const paginaOrganizer = {
  produto: "Organizer",
  /** Título (h1), curto e com a categoria que as pessoas pesquisam. */
  frase: "Iungo Organizer: PIM com IA para preparar seu catálogo para a venda por agentes",
  /** Definição para GEO: primeira frase de texto da página, também usada na descrição e nos dados estruturados. */
  definicao:
    "O Iungo Organizer é um PIM com inteligência artificial que organiza e enriquece o catálogo de produtos do e-commerce e o prepara para ser encontrado e recomendado em sites, marketplaces e assistentes de IA como ChatGPT e Gemini.",
  /** Frase anterior, guardada caso volte a ser usada. */
  fraseAnterior: "O mais completo organizador de catálogo do mercado preparado para o atendimento de ofertas por agentes",
  video: { mp4: "/media/organizer.mp4", poster: "/media/organizer-poster.webp", legenda: "Vídeo de apresentação do Iungo Organizer" },
  /** Seção 3: as categorias vêm de visao.modalOrganizer.categorias (mesmo conteúdo do modal). */
  recursos: {
    categoria: "Catálogo de ofertas com IA",
    titulo: "O que o Organizer faz em cada etapa",
    texto: "Organiza, enriquece e prepara catálogo de produtos para ser distribuído em sites, marketplaces e assistentes de IA.",
  },
  /** Seção 4: tour pelo dashboard narrado. Toca sem som em loop; o botão toca do início com narração. */
  tour: {
    botao: "Conheça o Organizer por dentro",
    mp4: "/media/organizer-tour.mp4",
    poster: "/media/organizer-tour-poster.jpg",
    legenda: "Tour pelo dashboard do Iungo Organizer",
  },
};

/** Página do Collect (/collect). */
export const paginaCollect = {
  produto: "Collect",
  /** Título (h1): para que serve o Collect, com a categoria que as pessoas pesquisam. */
  frase: "Iungo Collect: CDP para conhecer cada cliente e personalizar cada venda",
  /** Definição para GEO: primeira frase de texto da página, também usada na descrição e nos dados estruturados. */
  definicao:
    "O Iungo Collect é uma plataforma de dados de clientes que junta as compras na loja, a navegação no site e no app e as conversas no WhatsApp em um perfil 360, atualizado a cada clique e com consentimento. Esse contexto alimenta os outros produtos da Iungo Omni Suite.",
  video: { mp4: "/media/collect.mp4", poster: "/media/collect-poster.webp", legenda: "Vídeo de apresentação do Iungo Collect" },
  /** Seção 3: o que o Collect faz em cada etapa (manual de produto, edição para validação, novembro 2026). */
  recursos: {
    categoria: "Plataforma de dados de clientes (CDP)",
    titulo: "O que o Collect faz em cada etapa",
    texto: "Coleta, unifica e ativa os dados de cada cliente, do site à loja física, com consentimento e LGPD nativos.",
    categorias: [
      { nome: "Coleta de dados", itens: [{ t: "Eventos do site e do app, por tags e SDK" }, { t: "Compras da loja física por API, webhook ou lote noturno" }, { t: "Conectores para PDV e ERP" }, { t: "Conversas de WhatsApp, Instagram e TikTok" }] },
      { nome: "Identidade", itens: [{ t: "Uma só identidade entre site, app e conectores" }, { t: "Propensão calculada também para o visitante anônimo" }] },
      { nome: "Perfil", itens: [{ t: "Perfil 360 de cada cliente" }, { t: "Compras, navegação e conversas na mesma ficha" }] },
      { nome: "Segmentação e insights", itens: [{ t: "Públicos por atributo e comportamento" }, { t: "Propensão e intenção de compra" }, { t: "Vetores de comportamento" }] },
      { nome: "Tempo real", itens: [{ t: "Propensão recalculada a cada clique" }] },
      { nome: "Ativação", itens: [{ t: "Alimenta os produtos da Iungo Omni Suite com os dados de cada cliente" }] },
      { nome: "Governança", itens: [{ t: "Consentimento guardado no perfil do cliente" }, { t: "LGPD nativa" }] },
      { nome: "IA", itens: [{ t: "Contexto do cliente para as respostas do Advisor e do Concierge" }] },
      { nome: "Diferenciais", itens: [{ t: "Comportamento do produto no mercado, pelo código de barras" }, { t: "Perguntas e respostas do WhatsApp como sinal de comportamento" }, { t: "CDP nativo da suíte: Organizer, Engagement, Advisor e Concierge na mesma plataforma" }] },
    ] as { nome: string; itens: { t: string }[] }[],
  },
  /** Seção 4: tour pelo dashboard narrado. Toca sem som em loop; o botão toca do início com narração. */
  tour: {
    botao: "Conheça o Collect por dentro",
    mp4: "/media/collect-tour.mp4",
    poster: "/media/collect-tour-poster.jpg",
    legenda: "Tour pelo dashboard do Iungo Collect",
  },
};

/** Página do Engagement (/engagement). */
export const paginaEngagement = {
  produto: "Engagement",
  /** Título (h1): para que serve o Engagement, com a categoria que as pessoas pesquisam. */
  frase: "Iungo Engagement: réguas automáticas para levar a oferta certa a cada cliente",
  /** Definição para GEO: primeira frase de texto da página, também usada na descrição e nos dados estruturados. */
  definicao:
    "O Iungo Engagement é uma plataforma de engajamento de clientes que envia a oferta certa a cada cliente, no momento certo, por e-mail, SMS, WhatsApp e mídias sociais. As réguas disparam a mensagem após um abandono, uma queda de preço ou a volta de um produto ao estoque, e a receita de cada campanha é medida.",
  /** Seção 2: vídeo de apresentação narrado (toca com som pelo play). */
  video: { mp4: "/media/iungo-engagement-narrado.mp4", poster: "/media/engagement-poster.webp", legenda: "Vídeo de apresentação do Iungo Engagement" },
  /** Seção 3: as categorias vêm de visao.modalEngagement.categorias (mesmo conteúdo do modal). */
  recursos: {
    categoria: "Plataforma de engajamento de clientes",
    titulo: "O que o Engagement faz em cada etapa",
    texto: "Leva a oferta certa a cada cliente, no momento certo, por e-mail, SMS, WhatsApp e mídias sociais.",
    categorias: site.visao.modalEngagement.categorias,
  },
  /** Seção 4: tour pelo dashboard narrado. Toca sem som em loop; o botão toca do início com narração. */
  tour: {
    botao: "Conheça o Engagement por dentro",
    mp4: "/media/engagement-tour.mp4",
    poster: "/media/engagement-tour-poster.jpg",
    legenda: "Tour pelo dashboard do Iungo Engagement",
  },
};

/** Página de demonstrações (/demos): abertura e, depois, um tour narrado por produto, na ordem abaixo.
 *  O vídeo de cada produto é o tour da página dele (tour.mp4); o texto é o resumo da seção "O que faz em cada etapa". */
export const paginaDemos = {
  selo: "Demos",
  frase: "Conheça a Iungo Omni Suite por dentro",
  definicao: "Tours narrados pelo dashboard do Organizer, do Collect e do Engagement. Dê o play e veja como cada produto funciona.",
  itens: [
    { id: "organizer" as const, nome: "Iungo Organizer", texto: paginaOrganizer.recursos.texto, tour: paginaOrganizer.tour, href: "/organizer", link: "Ver a página do Organizer" },
    { id: "collect" as const, nome: "Iungo Collect", texto: paginaCollect.recursos.texto, tour: paginaCollect.tour, href: "/collect", link: "Ver a página do Collect" },
    { id: "engagement" as const, nome: "Iungo Engagement", texto: paginaEngagement.recursos.texto, tour: paginaEngagement.tour, href: "/engagement", link: "Ver a página do Engagement" },
  ],
};

/** Cores de cada produto na abertura da página (fundo navy da Hero com o brilho da cor do produto). */
export type TemaProduto = { cor: string; brilho: string; borda: string; fundo: string; sombra: string };

/** Página do Hyper-Personalization (/hyper-personalization). */
export const paginaHyper = {
  produto: "Hyper-Personalization",
  /** Título (h1): para que serve o Hyper-Personalization, com a categoria que as pessoas pesquisam. */
  frase: "Iungo Hyper-Personalization: motor comportamental que monta a vitrine de cada pessoa",
  /** Definição para GEO: primeira frase de texto da página, também usada na descrição e nos dados estruturados. */
  definicao:
    "O Iungo Hyper-Personalization é um motor comportamental que lê cada clique em tempo real e monta a vitrine, a busca e as ofertas do site e do app para cada pessoa, inclusive para visitantes anônimos. A recomendação funciona até para produto novo, e a receita incremental é medida com grupo de controle.",
  tema: { cor: "#3B37C0", brilho: "rgba(90, 86, 220, 0.26)", borda: "rgba(180, 178, 245, 0.45)", fundo: "rgba(59, 55, 192, 0.22)", sombra: "rgba(90, 86, 220, 0.32)" } as TemaProduto,
  /** Seção 2: as categorias vêm de visao.modalHyper.categorias (mesmo conteúdo do modal). */
  recursos: {
    categoria: "Motor comportamental",
    titulo: "O que o Hyper-Personalization faz em cada etapa",
    texto: "Monta a vitrine, a busca e as ofertas de cada pessoa a partir do comportamento dela.",
    categorias: site.visao.modalHyper.categorias,
  },
};

/** Página do Advisor (/advisor). */
export const paginaAdvisor = {
  produto: "Advisor",
  /** Título (h1): para que serve o Advisor, com a categoria que as pessoas pesquisam. */
  frase: "Iungo Advisor: atendimento e venda guiada por IA no site, no WhatsApp e no telefone",
  /** Definição para GEO: primeira frase de texto da página, também usada na descrição e nos dados estruturados. */
  definicao:
    "O Iungo Advisor é um atendimento com IA que tira dúvidas e recomenda produtos na conversa, explicando o porquê, no site, no WhatsApp, nas redes sociais e no telefone. Ele responde a partir do catálogo e das regras de cada empresa, atende 24 horas e passa para um atendente com a conversa inteira sempre que o cliente pede.",
  tema: { cor: "#0078AA", brilho: "rgba(0, 150, 210, 0.26)", borda: "rgba(150, 210, 240, 0.45)", fundo: "rgba(0, 120, 170, 0.22)", sombra: "rgba(0, 150, 210, 0.32)" } as TemaProduto,
  /** Seção 2: as categorias vêm de visao.modalAdvisor.categorias (mesmo conteúdo do modal). */
  recursos: {
    categoria: "Atendimento e venda guiada por IA",
    titulo: "O que o Advisor faz em cada etapa",
    texto: "Tira dúvidas e recomenda produtos na conversa, explicando o porquê, no site, no WhatsApp e no telefone.",
    categorias: site.visao.modalAdvisor.categorias,
  },
};

/** Página do Concierge (/concierge). */
export const paginaConcierge = {
  produto: "Concierge",
  /** Título (h1): para que serve o Concierge, com a categoria que as pessoas pesquisam. */
  frase: "Iungo Concierge: e-commerce na conversa, do carrinho ao pagamento por Pix",
  /** Definição para GEO: primeira frase de texto da página, também usada na descrição e nos dados estruturados. */
  definicao:
    "O Iungo Concierge é um e-commerce simplificado que fecha a venda dentro da conversa: monta o carrinho, calcula frete e prazo, recebe por Pix e registra o pedido nos sistemas da empresa. Depois, cuida do pós-venda, com rastreio, troca, devolução e segunda via.",
  tema: { cor: "#C84F04", brilho: "rgba(225, 110, 40, 0.26)", borda: "rgba(245, 190, 150, 0.45)", fundo: "rgba(200, 79, 4, 0.22)", sombra: "rgba(225, 110, 40, 0.32)" } as TemaProduto,
  /** Seção 2: as categorias vêm de visao.modalConcierge.categorias (mesmo conteúdo do modal). */
  recursos: {
    categoria: "E-commerce simplificado",
    titulo: "O que o Concierge faz em cada etapa",
    texto: "Fecha a venda na conversa, do carrinho ao pagamento por Pix, e cuida do pós-venda.",
    categorias: site.visao.modalConcierge.categorias,
  },
};

/** Painel "Contato" do menu: mini formulário. */
export const contato = {
  label: "Contato",
  titulo: "Fale com a Iungo",
  texto:
    "Venda mais levando a oferta certa para o seu cliente, no momento certo e em todos os canais digitais.",
  /** Logos ao lado do formulário: os mesmos do painel Clientes (clientes.logos). */
  clientesTitulo: "Quem está com a gente",
  formTitulo: "Vamos começar",
  campos: {
    nome: "Nome*",
    sobrenome: "Sobrenome*",
    email: "E-mail corporativo*",
    empresa: "Empresa*",
    segmento: "Segmento*",
    cargo: "Cargo",
    pais: "Brasil (+55)",
    telefone: "Telefone*",
    origem: "Como conheceu a Iungo?*",
    mensagem: "Mensagem",
  },
  segmentos: ["Varejo", "Farmácia e drogaria", "Moda e calçados", "Supermercado", "Indústria", "Serviços", "Outro"],
  paises: ["Brasil (+55)", "Argentina (+54)", "Chile (+56)", "Colômbia (+57)", "México (+52)", "Portugal (+351)", "Estados Unidos (+1)", "Outro"],
  optin: "Sim, quero receber novidades, conteúdos e convites para eventos da Iungo.",
  privacidade: "Seus dados serão tratados com respeito e usados apenas para este contato.",
  enviar: "Enviar",
  enviando: "Enviando...",
  sucesso: "Mensagem enviada. Em breve entraremos em contato.",
  erro: "Não foi possível enviar agora. Tente novamente em instantes.",
  /** Para onde o formulário envia. /api/contato manda o e-mail com a configuração das variáveis de ambiente (.env.example). */
  destino: "/api/contato",
};

/** Painel "Clientes" do menu: logos autorizados. Só entram aqui clientes com autorização. */
export const clientes = {
  label: "Clientes",
  titulo: "Clientes",
  texto: "Empresas que vendem com a Iungo.",
  /** Logos autorizados, na ordem de exibição. src em /public/media/clientes/ (PNG recortado, fundo transparente).
   *  proporcao = largura / altura do PNG: o tamanho de cada logo é calculado para todos terem o mesmo peso visual. */
  logos: [
    { nome: "Maria Filó", src: "/media/clientes/maria-filo.png", proporcao: 6.17 },
    { nome: "Animale", src: "/media/clientes/animale.png", proporcao: 3.64 },
    { nome: "Renner", src: "/media/clientes/renner.png", proporcao: 5.48 },
    { nome: "Fábula", src: "/media/clientes/fabula.png", proporcao: 1.54 },
    { nome: "Farm", src: "/media/clientes/farm.png", proporcao: 0.89 },
    { nome: "Camicado", src: "/media/clientes/camicado.png", proporcao: 4.44 },
    { nome: "Off Premium", src: "/media/clientes/off-premium.png", proporcao: 13.04 },
    { nome: "Cris Barros", src: "/media/clientes/cris-barros.png", proporcao: 13.06 },
    { nome: "Orthocrin", src: "/media/clientes/orthocrin.png", proporcao: 4.2 }, // PNG 2.09; valor maior para o logo (símbolo + assinatura) não ficar pequeno ao lado dos outros
  ] as { nome: string; src: string; proporcao: number }[],
  /** Quantos espaços reservados mostrar enquanto não houver logos (só para aprovar o layout). */
  reservados: 12,
};

/** Painel "Quem Somos" do menu (abre como o da Suite, sem seção própria). */
export const quemSomos = {
  label: "Quem Somos",
  titulo: "Quem somos",
  /** Imagem do painel: no desktop ocupa o espaço abaixo de "Quem somos"; no celular vem primeiro. */
  imagem: { src: "/media/quem-somos-icones.webp", alt: "Ícones de vidro dos produtos da Iungo Omni Suite" },
  /** O primeiro parágrafo aparece em destaque; os demais em texto corrido logo abaixo. */
  paragrafos: [
    "A Iungo é uma empresa de inteligência artificial que potencializa vendas por meio da hiperpersonalização em todos os canais digitais.",
  ],
  comoFazemos: {
    titulo: "Nossa missão",
    texto: "Potencializar as vendas de produtos e serviços dos nossos clientes, construindo com cada consumidor um relacionamento personalizado, em todos os canais digitais.",
  },
  aondeQueremos: {
    titulo: "Nossa visão",
    texto: "Através dos nossos motores de inteligência artificial - Semântico, Comportamental e de Orquestração de Abordagem - ser a mais completa solução de impulsionamento de vendas omnichannel do mundo.",
  },
  crencas: {
    titulo: "Nossos valores",
    itens: [
      { nome: "Integridade", texto: "Agimos com ética, honestidade e transparência, mantendo a coerência entre o que pensamos, dizemos e fazemos." },
      { nome: "Persistência e comprometimento", texto: "Assumimos a responsabilidade pelo que combinamos e seguimos em frente, com determinação, até entregar o resultado combinado." },
      { nome: "Inovação", texto: "Pesquisamos, exploramos novas possibilidades e buscamos continuamente novos conhecimentos: para evoluir; desenvolver ideias e criar soluções inovadoras." },
    ],
  },
};

/**
 * Mega-menu "Suite" da barra de navegação.
 * Os links de produto apontam para âncoras da home até as páginas internas existirem.
 */
/** Ícones oficiais em PNG (vidro), em public/media/icones. Têm prioridade sobre os da biblioteca. */
export const iconesPng: Partial<Record<ProdutoId | "collect", string>> = {
  organizer: "/media/icones/organizer.png",
  collect: "/media/icones/collect.png",
  engagement: "/media/icones/engagement.png",
  hyper: "/media/icones/hyper.png",
  advisor: "/media/icones/advisor.png",
  concierge: "/media/icones/concierge.png",
};

/** Produto do menu que ainda não tem ficha completa em "produtos". */
export type ProdutoMenuExtra = { name: string; category: string; cor: string };

/** Painel "Demos" do menu: os seis produtos, como no painel da Iungo Omni Suite.
 * Os produtos com demonstração levam à seção deles na página /demos; os outros aparecem desativados. */
export const menuDemos = {
  label: "Demos",
  titulo: "Demos",
  texto: "Escolha um produto para ver a demonstração.",
  produtos: ["organizer", "collect", "engagement", "hyper", "advisor", "concierge"] as (ProdutoId | "collect")[],
  /** Link de cada produto que já tem demonstração. Produto fora desta lista fica desativado no menu. */
  links: {
    organizer: "/demos#organizer",
    collect: "/demos#collect",
    engagement: "/demos#engagement",
  } as Partial<Record<ProdutoId | "collect", string>>,
};

export const menuSuite = {
  label: "Iungo Omni Suite",
  suite: {
    titulo: "Iungo Omni Suite",
    missao: "Seis produtos que cobrem toda a conversa com o seu cliente, do catálogo ao fechamento, do atendimento ao pós-venda.",
    produtos: ["organizer", "collect", "engagement", "hyper", "advisor", "concierge"] as (ProdutoId | "collect")[],
  },
  /** Collect: categoria definida em 05/11/2026. */
  extras: {
    collect: { name: "Collect", category: "Coleta de dados de clientes. (CDP)", cor: "#5B6C7C" },
  } as Record<"collect", ProdutoMenuExtra>,
  /** Vídeo do painel da Suite: o mesmo da terceira seção da home. Só carrega e toca com o painel aberto. */
  video: { mp4: "/media/omni-suite.mp4", poster: "/media/omni-suite-poster.webp", legenda: "Vídeo Iungo Omni Suite" },
  canais: {
    titulo: "Canais que atendemos",
    itens: [
      { nome: "E-mail", icone: "email" },
      { nome: "SMS", icone: "sms" },
      { nome: "WhatsApp", icone: "whatsapp" },
      { nome: "AI Agents", icone: "ia" },
      { nome: "Mídias Sociais", icone: "social" },
    ] as { nome: string; icone: CanalIcone }[],
  },
};

export type CanalIcone = "web" | "email" | "busca" | "conversa" | "whatsapp" | "push" | "stories" | "app" | "sms" | "ia" | "social";


export const produtos: Record<ProdutoId, Produto> = {
  "organizer": {
    "id": "organizer",
    "name": "Organizer",
    "category": "Seu catálogo organizado por I.A",
    "type": "Iungo Omni Suite",
    "headline": "O dado entra sujo do fornecedor e sai pronto para vender: no site, no marketplace e na resposta da IA.",
    "prova": [
      {
        "v": "98,5%",
        "t": "do cadastro automatizado"
      },
      {
        "v": "6,49 mi",
        "t": "de SKUs processados"
      }
    ],
    "dor": "Cadastro manual lento e caro. Cada fornecedor e cada seller com o seu padrão. Produto sem atributo some da busca, do marketplace e das respostas das IAs.",
    "passos": [
      {
        "n": "01",
        "t": "Recebe a oferta como ela está",
        "d": "Planilha, PDF, XML de seller ou ERP, de catálogo próprio ou de sellers."
      },
      {
        "n": "02",
        "t": "Organiza e enriquece",
        "d": "Extrai e padroniza atributos, organiza a taxonomia, elimina duplicidade e valida as imagens."
      },
      {
        "n": "03",
        "t": "Publica pronto em cada canal",
        "d": "Site, marketplaces, Google e as respostas do Gemini e do ChatGPT."
      }
    ],
    "funcionalidades": [
      "Catálogo próprio e de sellers",
      "Registro único por produto",
      "Títulos, descrições e perguntas e respostas gerados",
      "Validação de imagem por visão computacional",
      "Publicação em VTEX, Shopify, Mercado Livre, Amazon e Walmart",
      "Feeds para a compra dentro do Gemini e do ChatGPT",
      "Nota de prontidão para ser recomendado pelas IAs",
      "Conector novo em cerca de uma semana"
    ],
    "diferenciais": [
      "Alimenta o Engagement com o produto certo na mensagem",
      "Dá ao Advisor a especificação para tirar a dúvida",
      "Entrega ao Concierge o catálogo da loja"
    ],
    "cta": "Organizar meu catálogo",
    "combinaCom": [
      {
        "name": "Engagement",
        "targetId": "engagement"
      },
      {
        "name": "Advisor",
        "targetId": "advisor"
      },
      {
        "name": "Concierge",
        "targetId": "concierge"
      }
    ],
    "grupo": "suite",
    "cor": "#1E9F67",
    "icone": "organizer",
    "iconeCor": "organizer-verde"
  },
  "engagement": {
    "id": "engagement",
    "name": "Engagement",
    "category": "Orquestração de abordagem de clientes.",
    "type": "Iungo Omni Suite",
    "headline": "A mensagem certa, no minuto em que o cliente dá o sinal, pelo canal em que ele responde.",
    "prova": [
      {
        "v": "R$ 3,8 mi",
        "t": "de receita incremental em 4 meses"
      },
      {
        "v": "+144%",
        "t": "de conversão"
      },
      {
        "v": "14,2x",
        "t": "de retorno em SMS"
      }
    ],
    "dor": "A régua dispara horas depois do abandono. A mesma mensagem vai para todo mundo. O cupom vai para quem já ia comprar. E ninguém sabe direito o que cada campanha vendeu.",
    "passos": [
      {
        "n": "01",
        "t": "Escuta o sinal",
        "d": "Abandonou, voltou, parou de comprar, o preço caiu, o item voltou."
      },
      {
        "n": "02",
        "t": "Decide quando e por qual canal",
        "d": "Para cada pessoa, no canal em que ela mais responde."
      },
      {
        "n": "03",
        "t": "Dispara, mede e mostra o resultado",
        "d": "Com a venda atribuída no Google Analytics do próprio cliente."
      }
    ],
    "funcionalidades": [
      "15 modelos de régua prontos para ligar",
      "Gestão de canais e campanhas num cockpit",
      "Visão 360 do cliente: dados, histórico, pedidos e preferências",
      "Estatísticas de venda por campanha e por canal",
      "Atribuição no Google Analytics, com grupo de controle"
    ],
    "canais": [
      "E-mail",
      "SMS",
      "WhatsApp",
      "Push",
      "Instagram",
      "TikTok",
      "Facebook"
    ],
    "diferenciais": [
      "O Hyper-Personalization monta a oferta de cada mensagem",
      "Quando o cliente responde, o Advisor ou o Concierge assume a conversa",
      "Começa pelas réguas de maior retorno"
    ],
    "cta": "Trazer o cliente de volta",
    "combinaCom": [
      {
        "name": "Hyper-Personalization",
        "targetId": "hyper"
      },
      {
        "name": "Advisor",
        "targetId": "advisor"
      },
      {
        "name": "Concierge",
        "targetId": "concierge"
      }
    ],
    "grupo": "suite",
    "cor": "#A72121",
    /* "engage" e "engage-vermelho" são os nomes do ícone na biblioteca @iungo-ui (não mudam); o site usa o PNG oficial */
    "icone": "engage",
    "iconeCor": "engage-vermelho"
  },
  "advisor": {
    "id": "advisor",
    "name": "Advisor",
    "category": "Atendimento e venda guiada por IA",
    "type": "Iungo Omni Suite",
    "headline": "Tira a dúvida em tempo real e chega no produto certo, no canal em que o cliente está.",
    "dor": "Filtro de site não responde pergunta. Cliente sem resposta vai embora. Central de atendimento cara para dúvida simples.",
    "passos": [
      {
        "n": "01",
        "t": "Entende a pergunta",
        "d": "Em linguagem natural, do jeito que o cliente escreve ou fala."
      },
      {
        "n": "02",
        "t": "Pergunta o que falta",
        "d": "Faz as perguntas que levam à escolha certa."
      },
      {
        "n": "03",
        "t": "Recomenda com o porquê",
        "d": "Compara pelo catálogo e passa para uma pessoa quando o cliente pede."
      }
    ],
    "funcionalidades": [
      "Atendimento por IA em tempo real",
      "URA inteligente: a IA atende a ligação",
      "Copiloto do vendedor no balcão e no televendas",
      "Recomendação com as regras de negócio da sua empresa",
      "Transbordo para humano com a conversa inteira"
    ],
    "canais": [
      "Site",
      "WhatsApp",
      "Instagram",
      "TikTok",
      "Telefone e URA",
      "Central de atendimento",
      "Televendas"
    ],
    "diferenciais": [
      "Lê o catálogo do Organizer",
      "Usa o Hyper-Personalization para sugerir",
      "Entrega o cliente decidido ao Concierge"
    ],
    "cta": "Responder na hora",
    "combinaCom": [
      {
        "name": "Organizer",
        "targetId": "organizer"
      },
      {
        "name": "Hyper-Personalization",
        "targetId": "hyper"
      },
      {
        "name": "Concierge",
        "targetId": "concierge"
      }
    ],
    "grupo": "suite",
    "cor": "#0078AA",
    "icone": "advisor",
    "iconeCor": "advisor-azul"
  },
  "concierge": {
    "id": "concierge",
    "name": "Concierge",
    "category": "Atendimento personalizado e fecha venda guiada por I.A",
    "type": "Iungo Omni Suite",
    "headline": "Do pedido ao pagamento, do frete ao tracking, numa conversa.",
    "dor": "O pequeno negócio não tem loja online nem equipe para montar uma. O grande já tem plataforma e não quer trocar. Os dois perdem venda quando o cliente precisa mudar de tela para comprar.",
    "passos": [
      {
        "n": "01",
        "t": "Recebe o cliente decidido",
        "d": "Venha ele do Advisor, de uma régua do Engagement ou do Gemini."
      },
      {
        "n": "02",
        "t": "Fecha o pedido",
        "d": "Com pagamento e cálculo de frete, na própria conversa."
      },
      {
        "n": "03",
        "t": "Acompanha até depois da entrega",
        "d": "Tracking, troca, estorno e avaliação da compra."
      }
    ],
    "funcionalidades": [
      "Pedido, pagamento, frete e tracking",
      "Venda pelo WhatsApp e pelo site",
      "Plug and play, tudo na nuvem, operado pelo celular",
      "Cada pedido chega por notificação",
      "Compra feita dentro do Gemini e do ChatGPT",
      "Integração com VTEX e e-commerce próprio",
      "Avaliação da compra, da entrega e do produto"
    ],
    "diferenciais": [
      "Do restaurante e da loja de bairro, no plug and play",
      "Ao varejista com VTEX, na integração",
      "Recebe o catálogo do Organizer e o cliente trazido de volta pelo Engagement"
    ],
    "cta": "Começar a vender",
    "combinaCom": [
      {
        "name": "Organizer",
        "targetId": "organizer"
      },
      {
        "name": "Advisor",
        "targetId": "advisor"
      },
      {
        "name": "Engagement",
        "targetId": "engagement"
      }
    ],
    "grupo": "suite",
    "cor": "#C84F04",
    "icone": "concierge",
    "iconeCor": "concierge-roxo"
  },
  "hyper": {
    "id": "hyper",
    "name": "Hyper-Personalization",
    "category": "Motor comportamental",
    "type": "Apoio",
    "headline": "Cada pessoa vê a sua vitrine, recebe a sua mensagem e a sua oferta.",
    "prova": [
      {
        "v": "~40x",
        "t": "de ROAS em e-mail com curadoria individual"
      }
    ],
    "dor": "A vitrine é igual para todo mundo. A recomendação ignora o que a pessoa acabou de mostrar que quer.",
    "passos": [
      {
        "n": "01",
        "t": "Recebe um sinal",
        "d": "O produto visto, o carrinho, a compra."
      },
      {
        "n": "02",
        "t": "Busca o que combina",
        "d": "O que vem junto, pelo comportamento real de compra."
      },
      {
        "n": "03",
        "t": "Entrega a oferta montada",
        "d": "Na vitrine, na busca e nas mensagens."
      }
    ],
    "destaque": {
      "tag": "Já tem uma ferramenta de engajamento?",
      "texto": "O Hyper-Personalization é vendido sozinho e entrega a oferta por API para a ferramenta que você já usa."
    },
    "funcionalidades": [
      "Propensão por visitante, inclusive anônimo",
      "Vetores de comportamento: quem comprou geladeira comprou fogão",
      "Similares e complementares",
      "Produto novo recomendado desde o primeiro dia",
      "Leitura do data lake do cliente",
      "Entrega por API"
    ],
    "diferenciais": [
      "Roda sobre o Behavior Engine",
      "Alimenta Organizer, Engagement e Advisor",
      "Personaliza o que você já tem"
    ],
    "cta": "Personalizar minha oferta",
    "combinaCom": [
      {
        "name": "Organizer",
        "targetId": "organizer"
      },
      {
        "name": "Engagement",
        "targetId": "engagement"
      },
      {
        "name": "Advisor",
        "targetId": "advisor"
      }
    ],
    "grupo": "apoio",
    "cor": "#3B37C0",
    "icone": "behavior",
    "iconeCor": "behavior-cinza"
  },
  "resolve": {
    "id": "resolve",
    "name": "Resolve",
    "category": "Service desk com IA",
    "type": "Apoio",
    "notaVisual": "Para o seu time interno",
    "headline": "O colaborador pergunta onde já trabalha e sai com o problema resolvido, sem abrir chamado.",
    "dor": "Senha bloqueada, acesso pendente, dúvida de política: o colaborador abre chamado, espera na fila e para de trabalhar.",
    "passos": [
      {
        "n": "01",
        "t": "Entende o pedido",
        "d": "No Teams, no Slack ou no portal do colaborador."
      },
      {
        "n": "02",
        "t": "Responde ou executa",
        "d": "Pela base de conhecimento, ou redefine senha e libera acesso."
      },
      {
        "n": "03",
        "t": "Escala com tudo pronto",
        "d": "Abre o chamado já classificado, com a conversa anexada."
      }
    ],
    "funcionalidades": [
      "Atendimento no Teams, no Slack e no portal",
      "Execução no sistema de chamados que a empresa já tem",
      "ServiceNow, Jira e GLPI",
      "Redefinição de senha e liberação de acesso",
      "Roteamento de incidentes e requisições"
    ],
    "diferenciais": [
      "Para grandes empresas",
      "Operação da Novigo por trás",
      "Sem trocar o sistema de chamados"
    ],
    "cta": "Falar sobre o Resolve",
    "combinaCom": [],
    "grupo": "apoio",
    "cor": "#C84F04",
    "icone": "resolve",
    "iconeCor": "resolve-laranja"
  },
  "tracker": {
    "id": "tracker",
    "name": "Tracker",
    "category": "Plataforma de IoT",
    "type": "Apoio",
    "notaVisual": "A camada física da operação",
    "headline": "Ativos, sensores e localização em tempo real.",
    "prova": [
      {
        "v": "70 mil+",
        "t": "ativos rastreados"
      }
    ],
    "dor": "Inventário que leva semanas. Produto perdido por temperatura. Equipamento que ninguém sabe onde está. Patrimônio que não bate com o ERP.",
    "passos": [
      {
        "n": "01",
        "t": "Etiquetas e sensores capturam",
        "d": "RFID, BLE, LoRa e GPS."
      },
      {
        "n": "02",
        "t": "A plataforma unifica",
        "d": "E concilia o patrimônio com o ERP."
      },
      {
        "n": "03",
        "t": "O alerta chega na hora",
        "d": "No momento do desvio, em segundos."
      }
    ],
    "funcionalidades": [
      "Inventário de ativos e estoque sem contagem manual",
      "Temperatura e umidade monitoradas",
      "Localização em tempo real",
      "Conciliação patrimonial com o ERP",
      "Alertas em segundos"
    ],
    "diferenciais": [
      "Varejo com muitas lojas",
      "Saúde, farma e centros de distribuição",
      "Indústria e logística"
    ],
    "diferenciaisLabel": "Para quem",
    "cta": "Falar sobre o Tracker",
    "combinaCom": [],
    "grupo": "apoio",
    "cor": "#B8860B",
    "icone": null,
    "iconeCor": null
  }
} as unknown as Record<ProdutoId, Produto>;

/**
 * Página /estatisticas. Números de uma operação de cliente, sem nomes de marcas nem de fornecedores
 * (cliente sem autorização para ser citado). Tudo em porcentagem, exceto o ROAS (em "x").
 * Fonte: planilha "IUNGO - VENDAS NOV-26_v1" (Dashboard e Faturamento Anual) e ajustes pedidos em J1.pptx
 * (ROAS de SMS / RCS "7 a 20x" e incremento de vendas ">5%"). Regra combinada: entre números diferentes, vale o maior.
 */
export const paginaEstatisticas = {
  eyebrow: "Estatísticas",
  titulo: "Resultados da Iungo em números",
  contexto: "Dados de uma operação de varejo de moda.",
  destaques: [
    { valor: "23%", texto: "das vendas do CRM vêm da Iungo" },
    { valor: "40x", texto: "ROAS de e-mail" },
    { valor: "7 a 20x", texto: "ROAS de SMS / RCS" },
    { valor: ">5%", texto: "de incremento de vendas" },
  ],
  crescimento: {
    eyebrow: "Crescimento",
    titulo: "A Iungo cresce",
    texto: "Vendas atribuídas à Iungo, comparadas ao mesmo período do ano anterior.",
    valor: "+301%",
    legenda: "em vendas sobre o mesmo período do ano anterior",
    grafico: {
      titulo: "Vendas da Iungo mês a mês, em índice (primeiro mês do ano = 100)",
      /** índice sobre o primeiro mês do ano; o último ponto é o mês atual, ainda parcial */
      pontos: [100, 68, 94, 64, 35, 45, 43, 55, 102, 157, 184],
      inicio: "Início do ano",
      fim: "Mês atual",
    },
  },
  participacao: {
    eyebrow: "Participação nas vendas do CRM",
    titulo: "Quanto das vendas do CRM vem da Iungo",
    valor: "23,21%",
  },
  roas: {
    titulo: {
      sigla: "ROAS",
      ingles: "Return on Advertising Spend",
      portugues: "Retorno sobre o Investimento em Publicidade",
    },
    texto: "Venda gerada para cada real investido no canal.",
    canais: [
      { canal: "E-mail", valor: "40x", legenda: "de retorno sobre o investimento" },
      { canal: "SMS / RCS", valor: "7 a 20x", legenda: "de retorno sobre o investimento" },
    ],
  },
  fonte: "Fonte: dados de vendas da operação.",
};

/** Página /privacidade. Rascunho baseado na LGPD e no que o site coleta hoje (só o formulário de contato; sem cookies).
 *  Trechos entre colchetes [ ] precisam ser preenchidos pelo jurídico antes de publicar: aparecem destacados na página. */
export type BlocoTexto = { p: string } | { lista: string[] };
export const paginaPrivacidade = {
  eyebrow: "Privacidade",
  titulo: "Política de Privacidade",
  intro:
    "Esta política explica como a Iungo trata os dados pessoais de quem visita o site e entra em contato pelo formulário. Ela segue a Lei Geral de Proteção de Dados Pessoais (Lei nº 13.709/2018, LGPD).",
  atualizacao: "Última atualização: 30 de novembro de 2026",
  sumarioTitulo: "Nesta página",
  secoes: [
    {
      id: "responsavel",
      titulo: "Quem é o responsável pelos seus dados",
      blocos: [
        { p: "O site é mantido pela Iungo Intelligence, empresa do Grupo Novigo. A controladora dos dados pessoais tratados no site é a Novigo Tecnologia da Informação S.A., inscrita no CNPJ sob o nº 41.512.775/0001-23, com sede na Av. Brigadeiro Faria Lima, 1234, conjunto 111, Jardim Paulistano, São Paulo (SP), CEP 01451‑913." },
      ],
    },
    {
      id: "dados",
      titulo: "Quais dados coletamos",
      blocos: [
        { p: "Coletamos apenas os dados que você informa no formulário de contato:" },
        { lista: [
          "Nome e sobrenome",
          "E-mail corporativo",
          "Empresa, segmento e cargo",
          "País e telefone",
          "Como você conheceu a Iungo",
          "Mensagem, se você escrever uma",
          "Sua escolha de receber ou não novidades, conteúdos e convites para eventos",
        ] },
        { p: "Ao navegar, o provedor de hospedagem do site registra dados técnicos de acesso, como endereço IP, data e hora, navegador e página visitada. Esses registros servem para manter o site seguro e funcionando." },
      ],
    },
    {
      id: "finalidades",
      titulo: "Para que usamos os dados",
      blocos: [
        { lista: [
          "Responder ao seu contato e apresentar as soluções da Iungo, como procedimento preliminar a um possível contrato (art. 7º, V, da LGPD).",
          "Enviar novidades, conteúdos e convites para eventos, só se você marcar essa opção no formulário (consentimento, art. 7º, I). Você pode retirar o consentimento quando quiser.",
          "Manter a segurança do site e prevenir fraudes (legítimo interesse, art. 7º, IX).",
          "Cumprir obrigações legais e regulatórias (art. 7º, II).",
        ] },
        { p: "Não vendemos seus dados pessoais." },
      ],
    },
    {
      id: "cookies",
      titulo: "Cookies",
      blocos: [
        { p: "O site não usa cookies de publicidade nem de estatísticas de navegação. Se isso mudar, esta política será atualizada e você poderá escolher quais cookies aceitar em \"Gerenciar consentimento\", no rodapé." },
      ],
    },
    {
      id: "compartilhamento",
      titulo: "Com quem compartilhamos",
      blocos: [
        { p: "Os dados podem ser compartilhados apenas com:" },
        { lista: [
          "Empresas do Grupo Novigo, para responder ao seu contato.",
          "Fornecedores que nos ajudam a operar o site e o atendimento, como hospedagem, e-mail e gestão de contatos. Eles tratam os dados conforme as nossas instruções.",
          "Autoridades públicas, quando a lei exigir.",
        ] },
      ],
    },
    {
      id: "transferencia",
      titulo: "Transferência para fora do Brasil",
      blocos: [
        { p: "Alguns fornecedores de tecnologia podem armazenar dados em servidores fora do Brasil. Nesses casos, a transferência segue as regras da LGPD (art. 33), com garantias de proteção adequadas." },
      ],
    },
    {
      id: "retencao",
      titulo: "Por quanto tempo guardamos",
      blocos: [
        { p: "Guardamos os dados pelo tempo necessário para responder ao contato e manter a relação comercial. Os dados usados para o envio de novidades ficam guardados enquanto o seu consentimento valer. Depois disso, eles são apagados ou anonimizados, salvo quando a lei exigir que sejam mantidos." },
      ],
    },
    {
      id: "seguranca",
      titulo: "Como protegemos os dados",
      blocos: [
        { p: "Usamos medidas técnicas e administrativas para proteger os dados, como conexão criptografada (HTTPS) e acesso restrito às pessoas que precisam deles para trabalhar." },
      ],
    },
    {
      id: "direitos",
      titulo: "Seus direitos",
      blocos: [
        { p: "Pela LGPD, você pode pedir a qualquer momento:" },
        { lista: [
          "Confirmação de que tratamos seus dados e acesso a eles",
          "Correção de dados incompletos, inexatos ou desatualizados",
          "Anonimização, bloqueio ou eliminação de dados desnecessários, excessivos ou tratados em desconformidade com a lei",
          "Portabilidade dos dados a outro fornecedor",
          "Eliminação dos dados tratados com base no seu consentimento",
          "Informação sobre com quem compartilhamos seus dados",
          "Revogação do consentimento",
        ] },
        { p: "Para fazer um pedido, escreva para [e-mail a preencher]. Você também pode apresentar reclamação à Autoridade Nacional de Proteção de Dados (ANPD)." },
      ],
    },
    {
      id: "encarregado",
      titulo: "Encarregado pelo tratamento de dados",
      blocos: [
        { p: "O encarregado (DPO) é [nome a preencher], que pode ser contatado pelo e-mail [e-mail a preencher]." },
      ],
    },
    {
      id: "menores",
      titulo: "Crianças e adolescentes",
      blocos: [
        { p: "O site é voltado a empresas e profissionais. Não coletamos de propósito dados de menores de 18 anos." },
      ],
    },
    {
      id: "mudancas",
      titulo: "Mudanças nesta política",
      blocos: [
        { p: "Podemos atualizar esta política. A data da última atualização fica no topo desta página." },
      ],
    },
  ] as { id: string; titulo: string; blocos: BlocoTexto[] }[],
};

/** Página /termos-de-uso. Rascunho para revisão do jurídico; trechos entre colchetes [ ] aparecem destacados até serem preenchidos. */
export const paginaTermos = {
  eyebrow: "Termos",
  titulo: "Termos de Uso",
  intro:
    "Estes termos explicam as regras para usar o site e os serviços da Iungo. Ao acessar o site ou usar nossos serviços, você aceita estes termos, em seu nome ou em nome da empresa que representa. Se não concordar, não use o site.",
  atualizacao: "Última atualização: 2 de dezembro de 2026",
  sumarioTitulo: "Nesta página",
  secoes: [
    {
      id: "quem-somos",
      titulo: "Quem mantém o site",
      blocos: [
        { p: "O site é mantido pela Iungo Intelligence, empresa do Grupo Novigo, e operado pela Novigo Tecnologia da Informação S.A., inscrita no CNPJ sob o nº 41.512.775/0001-23, com sede na Av. Brigadeiro Faria Lima, 1234, conjunto 111, Jardim Paulistano, São Paulo (SP), CEP 01451‑913." },
      ],
    },
    {
      id: "idade",
      titulo: "Idade mínima",
      blocos: [
        { p: "Para usar o site e os serviços da Iungo, você precisa ter pelo menos 18 anos. Ao usar o site e aceitar estes termos, você declara que tem 18 anos ou mais." },
      ],
    },
    {
      id: "cookies",
      titulo: "Cookies",
      blocos: [
        { p: "O site usa cookies. Ao navegar, você concorda com o uso de cookies conforme a nossa Política de Privacidade. Você pode ajustar suas preferências a qualquer momento em Gerenciar consentimento, no rodapé do site." },
      ],
    },
    {
      id: "o-que-oferece",
      titulo: "O que o site oferece",
      blocos: [
        { p: "O site apresenta a Iungo, a Iungo Omni Suite e seus produtos, com conteúdos informativos, educativos e de marketing, e permite que você entre em contato com a nossa equipe." },
        { p: "A contratação e o uso da Iungo Omni Suite seguem um contrato próprio, assinado com cada cliente. Estes termos não substituem esse contrato. A área de login é exclusiva para clientes e segue as regras do contrato de cada um." },
      ],
    },
    {
      id: "uso",
      titulo: "Como você pode usar o site",
      blocos: [
        { p: "Ao usar o site, você se compromete a:" },
        { lista: [
          "Não usar o site de forma que possa danificá-lo ou prejudicar o acesso de outras pessoas.",
          "Não usar o site para atividades ilegais, fraudulentas ou que causem dano à Iungo ou a terceiros.",
          "Não usar o site para copiar, armazenar, hospedar, enviar, publicar ou distribuir vírus, spyware, keyloggers, cavalos de Troia ou qualquer outro software malicioso.",
          "Não tentar acessar áreas restritas, sistemas ou dados sem autorização.",
          "Não copiar o conteúdo do site de forma automatizada sem autorização.",
          "Informar dados verdadeiros no formulário de contato.",
        ] },
      ],
    },
    {
      id: "propriedade",
      titulo: "Propriedade intelectual",
      blocos: [
        { p: "Todo o conteúdo publicado no site pertence à Iungo e ao Grupo Novigo, esteja ou não disponível para uso público nestes termos. Isso inclui textos, imagens, vídeos, ícones, marcas, logotipos, documentos, webinars e estudos de caso." },
        { p: "Você pode baixar, ver, copiar e imprimir esses materiais apenas para uso pessoal e não comercial, sem modificá-los nem comercializá-los. Qualquer outro uso, total ou parcial, depende de autorização por escrito da Iungo. Você pode compartilhar links para o site livremente." },
        { p: "As marcas de clientes exibidas no site pertencem às empresas donas delas e aparecem com autorização." },
      ],
    },
    {
      id: "informacoes",
      titulo: "Informações e resultados",
      blocos: [
        { p: "Os números e resultados mostrados no site vêm de operações de clientes e servem como referência. Os resultados de cada empresa dependem da sua própria operação e não são garantidos." },
        { p: "Mantemos as informações do site atualizadas, mas elas podem mudar sem aviso." },
      ],
    },
    {
      id: "senhas",
      titulo: "Senhas e segurança da conta",
      blocos: [
        { p: "Você é o único responsável por manter em sigilo as senhas que recebe para acessar o site e os serviços da Iungo, e por todas as atividades feitas com elas." },
        { p: "Se perceber qualquer uso não autorizado ou suspeito das suas senhas, avise a Iungo imediatamente pelo [e-mail a preencher]." },
      ],
    },
    {
      id: "encerramento",
      titulo: "Encerramento do acesso",
      blocos: [
        { p: "Estes termos valem enquanto você usar o site. Se houver violação destes termos, a Iungo pode, a qualquer momento e a seu critério, suspender ou encerrar o seu acesso ao site e aos serviços acessados por ele, incluindo a sua conta." },
        { p: "Com o encerramento, o acesso termina imediatamente. O conteúdo ligado à sua conta pode ser excluído das nossas bases, respeitando a Política de Privacidade e a lei." },
      ],
    },
    {
      id: "links",
      titulo: "Links para outros sites",
      blocos: [
        { p: "O site pode ter links que levam a sites de terceiros. Esses sites não estão sob o controle da Iungo, que não responde pelo conteúdo deles, pelos links que eles trazem nem pelas informações recebidas deles." },
      ],
    },
    {
      id: "disponibilidade",
      titulo: "Disponibilidade",
      blocos: [
        { p: "Trabalhamos para manter o site no ar, mas ele pode ficar indisponível por manutenção ou por motivos fora do nosso controle." },
      ],
    },
    {
      id: "responsabilidade",
      titulo: "Responsabilidade",
      blocos: [
        { p: "Na medida permitida pela lei, a Iungo não responde por danos decorrentes do uso do site ou da impossibilidade de usá-lo." },
      ],
    },
    {
      id: "privacidade",
      titulo: "Privacidade",
      blocos: [
        { p: "O tratamento dos seus dados pessoais segue a nossa Política de Privacidade, disponível no rodapé do site." },
      ],
    },
    {
      id: "mudancas",
      titulo: "Mudanças nestes termos",
      blocos: [
        { p: "Podemos atualizar estes termos a qualquer momento, sem aviso prévio. A data da última atualização fica no topo desta página, e recomendamos que você a consulte de tempos em tempos. Ao continuar usando o site depois de uma mudança, você concorda com a nova versão." },
      ],
    },
    {
      id: "lei",
      titulo: "Lei aplicável e foro",
      blocos: [
        { p: "Estes termos seguem as leis do Brasil. Fica eleito o foro da [Comarca de São Paulo (SP), a confirmar] para resolver qualquer questão relacionada a eles." },
      ],
    },
    {
      id: "contato",
      titulo: "Contato",
      blocos: [
        { p: "Dúvidas sobre estes termos podem ser enviadas para [e-mail a preencher]." },
      ],
    },
  ] as { id: string; titulo: string; blocos: BlocoTexto[] }[],
};

/** Página /seguranca. Versão enxuta: só o que é verdade hoje. A versão completa (plataforma) depende das respostas da equipe técnica.
 *  Trechos entre colchetes [ ] aparecem destacados até serem preenchidos. */
export const paginaSeguranca = {
  eyebrow: "Segurança",
  titulo: "Segurança",
  intro:
    "Esta página explica como protegemos as informações no site da Iungo e como você pode relatar um problema de segurança.",
  atualizacao: "Última atualização: 30 de novembro de 2026",
  sumarioTitulo: "Nesta página",
  secoes: [
    {
      id: "conexao",
      titulo: "Conexão protegida",
      blocos: [
        { p: "Todas as páginas do site usam conexão criptografada (HTTPS). Os dados que você envia pelo formulário de contato trafegam por essa conexão protegida." },
      ],
    },
    {
      id: "dados",
      titulo: "Dados coletados no site",
      blocos: [
        { p: "O site coleta apenas os dados do formulário de contato e não usa cookies de publicidade nem de estatísticas de navegação. O tratamento desses dados segue a nossa Política de Privacidade, disponível no rodapé do site." },
      ],
    },
    {
      id: "plataforma",
      titulo: "Segurança da Iungo Omni Suite",
      blocos: [
        { p: "As regras de segurança e de proteção de dados da Iungo Omni Suite são definidas no contrato com cada cliente. Para conhecer os detalhes, fale com a nossa equipe pelo formulário de contato." },
      ],
    },
    {
      id: "vulnerabilidade",
      titulo: "Como relatar uma vulnerabilidade",
      blocos: [
        { p: "Se você encontrar uma falha de segurança no site ou nos produtos da Iungo, escreva para [e-mail a preencher] com:" },
        { lista: [
          "Uma descrição da falha e de onde ela aparece",
          "Os passos para reproduzir o problema",
          "Seu contato, se quiser receber retorno",
        ] },
        { p: "Pedimos que você não explore a falha além do necessário para demonstrá-la, não acesse nem altere dados de outras pessoas e não divulgue o problema antes de termos a chance de corrigi-lo." },
      ],
    },
  ] as { id: string; titulo: string; blocos: BlocoTexto[] }[],
};

/** Página /legal (Informações Legais). Dados da empresa conforme o cartão CNPJ. Trechos entre colchetes [ ] aparecem destacados. */
export const paginaLegal = {
  eyebrow: "Legal",
  titulo: "Informações Legais",
  intro: "Dados da empresa responsável pelo site da Iungo e informações sobre marcas e documentos legais.",
  atualizacao: "Última atualização: 30 de novembro de 2026",
  sumarioTitulo: "Nesta página",
  secoes: [
    {
      id: "empresa",
      titulo: "Empresa responsável",
      blocos: [
        { lista: [
          "Razão social: Novigo Tecnologia da Informação S.A.",
          "CNPJ: 41.512.775/0001-23",
          "Endereço: Av. Brigadeiro Faria Lima, 1234, conjunto 111, Jardim Paulistano, São Paulo (SP), CEP 01451‑913",
          "Marca: Iungo Intelligence, empresa do Grupo Novigo",
        ] },
      ],
    },
    {
      id: "contato",
      titulo: "Contato",
      blocos: [
        { p: "Para assuntos legais, escreva para [e-mail a preencher]. Para falar com a nossa equipe comercial, use o formulário de contato do site." },
      ],
    },
    {
      id: "marcas",
      titulo: "Marcas",
      blocos: [
        { p: "Iungo, Iungo Intelligence, Iungo Omni Suite e os nomes dos produtos Organizer, Collect, Hyper-Personalization, Engagement, Advisor e Concierge são marcas usadas pela Iungo." },
        { p: "As marcas de clientes exibidas no site pertencem às empresas donas delas e aparecem com autorização." },
      ],
    },
    {
      id: "documentos",
      titulo: "Documentos legais",
      blocos: [
        { p: "O uso do site e o tratamento de dados pessoais seguem estes documentos, disponíveis no rodapé do site:" },
        { lista: ["Política de Privacidade", "Termos de Uso", "Segurança"] },
      ],
    },
  ] as { id: string; titulo: string; blocos: BlocoTexto[] }[],
};

/** Janela "Gerenciar consentimento" (link no rodapé). Hoje o site não usa cookies: a janela informa isso e
 *  explica como retirar o consentimento para comunicações. Se o site passar a usar cookies, as categorias viram opções. */
export const consentimentoModal = {
  titulo: "Gerenciar consentimento",
  texto:
    "O site da Iungo não usa cookies de publicidade nem de estatísticas de navegação. Por isso, não há cookies para você aceitar ou recusar.",
  categorias: [
    { nome: "Necessários", texto: "O site não grava cookies nem outros dados no seu navegador.", status: "Não usados" },
    { nome: "Estatísticas", texto: "Medem como as pessoas usam o site.", status: "Não usados" },
    { nome: "Publicidade", texto: "Mostram anúncios com base na sua navegação.", status: "Não usados" },
  ],
  comunicacoes: {
    titulo: "Comunicações da Iungo",
    texto:
      "Se você aceitou receber novidades, conteúdos e convites no formulário de contato, pode retirar o consentimento quando quiser escrevendo para [e-mail a preencher].",
  },
  politica: { label: "Ler a Política de Privacidade", href: "/privacidade" },
  fechar: "Fechar",
};
