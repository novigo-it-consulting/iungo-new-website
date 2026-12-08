"use client";

import { useEffect, useRef, useState } from "react";
import { consentimentoModal as c } from "@/content/site";
import styles from "./Consentimento.module.css";

/** Trechos entre colchetes ainda precisam ser preenchidos: aparecem destacados. */
function Texto({ t }: { t: string }) {
  const partes = t.split(/(\[[^\]]+\])/g);
  return <>{partes.map((p, i) => (p.startsWith("[") && p.endsWith("]") ? <mark key={i} className={styles.pendente}>{p}</mark> : p))}</>;
}

/** Abre com qualquer link para #consentimento (ex.: "Gerenciar consentimento" no rodapé). Fecha com Esc, clique fora ou "Fechar". */
export function Consentimento() {
  const [aberto, setAberto] = useState(false);
  const caixa = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest('a[href="#consentimento"]');
      if (!a) return;
      e.preventDefault();
      setAberto(true);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setAberto(false);
    document.addEventListener("click", onClick);
    window.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("click", onClick);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  useEffect(() => {
    if (aberto) caixa.current?.focus();
  }, [aberto]);

  if (!aberto) return null;
  return (
    <div className={styles.veu} onClick={() => setAberto(false)}>
      <div
        ref={caixa}
        className={styles.caixa}
        role="dialog"
        aria-modal="true"
        aria-labelledby="consentimento-titulo"
        tabIndex={-1}
        onClick={(e) => e.stopPropagation()}
      >
        <div className={styles.topo}>
          <h2 id="consentimento-titulo" className={styles.titulo}>{c.titulo}</h2>
          <button type="button" className={styles.x} aria-label={c.fechar} onClick={() => setAberto(false)}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
          </button>
        </div>
        <p className={styles.texto}>{c.texto}</p>

        <ul className={styles.categorias}>
          {c.categorias.map((k) => (
            <li key={k.nome}>
              <div>
                <b>{k.nome}</b>
                <span>{k.texto}</span>
              </div>
              <span className={styles.status}>{k.status}</span>
            </li>
          ))}
        </ul>

        <div className={styles.comunicacoes}>
          <b>{c.comunicacoes.titulo}</b>
          <p><Texto t={c.comunicacoes.texto} /></p>
        </div>

        <div className={styles.rodape}>
          <a className={styles.link} href={c.politica.href}>{c.politica.label}</a>
          <button type="button" className={styles.botao} onClick={() => setAberto(false)}>{c.fechar}</button>
        </div>
      </div>
    </div>
  );
}
