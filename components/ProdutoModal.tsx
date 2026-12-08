"use client";

import { forwardRef } from "react";
import type { ModalProduto } from "@/content/site";
import styles from "./ProdutoModal.module.css";

/** Tom mais escuro da cor do produto para textos pequenos, quando a cor original não tem contraste suficiente no branco. */
const corTexto: Record<string, string> = { Organizer: "#1e7a52" };

type Props = {
  /** Nome do produto como nos cards ("Organizer", "Engagement"...). Define a cor e o id do modal. */
  produto: string;
  icone: string;
  conteudo: ModalProduto;
  onFechar: () => void;
};

/** Modal de produto, aberto pelo card da seção 2. O controle (abrir/fechar) fica em Visao.tsx. */
export const ProdutoModal = forwardRef<HTMLDivElement, Props>(function ProdutoModal({ produto, icone, conteudo: m, onFechar }, ref) {
  const slug = produto.toLowerCase();
  const estilo = {
    "--c": `var(--iu-${slug})`,
    ...(corTexto[produto] ? { "--c-texto": corTexto[produto] } : {}),
  } as React.CSSProperties;
  return (
    <>
      <div className={styles.veu} aria-hidden="true" />
      <div ref={ref} className={styles.modal} style={estilo} role="dialog" aria-modal="true" aria-labelledby={`modal-${slug}-titulo`} id={`modal-${slug}`}>
        <div className={styles.topo}>
          <div className={styles.marca}>
            <img className={styles.icone} src={icone} alt="" draggable={false} />
            <div className={styles.cabecalho}>
              <span className={styles.categoria}>{m.categoria}</span>
              <h2 id={`modal-${slug}-titulo`} className={styles.titulo}>{m.titulo}</h2>
              <p className={styles.texto}>{m.texto}</p>
            </div>
          </div>
          <button type="button" className={styles.fechar} aria-label="Fechar" onClick={onFechar}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
          </button>
        </div>

        <ol className={styles.grade}>
          {m.categorias.map((c, i) => (
            <li key={c.nome} className={styles.bloco}>
              <div className={styles.blocoTopo}>
                <span className={styles.num}>{String(i + 1).padStart(2, "0")}</span>
                <h3 className={styles.nome}>{c.nome}</h3>
              </div>
              <ul className={styles.itens}>
                {c.itens.map((it) => (
                  <li key={it.t}>
                    <span className={styles.ponto} aria-hidden="true" />
                    <span>{it.t}</span>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>

        <div className={styles.rodape}>
          {m.ctaSecundario.href && (
            <a className={`${styles.botao} ${styles.secundario}`} href={m.ctaSecundario.href}>{m.ctaSecundario.label}</a>
          )}
          <a className={`${styles.botao} ${styles.primario}`} href={m.ctaPrimario.href} onClick={onFechar}>{m.ctaPrimario.label}</a>
        </div>
      </div>
    </>
  );
});
