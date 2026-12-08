"use client";

import { Fragment, useEffect, useRef, useState } from "react";
import { site, type ModalProduto } from "@/content/site";
import styles from "./Visao.module.css";
import { ProdutoModal } from "./ProdutoModal";

/**
 * Segunda seção. Abre com uma tela inteira: três motores (cartões) e as seis soluções (pílulas que destacam o card do produto).
 * Depois, no estilo "quadro técnico": título com brilho à esquerda e texto à direita;
 * abaixo, uma grade de cartões separados por linhas, cada um com rótulo, número,
 * a ilustração 3D e a frase que ela representa.
 */
export function Visao() {
  const v = site.visao;
  const m = v.motores;
  // pílula selecionada: o card do mesmo produto ganha destaque na cor dele
  const [selecionado, setSelecionado] = useState(m.inicial);
  // cards por produto, para a pílula rolar a página até o card certo
  const cardsRef = useRef<Record<string, HTMLLIElement | null>>({});
  const escolher = (produto: string) => {
    setSelecionado(produto);
    const card = cardsRef.current[produto];
    if (!card) return;
    const suave = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    card.scrollIntoView({ behavior: suave ? "smooth" : "auto", block: "center" });
  };
  const ref = useRef<HTMLElement>(null);
  const [visivel, setVisivel] = useState(false);
  // Modais de produto: abrem no card; fecham ao clicar no card de novo, fora do modal, no X ou com Esc.
  // Para um novo produto ganhar modal, basta incluir o conteúdo aqui.
  const modais: Record<string, ModalProduto> = {
    Organizer: v.modalOrganizer,
    Collect: v.modalCollect,
    "Hyper-Personalization": v.modalHyper,
    Engagement: v.modalEngagement,
    Advisor: v.modalAdvisor,
    Concierge: v.modalConcierge,
  };
  const [modalAberto, setModalAberto] = useState<string | null>(null);
  const modalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!modalAberto) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setModalAberto(null);
    const onClick = (e: MouseEvent) => {
      const alvo = e.target as Node;
      if (modalRef.current?.contains(alvo)) return; // clique dentro do modal não fecha
      if (cardsRef.current[modalAberto]?.contains(alvo)) return; // o próprio card alterna
      setModalAberto(null);
    };
    const html = document.documentElement;
    const overflowAntes = html.style.overflow;
    html.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    document.addEventListener("click", onClick);
    return () => {
      html.style.overflow = overflowAntes;
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("click", onClick);
    };
  }, [modalAberto]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setVisivel(true), { threshold: 0.15 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section ref={ref} className={`${styles.visao} ${visivel ? styles.on : ""}`} id="visao">
      <div className={styles.inner}>
        {/* tela inteira: título no topo, motores no meio, soluções embaixo */}
        <div className={styles.motores}>
          <div className={styles.motoresTopo}>
            <span className={styles.tag}>{m.tag}</span>
          </div>
          {/* título centralizado, no meio do espaço entre a etiqueta e os cartões */}
          <h2 className={styles.motoresTitulo}>{m.titulo}</h2>
          <ul className={styles.motoresCards}>
            {m.itens.map((it, k) => (
              <li key={it.nome} className={styles.motor} style={{ "--k": k } as React.CSSProperties}>
                {/* mesma identidade da Hero: traço de luz, letras que surgem do desfoque e texto palavra a palavra */}
                <div className={styles.motorBloco}>
                  <h3 className={styles.motorTitulo} aria-label={it.nome}>
                    <span aria-hidden>
                      {(() => {
                        let i = 0; // índice contínuo das letras, para o atraso da animação
                        return it.nome.split(" ").map((pal, p, todas) => (
                          <Fragment key={p}>
                            <span className={styles.motorPalavraTitulo}>
                              {[...pal].map((c) => (
                                <span key={i} className={styles.motorLetra} style={{ "--i": i++ } as React.CSSProperties}>{c}</span>
                              ))}
                            </span>
                            {p < todas.length - 1 ? " " : null}
                          </Fragment>
                        ));
                      })()}
                    </span>
                  </h3>
                  <p className={styles.motorTexto} aria-label={it.texto}>
                    <span aria-hidden>
                      {it.texto.split(" ").map((w, i, todas) => (
                        <Fragment key={i}>
                          <span className={styles.motorPalavra} style={{ "--w": i } as React.CSSProperties}>{w}</span>
                          {i < todas.length - 1 ? " " : null}
                        </Fragment>
                      ))}
                    </span>
                  </p>
                </div>
              </li>
            ))}
          </ul>
          <div className={styles.motoresRespiro} aria-hidden="true" />
          <div className={styles.solucoes}>
            <span className={styles.solucoesRotulo}>{m.rotuloSolucoes}</span>
            <div className={styles.pilulas}>
              {m.solucoes.map((sol) => (
                <button
                  key={sol.produto}
                  type="button"
                  className={`${styles.pilula} ${selecionado === sol.produto ? styles.pilulaOn : ""}`}
                  style={{ "--c": `var(--iu-${sol.produto.toLowerCase()})` } as React.CSSProperties}
                  aria-pressed={selecionado === sol.produto}
                  onClick={() => escolher(sol.produto)}
                >
                  <span className={styles.pilulaCor} aria-hidden="true" />
                  {sol.nome}
                </button>
              ))}
            </div>
          </div>
        </div>

        <header className={styles.topo}>
          <h2 className={styles.titulo}>{v.titulo}</h2>
          <p className={styles.texto}>{v.texto}</p>
        </header>

        <ol className={styles.grade}>
          {v.cards.map((c, i) => {
            const temModal = c.produto in modais;
            const alternar = () => setModalAberto((a) => (a === c.produto ? null : c.produto));
            return (
            <li
              key={c.produto}
              ref={(el) => {
                cardsRef.current[c.produto] = el;
              }}
              className={`${styles.card} ${temModal ? styles.cardClicavel : ""} ${c.produto === selecionado ? styles.cardSelecionado : ""}`}
              style={{ "--i": i, "--c": `var(--iu-${c.produto.toLowerCase()})` } as React.CSSProperties}
              {...(temModal
                ? {
                    role: "button",
                    tabIndex: 0,
                    "aria-haspopup": "dialog" as const,
                    "aria-expanded": modalAberto === c.produto,
                    "aria-controls": `modal-${c.produto.toLowerCase()}`,
                    onClick: alternar,
                    onKeyDown: (e: React.KeyboardEvent) => {
                      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); alternar(); }
                    },
                  }
                : {})}
            >
              <div className={styles.cardTopo}>
                <span>{c.produto}</span>
                <span className={styles.num}>[{String(i + 1).padStart(2, "0")}]</span>
              </div>
              {/* ícone em repouso; com o mouse em cima, troca para a ilustração 3D */}
              <div className={styles.cardImagem}>
                <img className={styles.icone} src={c.icone} alt="" loading="lazy" draggable={false} />
                <img className={styles.ilustracao} src={c.imagem} alt="" loading="lazy" draggable={false} />
              </div>
              <div className={styles.cardTexto}>
                <h3>{c.titulo}</h3>
                <p>{c.texto}</p>
              </div>
            </li>
            );
          })}
        </ol>
      </div>
      {modalAberto && modais[modalAberto] && (
        <ProdutoModal
          ref={modalRef}
          produto={modalAberto}
          icone={v.cards.find((c) => c.produto === modalAberto)?.icone ?? ""}
          conteudo={modais[modalAberto]}
          onFechar={() => setModalAberto(null)}
        />
      )}
    </section>
  );
}
