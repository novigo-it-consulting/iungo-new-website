"use client";

import { useEffect, useRef } from "react";
import { site, produtos } from "@/content/site";
import { ProductIcon } from "./ProductIcon";
import styles from "./Historia.module.css";

/**
 * Frase com ícones entre as palavras. Ao rolar:
 *  1. as palavras aparecem e cada ícone sai do cinza para a cor;
 *  2. os ícones voam da frase até a sua etapa da jornada;
 *  3. uma linha liga as cinco etapas e entra a frase de fecho.
 * No celular (< 900px) e com movimento reduzido, tudo aparece pronto.
 */

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const span = (p: number, a: number, b: number) => clamp((p - a) / (b - a));

const ALVO = 56; // tamanho do ícone na jornada

export function Historia() {
  const { historia, jornada } = site;
  const n = historia.frase.length;

  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const fraseRef = useRef<HTMLParagraphElement>(null);
  const segRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const slotRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const alvoRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const cardRefs = useRef<(HTMLLIElement | null)[]>([]);
  const textoRefs = useRef<(HTMLDivElement | null)[]>([]);
  const voaRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const linhaRef = useRef<HTMLDivElement>(null);
  const fechoRef = useRef<HTMLParagraphElement>(null);
  const tituloRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 899px), (prefers-reduced-motion: reduce)");
    let raf = 0;

    const frame = () => {
      raf = 0;
      const section = sectionRef.current;
      const stage = stageRef.current;
      if (!section || !stage || mq.matches) return;

      const r = section.getBoundingClientRect();
      const total = r.height - window.innerHeight;
      const p = clamp(-r.top / (total || 1));
      const base = stage.getBoundingClientRect();

      // 1. palavras e cor
      segRefs.current.forEach((el, i) => {
        if (el) el.style.opacity = String(0.12 + 0.88 * span(p, 0.02 + i * 0.035, 0.08 + i * 0.035));
      });
      if (fraseRef.current) {
        fraseRef.current.style.opacity = String(1 - 0.85 * span(p, 0.3, 0.46));
      }
      if (tituloRef.current) {
        const t = span(p, 0.26, 0.36);
        tituloRef.current.style.opacity = String(t);
        tituloRef.current.style.transform = `translateY(${(1 - t) * 16}px)`;
      }

      // 2. voo
      for (let i = 0; i < n; i++) {
        const slot = slotRefs.current[i];
        const alvo = alvoRefs.current[i];
        const voa = voaRefs.current[i];
        const card = cardRefs.current[i];
        const texto = textoRefs.current[i];
        if (!slot || !alvo || !voa) continue;

        const a = slot.getBoundingClientRect();
        const b = alvo.getBoundingClientRect();
        const on = span(p, 0.04 + i * 0.04, 0.1 + i * 0.04);
        const inicio = 0.32 + i * 0.035;
        const t = ease(span(p, inicio, inicio + 0.2));

        const sA = a.width;
        const s = sA + (ALVO - sA) * t;
        const x = a.left - base.left + (b.left - a.left) * t;
        const arco = Math.sin(Math.PI * t) * -Math.min(120, base.height * 0.12);
        const y = a.top - base.top + (b.top - a.top) * t + arco;

        voa.style.transform = `translate3d(${x}px, ${y}px, 0) scale(${s / ALVO})`;
        (voa.firstElementChild as HTMLElement | null)?.style.setProperty("--on", String(on));

        if (card) {
          const c = span(p, 0.3 + i * 0.03, 0.4 + i * 0.03);
          card.style.opacity = String(c);
        }
        if (texto) {
          const c = span(p, inicio + 0.16, inicio + 0.24);
          texto.style.opacity = String(c);
          texto.style.transform = `translateY(${(1 - c) * 10}px)`;
        }
      }

      // 3. linha e fecho
      if (linhaRef.current) linhaRef.current.style.transform = `scaleX(${ease(span(p, 0.7, 0.86))})`;
      if (fechoRef.current) {
        const f = span(p, 0.84, 0.94);
        fechoRef.current.style.opacity = String(f);
        fechoRef.current.style.transform = `translateY(${(1 - f) * 12}px)`;
      }
      stage.dataset.ready = "1";
    };

    const pedir = () => {
      if (!raf) raf = requestAnimationFrame(frame);
    };
    const limpar = () => {
      // ao entrar no modo estático, devolve o controle ao CSS
      if (!mq.matches) return pedir();
      [fraseRef.current, tituloRef.current, linhaRef.current, fechoRef.current, ...segRefs.current, ...cardRefs.current, ...textoRefs.current]
        .forEach((el) => el?.removeAttribute("style"));
    };

    pedir();
    window.addEventListener("scroll", pedir, { passive: true });
    window.addEventListener("resize", pedir);
    mq.addEventListener("change", limpar);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", pedir);
      window.removeEventListener("resize", pedir);
      mq.removeEventListener("change", limpar);
    };
  }, [n]);

  return (
    <section ref={sectionRef} className={styles.historia} id="jornada" aria-label={historia.eyebrow}>
      <div ref={stageRef} className={styles.stage}>
        <div className={styles.topo}>
          <p className={styles.eyebrow}>{historia.eyebrow}</p>
          <p ref={fraseRef} className={styles.frase}>
            {historia.frase.map((seg, i) => (
              <span key={i} ref={(el) => { segRefs.current[i] = el; }} className={styles.seg}>
                {seg.antes && <>{seg.antes} </>}
                <span ref={(el) => { slotRefs.current[i] = el; }} className={styles.slot}>
                  <ProductIcon produto={seg.produto} size={ALVO} className={styles.slotIcon} />
                </span>{" "}
                <span className={styles.nome}>{produtos[seg.produto].name}</span>{" "}
                {seg.depois}{" "}
              </span>
            ))}
          </p>
        </div>

        <div className={styles.base}>
          <div ref={tituloRef} className={styles.titulo}>
            <p className={styles.eyebrow}>{jornada.eyebrow}</p>
            <h2>{jornada.titulo}</h2>
          </div>
          <div className={styles.trilho}>
            <div className={styles.linhaFundo} aria-hidden>
              <div ref={linhaRef} className={styles.linha} />
            </div>
            <ol className={styles.etapas}>
              {jornada.etapas.map((e, i) => {
                const prod = produtos[e.produto];
                return (
                  <li key={e.id} ref={(el) => { cardRefs.current[i] = el; }} className={styles.card} style={{ "--c": prod.cor } as React.CSSProperties}>
                    <span ref={(el) => { alvoRefs.current[i] = el; }} className={styles.alvo}>
                      <ProductIcon produto={e.produto} size={ALVO} className={styles.alvoIcon} />
                    </span>
                    <div ref={(el) => { textoRefs.current[i] = el; }} className={styles.texto}>
                      <span className={styles.etapa}>{String(i + 1).padStart(2, "0")} · {e.nome}</span>
                      <b>{prod.name}</b>
                      <p>{e.frase}</p>
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>
          <p ref={fechoRef} className={styles.fecho}>{historia.fecho}</p>
        </div>

        <div className={styles.voo} aria-hidden>
          {historia.frase.map((seg, i) => (
            <span key={i} ref={(el) => { voaRefs.current[i] = el; }} className={styles.voa}>
              <ProductIcon produto={seg.produto} size={ALVO} />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
