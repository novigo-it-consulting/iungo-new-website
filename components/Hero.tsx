"use client";

import { Fragment } from "react";
import { Hero3D } from "./Hero3D";
import { site } from "@/content/site";
import styles from "./Hero.module.css";

/**
 * Hero em uma tela só: textos à esquerda e a imagem 3D à direita, sobre o azul do logotipo.
 * "Hipercontextualização" aparece num selo (pílula); a frase principal usa o H2 Headline;
 * a frase de apoio fica logo abaixo. Um traço vertical acompanha título e apoio.
 * A ilustração 3D (Hero3D) gira 45° para a esquerda no hover e anima cada cartão.
 * Abertura (só ao carregar): selo acende, traço desce, letras do título se materializam
 * do desfoque com um clarão, um reflexo de luz corta o título, a frase de apoio é "decodificada"
 * palavra a palavra e o botão entra por último. Tudo em CSS (Hero.module.css, bloco "abertura").
 */
export function Hero() {
  const h = site.hero;

  return (
    <section className={`${styles.hero} ${styles.abertura}`} id="topo">
      <div className={styles.inner}>
        <div className={styles.texto}>
          <div className={styles.meio}>
            {/* H1 da página (SEO/GEO): fica no código para buscadores e leitores de tela, sem aparecer na tela */}
            <h1 className={styles.h1Oculto}>{h.eyebrow}</h1>
            <div className={styles.bloco}>
              <p className={styles.titulo} aria-label={h.complemento}>
                <LetrasComBrilho texto={h.complemento} />
              </p>
              <p className={styles.apoio} aria-label={h.apoio}>
                <Palavras texto={h.apoio} />
              </p>
              {/* reflexo de luz que corta o título no fim da abertura */}
              <span className={styles.flare} aria-hidden />
            </div>
          </div>
          <div className={styles.ctas}>
            <a href={h.ctaPrimario.href} className={styles.primario}>
              <span>{h.ctaPrimario.label}</span>
              <span className={styles.seta} aria-hidden>
                <svg width="14" height="14" viewBox="0 0 16 16"><path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </span>
            </a>
          </div>
        </div>

        <figure className={styles.midia}>
          <Hero3D alt={h.imagem.alt} />
        </figure>
      </div>
    </section>
  );
}

/**
 * Quebra a frase em letras para o brilho azul passar por trás de cada uma ao passar o mouse.
 * As palavras ficam inteiras (sem quebrar no meio) e o leitor de tela lê o aria-label do título.
 */
function LetrasComBrilho({ texto }: { texto: string }) {
  let i = 0;
  return (
    <span aria-hidden>
      {texto.split(" ").map((palavra, p, todas) => (
        <Fragment key={p}>
          <span className={styles.palavra}>
            {[...palavra].map((letra) => (
              <span key={i} className={styles.letra} style={{ "--i": i++ } as React.CSSProperties}>
                {letra}
              </span>
            ))}
          </span>
          {p < todas.length - 1 ? " " : null}
        </Fragment>
      ))}
    </span>
  );
}


/** Divide a frase de apoio em palavras para entrarem uma a uma na abertura. */
function Palavras({ texto }: { texto: string }) {
  return (
    <span aria-hidden>
      {texto.split(" ").map((w, i, todas) => (
        <Fragment key={i}>
          <span className={styles.palavraApoio} style={{ "--w": i } as React.CSSProperties}>{w}</span>
          {i < todas.length - 1 ? " " : null}
        </Fragment>
      ))}
    </span>
  );
}
