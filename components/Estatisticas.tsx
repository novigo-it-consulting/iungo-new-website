"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import { paginaEstatisticas as p } from "@/content/site";
import styles from "./Estatisticas.module.css";

/** Número em porcentagem no formato brasileiro (19,35%). */
const pct = (v: number, casas = 2) =>
  `${v.toLocaleString("pt-BR", { minimumFractionDigits: casas, maximumFractionDigits: casas })}%`;

const v = (vars: Record<string, number>) => vars as unknown as CSSProperties;

/** Texto quebrado em letras para a entrada "do desfoque", como os títulos da home. As palavras não se partem na quebra de linha. */
function Letras({ texto }: { texto: string }) {
  let i = 0; // índice contínuo das letras, para o atraso da animação
  return (
    <>
      <span className={styles.sr}>{texto}</span>
      <span aria-hidden="true">
        {texto.split(" ").map((pal, n, todas) => (
          <span key={n}>
            <span className={styles.palavraInteira}>
              {[...pal].map((c) => (
                <span key={i} className={styles.letra} style={v({ "--i": i++ })}>
                  {c}
                </span>
              ))}
            </span>
            {n < todas.length - 1 ? " " : ""}
          </span>
        ))}
      </span>
    </>
  );
}

/**
 * Número com efeito de rolagem: cada dígito gira como um contador mecânico e para no valor exato.
 * Vírgula, "%" e "x" ficam parados. Sem animação (movimento reduzido), mostra direto o valor final.
 */
function Odometro({ texto }: { texto: string }) {
  let n = 0; // posição do dígito, para cada um parar um pouco depois do anterior
  return (
    <>
      <span className={styles.sr}>{texto}</span>
      <span className={styles.odo} aria-hidden="true">
        {[...texto].map((c, i) =>
          /\d/.test(c) ? (
            <span key={i} className={styles.col}>
              <span className={styles.fita} style={v({ "--alvo": Number(c), "--n": n++ })}>
                {Array.from({ length: 30 }, (_, d) => (
                  <span key={d}>{d % 10}</span>
                ))}
              </span>
            </span>
          ) : (
            <span key={i}>{c === " " ? "\u00a0" : c}</span>
          ),
        )}
      </span>
    </>
  );
}

/** Curva de vendas em índice: linha que se desenha da esquerda para a direita, com o último ponto em destaque. */
function Curva({ pontos }: { pontos: number[] }) {
  const L = 600, A = 260, m = 16;
  const max = Math.max(...pontos) * 1.08;
  const xy = pontos.map((p, i) => [m + (i * (L - 2 * m)) / (pontos.length - 1), A - m - (p / max) * (A - 2 * m)] as const);
  const linha = xy.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`).join(" ");
  const area = `${linha} L${xy[xy.length - 1][0].toFixed(1)} ${A} L${xy[0][0].toFixed(1)} ${A} Z`;
  const [ux, uy] = xy[xy.length - 1];
  const base = A - m - (100 / max) * (A - 2 * m);
  return (
    <svg className={styles.curva} viewBox={`0 0 ${L} ${A}`} role="img" aria-label={`Índice de vendas: de 100 para ${pontos[pontos.length - 1]}`}>
      <defs>
        <linearGradient id="curvaArea" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0024ae" stopOpacity="0.18" />
          <stop offset="1" stopColor="#0024ae" stopOpacity="0" />
        </linearGradient>
      </defs>
      <line x1={m} x2={L - m} y1={base} y2={base} className={styles.curvaBase} />
      <path d={area} fill="url(#curvaArea)" className={styles.curvaArea} />
      <path d={linha} pathLength={1} className={styles.curvaLinha} />
      {xy.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={i === xy.length - 1 ? 7 : 4} className={i === xy.length - 1 ? styles.curvaFim : styles.curvaPonto} style={v({ "--j": i })} />
      ))}
      <text x={ux - 12} y={uy - 16} textAnchor="end" className={styles.curvaValor}>{pontos[pontos.length - 1]}</text>
    </svg>
  );
}

/** Texto quebrado em palavras, que aparecem uma a uma (frase de apoio da Hero da home). */
function Palavras({ texto }: { texto: string }) {
  return (
    <>
      {texto.split(" ").map((w, i, todas) => (
        <span key={i}>
          <span className={styles.palavra} style={v({ "--w": i })}>{w}</span>
          {i < todas.length - 1 ? " " : ""}
        </span>
      ))}
    </>
  );
}

/**
 * Página de estatísticas: Hero com os destaques e uma seção por tema, sempre com um número grande.
 * Animações no vocabulário da home: a Hero entra ao carregar; cada seção entra uma vez, quando aparece na tela.
 */
export function Estatisticas() {
  const { crescimento, participacao, roas } = p;
  const raiz = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const secoes = raiz.current?.querySelectorAll<HTMLElement>("[data-revelar]");
    if (!secoes) return;
    const animar = window.matchMedia("(prefers-reduced-motion: no-preference)").matches;
    // números que contam do zero até o valor quando a seção aparece
    const contadores = raiz.current?.querySelectorAll<HTMLElement>("[data-contar]") ?? [];
    const fmt = (n: number, casas: number) =>
      n.toLocaleString("pt-BR", { minimumFractionDigits: casas, maximumFractionDigits: casas });
    if (animar) contadores.forEach((c) => (c.textContent = `${fmt(0, Number(c.dataset.casas))}${c.dataset.sufixo ?? ""}`));
    const contar = (secao: Element) =>
      secao.querySelectorAll<HTMLElement>("[data-contar]").forEach((c) => {
        const alvo = Number(c.dataset.contar);
        const casas = Number(c.dataset.casas);
        const sufixo = c.dataset.sufixo ?? "";
        const atraso = Number(c.dataset.atraso ?? 0);
        const dur = 1100;
        let inicio = 0;
        const passo = (t: number) => {
          if (!inicio) inicio = t + atraso;
          const x = Math.min(1, Math.max(0, (t - inicio) / dur));
          const e = 1 - Math.pow(1 - x, 3);
          c.textContent = `${fmt(alvo * e, casas)}${sufixo}`;
          if (x < 1) requestAnimationFrame(passo);
        };
        requestAnimationFrame(passo);
      });
    const io = new IntersectionObserver(
      (entradas) =>
        entradas.forEach((e) => {
          if (!e.isIntersecting) return;
          e.target.classList.add(styles.on);
          if (animar) contar(e.target);
          io.unobserve(e.target);
        }),
      { threshold: 0.2, rootMargin: "0px 0px -12% 0px" },
    );
    secoes.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  return (
    <div ref={raiz}>
      {/* Hero: mesmo fundo navy da Hero da home; entra ao carregar */}
      <section className={`${styles.hero} ${styles.abertura}`}>
        <div className={styles.brilho} aria-hidden="true" />
        <div className={styles.wrap}>
          <span className={styles.eyebrowClaro}><span className={styles.tracking}>{p.eyebrow}</span></span>
          <h1 className={styles.h1}><Letras texto={p.titulo} /></h1>
          <p className={styles.contexto}><Palavras texto={p.contexto} /></p>
          <ul className={styles.kpis}>
            {p.destaques.map((d, k) => (
              <li key={d.texto} className={styles.kpi} style={v({ "--k": k })}>
                <span className={styles.kpiNum}><Odometro texto={d.valor} /></span>
                <span className={styles.kpiTexto}>{d.texto}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Crescimento: número grande e curva mês a mês em índice (sem valores em reais) */}
      <section className={`${styles.secao} ${styles.revelar}`} data-revelar>
        <div className={`${styles.wrap} ${styles.split}`}>
          <div>
            <span className={`${styles.eyebrow} ${styles.sobe}`}>{crescimento.eyebrow}</span>
            <h2 className={`${styles.h2} ${styles.sobe}`} style={v({ "--d": 1 })}>{crescimento.titulo}</h2>
            <p className={`${styles.sub} ${styles.sobe}`} style={v({ "--d": 2 })}>{crescimento.texto}</p>
            <p className={styles.giant}>
              <Odometro texto={crescimento.valor} />
              <small className={styles.sobe} style={v({ "--d": 6 })}>{crescimento.legenda}</small>
            </p>
          </div>
          <div className={`${styles.painel} ${styles.sobe}`} style={v({ "--d": 3 })}>
            <p className={styles.painelTitulo}>{crescimento.grafico.titulo}</p>
            <Curva pontos={crescimento.grafico.pontos} />
            <div className={styles.curvaEixo}>
              <span>{crescimento.grafico.inicio}</span>
              <span>{crescimento.grafico.fim}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Participação nas vendas do CRM: só o número grande */}
      <section className={`${styles.secao} ${styles.revelar}`} data-revelar>
        <div className={styles.wrap}>
          <span className={`${styles.eyebrow} ${styles.sobe}`}>{participacao.eyebrow}</span>
          <h2 className={`${styles.h2} ${styles.sobe}`} style={v({ "--d": 1 })}>{participacao.titulo}</h2>
          <p className={styles.giant}>
            <Odometro texto={participacao.valor} />
          </p>
        </div>
      </section>

      {/* ROAS: cartões navy, como os dos motores na home */}
      <section className={`${styles.secao} ${styles.revelar}`} data-revelar>
        <div className={styles.wrap}>
          <h2 className={`${styles.h2} ${styles.h2Roas} ${styles.sobe}`} style={v({ "--d": 1 })}>
            <b>{roas.titulo.sigla}</b> (<i>{roas.titulo.ingles}</i>, ou <b>{roas.titulo.portugues}</b>)
          </h2>
          <p className={`${styles.sub} ${styles.sobe}`} style={v({ "--d": 2 })}>{roas.texto}</p>
          <div className={styles.navys}>
            {roas.canais.map((c, k) => (
              <div key={c.canal} className={`${styles.navy} ${styles.sobe}`} style={v({ "--d": 3 + k * 2, "--k": k })}>
                <span className={styles.eyebrowClaro}>{c.canal}</span>
                <p className={`${styles.giant} ${styles.giantClaro}`}>
                  <Odometro texto={c.valor} />
                  <small>{c.legenda}</small>
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <p className={`${styles.wrap} ${styles.fonte}`}>{p.fonte}</p>
    </div>
  );
}
