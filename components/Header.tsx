"use client";

import { useEffect, useRef, useState } from "react";
import { site, menuSuite, menuDemos, produtos, quemSomos, contato, clientes, type CanalIcone } from "@/content/site";
import { ContatoForm } from "./ContatoForm";
import { ProductIcon } from "./ProductIcon";
import { Wordmark } from "./Wordmark";
import styles from "./Header.module.css";

/**
 * Barra de menu fixa com o mega-menu da Suite.
 * Desktop: o painel abre ao passar o mouse ou clicar no título e fecha só com clique fora, no título ou Esc.
 * Celular (< 1024px): menu em gaveta, com a Suite em acordeão.
 */
export function Header() {
  const [painel, setPainel] = useState<Painel>(null);
  const aberto = painel === "suite";
  const abertoSobre = painel === "sobre";
  const abertoContato = painel === "contato";
  const abertoClientes = painel === "clientes";
  const abertoDemos = painel === "demos";
  const [gaveta, setGaveta] = useState(false);
  const [rolou, setRolou] = useState(false);
  // o navegador só deixa o vídeo começar sozinho se estiver mudo; o botão liga o som
  const [mudo, setMudo] = useState(true);
  const videoMenuRef = useRef<HTMLVideoElement>(null);
  const [tocando, setTocando] = useState(false);

  // "Conhecer a Iungo Omni Suite": toca o vídeo do painel com som; clicando de novo, pausa
  const tocarVideoMenu = () => {
    const v = videoMenuRef.current;
    if (!v) return;
    if (v.paused) {
      v.muted = false;
      setMudo(false);
      v.play().catch(() => {});
    } else {
      v.pause();
    }
  };
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => setRolou(window.scrollY > 8);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setPainel(null);
        setGaveta(false);
      }
    };
    // fecha o painel com qualquer clique fora do cartão do painel (inclusive na faixa do menu e nas margens ao redor);
    // o clique na palavra do menu é tratado pelo próprio botão (alternar)
    const onClick = (e: MouseEvent) => {
      const alvo = e.target as HTMLElement;
      if (alvo.closest(`.${styles.megaInner}`)) return;
      if (alvo.closest(`.${styles.navItem}`)) return;
      if (alvo.closest(LINKS_PAINEL)) return;
      setPainel(null);
    };
    // links para #contato, #quem-somos e #clientes (ex.: "Falar com a Iungo" na Hero, links do rodapé) abrem o painel do menu
    const onLink = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest(LINKS_PAINEL);
      if (!a) return;
      e.preventDefault();
      if (window.matchMedia("(max-width: 1023px)").matches) {
        setGaveta(true);
      } else {
        window.scrollTo({ top: 0, behavior: "smooth" });
        abertoEm.current = Date.now();
        setPainel(PAINEL_DO_LINK[a.getAttribute("href") ?? ""] ?? "contato");
      }
    };
    document.addEventListener("click", onLink);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("keydown", onKey);
    document.addEventListener("click", onClick);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("click", onClick);
      document.removeEventListener("click", onLink);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = gaveta ? "hidden" : "";
  }, [gaveta]);

  useEffect(() => {
    if (!aberto) {
      setMudo(true);
      setTocando(false);
    }
  }, [aberto]);

  // O painel abre ao passar o mouse no título e só fecha com clique fora, clique no título ou Esc.
  const abertoEm = useRef(0);
  const abrirPainel = (qual: Exclude<Painel, null>) => {
    setPainel((v) => {
      if (v !== qual) abertoEm.current = Date.now();
      return qual;
    });
  };
  const abrir = () => abrirPainel("suite");
  const abrirSobre = () => abrirPainel("sobre");
  const abrirContato = () => abrirPainel("contato");
  const abrirClientes = () => abrirPainel("clientes");
  // clique no título: fecha se já estava aberto; ignora o clique logo após o hover ter aberto
  const alternar = (qual: Exclude<Painel, null>) => {
    if (Date.now() - abertoEm.current < 500) return;
    setPainel((v) => (v === qual ? null : qual));
    abertoEm.current = 0;
  };
  const fecharTudo = () => {
    setPainel(null);
    setGaveta(false);
  };

  return (
    <header
      ref={headerRef}
      className={`${styles.header} ${rolou || painel ? styles.solid : ""}`}
    >
      <div className={styles.inner}>
        <a href="/" className={styles.brand} aria-label="Iungo, início" onClick={fecharTudo}>
          <Wordmark />
        </a>

        <nav className={styles.nav} aria-label="Principal">
          <div className={styles.navItem} onMouseEnter={abrirSobre}>
            <button
              type="button"
              className={`${styles.navLink} ${abertoSobre ? styles.navLinkAtivo : ""}`}
              aria-expanded={abertoSobre}
              aria-controls="mega-sobre"
              onClick={() => alternar("sobre")}
            >
              {quemSomos.label}
              <Chevron aberto={abertoSobre} />
            </button>
          </div>
          <div className={styles.navItem} onMouseEnter={abrir}>
            <button
              type="button"
              className={`${styles.navLink} ${aberto ? styles.navLinkAtivo : ""}`}
              aria-expanded={aberto}
              aria-controls="mega-suite"
              onClick={() => alternar("suite")}
            >
              {menuSuite.label}
              <Chevron aberto={aberto} />
            </button>
          </div>
          <div className={styles.navItem} onMouseEnter={abrirClientes}>
            <button
              type="button"
              className={`${styles.navLink} ${abertoClientes ? styles.navLinkAtivo : ""}`}
              aria-expanded={abertoClientes}
              aria-controls="mega-clientes"
              onClick={() => alternar("clientes")}
            >
              {clientes.label}
              <Chevron aberto={abertoClientes} />
            </button>
          </div>
          <div className={styles.navItem} onMouseEnter={() => abrirPainel("demos")}>
            <button
              type="button"
              className={`${styles.navLink} ${abertoDemos ? styles.navLinkAtivo : ""}`}
              aria-expanded={abertoDemos}
              aria-controls="mega-demos"
              onClick={() => alternar("demos")}
            >
              {menuDemos.label}
              <Chevron aberto={abertoDemos} />
            </button>
          </div>
          {site.nav.map((item) => (
            <a key={item.href} href={item.href} className={styles.navLink}>
              {item.label}
            </a>
          ))}
          <div className={styles.navItem} onMouseEnter={abrirContato}>
            <button
              type="button"
              className={`${styles.navLink} ${abertoContato ? styles.navLinkAtivo : ""}`}
              aria-expanded={abertoContato}
              aria-controls="mega-contato"
              onClick={() => alternar("contato")}
            >
              {contato.label}
              <Chevron aberto={abertoContato} />
            </button>
          </div>
        </nav>

        <a href={site.ctaNav.href} className={styles.cta}>
          {site.ctaNav.label}
        </a>

        <button
          type="button"
          className={styles.burger}
          aria-label={gaveta ? "Fechar menu" : "Abrir menu"}
          aria-expanded={gaveta}
          onClick={() => setGaveta((v) => !v)}
        >
          <span className={gaveta ? styles.burgerX : ""} />
        </button>
      </div>

      {/* Mega-menu (desktop) */}
      <div
        id="mega-suite"
        className={`${styles.mega} ${aberto ? styles.megaAberto : ""}`}
       
        aria-hidden={!aberto}
      >
        <div className={styles.megaInner}>
          <div className={styles.colSuite}>
            <p className={`${styles.colTitulo} ${styles.tituloAzul}`}>{menuSuite.suite.titulo}</p>
            <p className={styles.missao}>{menuSuite.suite.missao}</p>
            <div className={styles.produtos}>
              {menuSuite.suite.produtos.map((id) => {
                const p = id === "collect" ? menuSuite.extras.collect : produtos[id];
                return (
                  <a key={id} href={rotaProduto(id)} className={styles.produto} style={{ "--c": p.cor } as React.CSSProperties} onClick={fecharTudo} tabIndex={aberto ? 0 : -1}>
                    <ProductIcon produto={id} size={44} />
                    <span className={styles.produtoTxt}>
                      <b>{p.name}</b>
                      {p.category && <span>{p.category}</span>}
                    </span>
                    <Seta />
                  </a>
                );
              })}
            </div>
            <div className={styles.suiteRodape}>
              {/* o vídeo ao lado só começa por este botão, já com som */}
              <button type="button" className={styles.conhecer} onClick={tocarVideoMenu} tabIndex={aberto ? 0 : -1}>
                Conhecer a Iungo Omni Suite
                {tocando ? (
                  <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden><path d="M5 3.5v9M11 3.5v9" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>
                ) : (
                  <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden><path d="M5 3.2v9.6L12.6 8z" fill="currentColor" /></svg>
                )}
              </button>
            </div>
          </div>

          <div className={styles.colLista}>
            <p className={`${styles.colTitulo} ${styles.tituloAzul}`}>{menuSuite.canais.titulo}</p>
            <ul className={styles.canais}>
              {menuSuite.canais.itens.map((c) => (
                <li key={c.nome}>
                  <CanalSvg icone={c.icone} />
                  <span>{c.nome}</span>
                </li>
              ))}
            </ul>
            {/* vídeo da Iungo Omni Suite: só carrega e toca com o painel aberto */}
            <div className={styles.videoMenu}>
              {menuSuite.video.mp4 ? (
                aberto ? (
                  <>
                    <video
                      ref={videoMenuRef}
                      src={menuSuite.video.mp4}
                      poster={menuSuite.video.poster || undefined}
                      muted
                      playsInline
                      loop
                      preload="metadata"
                      aria-label={menuSuite.video.legenda}
                      onPlay={() => setTocando(true)}
                      onPause={() => setTocando(false)}
                      onClick={(e) => {
                        const v = e.currentTarget;
                        if (v.paused) v.play().catch(() => {});
                        else v.pause();
                      }}
                    />
                    <button
                      type="button"
                      className={styles.som}
                      onClick={() => {
                        const v = videoMenuRef.current;
                        if (!v) return;
                        v.muted = !v.muted;
                        setMudo(v.muted);
                        v.play().catch(() => {});
                      }}
                      aria-label={mudo ? "Ativar som" : "Desativar som"}
                    >
                      <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M3 7v4h3l4 3V4L6 7z" fill="currentColor" />
                        {mudo ? <path d="M13 7l4 4M17 7l-4 4" /> : <path d="M12.5 6.5a3.5 3.5 0 0 1 0 5M14.5 4.5a6.4 6.4 0 0 1 0 9" />}
                      </svg>
                    </button>
                  </>
                ) : (
                  <img src={menuSuite.video.poster} alt="" />
                )
              ) : (
                <span className={styles.videoVazio} aria-hidden>
                  <svg width="28" height="28" viewBox="0 0 18 18"><circle cx="9" cy="9" r="8.2" fill="none" stroke="currentColor" strokeWidth="1.2" /><path d="M7.4 5.9v6.2L12.2 9z" fill="currentColor" /></svg>
                </span>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Painel Quem Somos (desktop) */}
      <div
        id="mega-sobre"
        className={`${styles.mega} ${abertoSobre ? styles.megaAberto : ""}`}
       
        aria-hidden={!abertoSobre}
      >
        <div className={`${styles.megaInner} ${styles.sobreInner}`}>
          <QuemSomosConteudo />
        </div>
      </div>

      {/* Painel Clientes (desktop) */}
      <div
        id="mega-clientes"
        className={`${styles.mega} ${abertoClientes ? styles.megaAberto : ""}`}
        aria-hidden={!abertoClientes}
      >
        <div className={`${styles.megaInner} ${styles.clientesInner}`}>
          <ClientesConteudo />
        </div>
      </div>

      {/* Painel Demos (desktop): os seis produtos, como no painel da Iungo Omni Suite */}
      <div
        id="mega-demos"
        className={`${styles.mega} ${abertoDemos ? styles.megaAberto : ""}`}
        aria-hidden={!abertoDemos}
      >
        <div className={`${styles.megaInner} ${styles.clientesInner}`}>
          <div className={styles.clientesTopo}>
            <p className={`${styles.colTitulo} ${styles.tituloAzul}`}>{menuDemos.titulo}</p>
            <p className={styles.clientesTexto}>{menuDemos.texto}</p>
          </div>
          <div className={styles.demosGrade}>
            {menuDemos.produtos.map((id) => {
              const p = id === "collect" ? menuSuite.extras.collect : produtos[id];
              const href = menuDemos.links[id];
              const conteudo = (
                <span className={styles.produtoTxt}>
                  <b>{p.name}</b>
                  {p.category && <span>{p.category}</span>}
                </span>
              );
              // produto sem demonstração: card desativado, sem link
              if (!href) {
                return (
                  <div key={id} className={`${styles.produto} ${styles.produtoInativo}`} aria-disabled="true">
                    <ProductIcon produto={id} size={44} />
                    {conteudo}
                  </div>
                );
              }
              return (
                <a key={id} href={href} className={styles.produto} style={{ "--c": p.cor } as React.CSSProperties} onClick={fecharTudo} tabIndex={abertoDemos ? 0 : -1}>
                  <ProductIcon produto={id} size={44} />
                  {conteudo}
                  <Seta />
                </a>
              );
            })}
          </div>
        </div>
      </div>

      {/* Painel Contato (desktop) */}
      <div
        id="mega-contato"
        className={`${styles.mega} ${abertoContato ? styles.megaAberto : ""}`}
        aria-hidden={!abertoContato}
      >
        <div className={`${styles.megaInner} ${styles.contatoInner}`}>
          <div className={styles.contatoInfo}>
            <p className={styles.contatoTitulo}>{contato.titulo}</p>
            <p className={styles.contatoTexto}>{contato.texto}</p>
            <div className={styles.contatoClientes}>
              <p className={styles.contatoClientesTitulo}>{contato.clientesTitulo}</p>
              <ul>
                {clientes.logos.map((l) => (
                  <li key={l.nome}>
                    {/* mesma área para todos os logos, em tamanho pequeno */}
                    <img
                      src={l.src}
                      alt={l.nome}
                      loading="lazy"
                      draggable={false}
                      style={{ "--w": `${Math.round(Math.sqrt(900 * l.proporcao))}px` } as React.CSSProperties}
                    />
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <ContatoForm ativo={abertoContato} />
        </div>
      </div>

      {/* Gaveta (celular) */}
      <div className={`${styles.gaveta} ${gaveta ? styles.gavetaAberta : ""}`} aria-hidden={!gaveta}>
        <details className={styles.gavetaSuite}>
          <summary>
            {quemSomos.label} <Chevron aberto={false} />
          </summary>
          <div className={styles.gavetaSobre}>
            <QuemSomosConteudo />
          </div>
        </details>
        <details className={styles.gavetaSuite}>
          <summary>
            {menuSuite.label} <Chevron aberto={false} />
          </summary>
          <div className={styles.gavetaProdutos}>
            {menuSuite.suite.produtos.map((id) => {
              const p = id === "collect" ? menuSuite.extras.collect : produtos[id];
              return (
                <a key={id} href={rotaProduto(id)} onClick={fecharTudo}>
                  <ProductIcon produto={id} size={32} />
                  <span>
                    <b>{p.name}</b>
                    {p.category && <span>{p.category}</span>}
                  </span>
                </a>
              );
            })}
          </div>
        </details>
        <details className={styles.gavetaSuite}>
          <summary>
            {clientes.label} <Chevron aberto={false} />
          </summary>
          <div className={styles.gavetaClientes}>
            <ClientesConteudo />
          </div>
        </details>
        <details className={styles.gavetaSuite}>
          <summary>
            {menuDemos.label} <Chevron aberto={false} />
          </summary>
          <div className={styles.gavetaProdutos}>
            {menuDemos.produtos.map((id) => {
              const p = id === "collect" ? menuSuite.extras.collect : produtos[id];
              const href = menuDemos.links[id];
              const texto = (
                <span>
                  <b>{p.name}</b>
                  {p.category && <span>{p.category}</span>}
                </span>
              );
              // produto sem demonstração: item desativado, sem link
              if (!href) {
                return (
                  <div key={id} className={styles.gavetaInativo} aria-disabled="true">
                    <ProductIcon produto={id} size={32} />
                    {texto}
                  </div>
                );
              }
              return (
                <a key={id} href={href} onClick={fecharTudo}>
                  <ProductIcon produto={id} size={32} />
                  {texto}
                </a>
              );
            })}
          </div>
        </details>
        {site.nav.map((item) => (
          <a key={item.href} href={item.href} className={styles.gavetaLink} onClick={fecharTudo}>
            {item.label}
          </a>
        ))}
        <details className={styles.gavetaSuite}>
          <summary>
            {contato.label} <Chevron aberto={false} />
          </summary>
          <div className={styles.gavetaSobre}>
            <ContatoForm ativo={gaveta} />
          </div>
        </details>
        <a href={site.ctaNav.href} className={styles.gavetaCta} onClick={fecharTudo}>
          {site.ctaNav.label}
        </a>
      </div>
    </header>
  );
}

/** Produtos que já têm página própria; os demais continuam levando à seção da home. */
const paginasProduto: Record<string, string> = { organizer: "/organizer", collect: "/collect", engagement: "/engagement", hyper: "/hyper-personalization", advisor: "/advisor", concierge: "/concierge" };
const rotaProduto = (id: string) => paginasProduto[id] ?? "/#produtos";

type Painel = null | "suite" | "sobre" | "contato" | "clientes" | "demos";

/** Âncoras que abrem um painel do menu em vez de rolar a página. */
const PAINEL_DO_LINK: Record<string, Exclude<Painel, null>> = { "#contato": "contato", "#quem-somos": "sobre", "#clientes": "clientes", "#demos": "demos" };
const LINKS_PAINEL = Object.keys(PAINEL_DO_LINK).map((h) => `a[href="${h}"]`).join(", ");

/** Logos do painel Clientes, usado no desktop e na gaveta do celular. */
function ClientesConteudo() {
  const c = clientes;
  const vazios = c.logos.length ? 0 : c.reservados;
  return (
    <>
      <div className={styles.clientesTopo}>
        <p className={`${styles.colTitulo} ${styles.tituloAzul}`}>{c.titulo}</p>
        <p className={styles.clientesTexto}>{c.texto}</p>
      </div>
      <ul className={styles.clientesGrade}>
        {c.logos.map((l) => (
          <li key={l.nome} className={styles.clienteLogo}>
            {/* mesma área para todos: largura = raiz(área x proporção), limitada à altura máxima no CSS */}
            <img
              src={l.src}
              alt={l.nome}
              loading="lazy"
              draggable={false}
              style={{ "--w": `${Math.round(Math.sqrt(3600 * l.proporcao))}px` } as React.CSSProperties}
            />
          </li>
        ))}
        {Array.from({ length: vazios }, (_, i) => (
          <li key={`r${i}`} className={`${styles.clienteLogo} ${styles.clienteReservado}`} aria-hidden>
            Logo
          </li>
        ))}
      </ul>
    </>
  );
}

/** Texto do painel Quem Somos, usado no desktop e na gaveta do celular. */
function QuemSomosConteudo() {
  const q = quemSomos;
  // Cada coluna tem um bloco de cima e um de baixo; os blocos de baixo começam na mesma linha.
  return (
    <>
      {/* três colunas; cada bloco de texto fica num cartão de cantos arredondados, alinhado pelo topo */}
      <div className={styles.sobreCol}>
        <div className={styles.sobreBloco}>
          <p className={styles.colTitulo}>{q.titulo}</p>
          {q.paragrafos.map((t) => (
            <p key={t} className={styles.sobreTexto}>{t}</p>
          ))}
        </div>
      </div>
      <div className={styles.sobreCol}>
        <div className={styles.sobreBloco}>
          <p className={styles.colTitulo}>{q.comoFazemos.titulo}</p>
          <p className={styles.sobreMissao}>{q.comoFazemos.texto}</p>
        </div>
        <div className={styles.sobreBloco}>
          <p className={styles.colTitulo}>{q.aondeQueremos.titulo}</p>
          <p className={styles.sobreVisao}>{q.aondeQueremos.texto}</p>
        </div>
      </div>
      <div className={`${styles.sobreCol} ${styles.crencas}`}>
        <div className={styles.sobreBloco}>
          <p className={styles.colTitulo}>{q.crencas.titulo}</p>
          <ul>
            {q.crencas.itens.map((c) => (
              <li key={c.nome}>
                <b className={styles.valorNome}>{c.nome}</b>
                {c.texto}
              </li>
            ))}
          </ul>
        </div>
      </div>
      {/* imagem: último no código para não mudar a contagem das colunas no CSS; a posição vem do CSS */}
      <div className={styles.sobreImagem}>
        <img src={q.imagem.src} alt={q.imagem.alt} loading="lazy" draggable={false} />
      </div>
    </>
  );
}

function Chevron({ aberto }: { aberto: boolean }) {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden style={{ transition: "transform .2s", transform: aberto ? "rotate(180deg)" : "none" }}>
      <path d="M2.5 4.5 6 8l3.5-3.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Seta() {
  return (
    <svg className="seta" width="16" height="16" viewBox="0 0 16 16" aria-hidden>
      <path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const CANAL_PATHS: Record<CanalIcone, string> = {
  web: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Zm-9 9h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3Z",
  email: "M3.5 6h17v12h-17zM3.5 6.5l8.5 6.5 8.5-6.5",
  busca: "M10.5 4a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13ZM15.3 15.3 20 20",
  conversa: "M4 4h16v12H9l-5 4zM9 12V9M12 12V7M15 12v-2",
  whatsapp: "M12 3.5a8.5 8.5 0 0 0-7.3 12.8L3.5 20.5l4.3-1.1A8.5 8.5 0 1 0 12 3.5Zm-3 5c.3-.6.6-.6.9-.6h.5c.2 0 .4.1.5.4l.7 1.6c.1.2 0 .4-.1.6l-.5.6c-.1.1-.1.3 0 .5.6 1 1.4 1.8 2.5 2.3.2.1.4.1.5-.1l.6-.7c.2-.2.4-.2.6-.1l1.6.8c.2.1.3.3.3.5 0 .8-.6 1.7-1.6 1.8-1 .1-2.6-.4-4.3-2-1.7-1.6-2.4-3.3-2.2-4.6Z",
  push: "M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15L6 16ZM10 20.5a2 2 0 0 0 4 0",
  stories: "M4.5 3.5h15v17h-15zM4.5 16l4.5-4.5 4 4 2.5-2.5 4 4M15 8.5h.01",
  app: "M7 2.5h10v19H7zM11 18.5h2",
  sms: "M12 3.5a8.5 8.5 0 0 0-7.6 12.3L3.5 20.5l4.7-.9A8.5 8.5 0 1 0 12 3.5Z",
  ia: "M12 3l1.8 4.7L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8zM18.5 15l.9 2.1 2.1.9-2.1.9-.9 2.1-.9-2.1-2.1-.9 2.1-.9z",
  social: "M17 3.5a3 3 0 1 1 0 6 3 3 0 0 1 0-6ZM7 9a3 3 0 1 1 0 6 3 3 0 0 1 0-6ZM17 14.5a3 3 0 1 1 0 6 3 3 0 0 1 0-6ZM9.6 10.6l4.8-2.6M9.6 13.4l4.8 2.6",
};

function CanalSvg({ icone }: { icone: CanalIcone }) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d={CANAL_PATHS[icone]} />
    </svg>
  );
}
