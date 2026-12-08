"use client";

import { useEffect, useRef, useState } from "react";
import { paginaOrganizer } from "@/content/site";
import styles from "./OrganizerTour.module.css";

/**
 * Seção 4 da página do Organizer: tour pelo dashboard, narrado.
 * Toca sozinho, sem som e em loop quando a seção aparece. O botão toca do início com narração;
 * depois pausa e retoma. Ao terminar a versão narrada, volta a tocar sem som em loop.
 */
type Tour = { botao: string; mp4: string; poster: string; legenda: string };

export function OrganizerTour({ tour = paginaOrganizer.tour }: { tour?: Tour }) {
  const t = tour;
  const ref = useRef<HTMLVideoElement>(null);
  const [tocando, setTocando] = useState(false);
  const [comSom, setComSom] = useState(false);
  // se a pessoa pausou pelo botão, o vídeo não volta a tocar sozinho ao rolar a página
  const pausadoPeloBotao = useRef(false);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          if (!pausadoPeloBotao.current) v.play().catch(() => {});
        } else v.pause();
      },
      { threshold: 0.35 },
    );
    io.observe(v);
    return () => io.disconnect();
  }, []);

  const alternar = () => {
    const v = ref.current;
    if (!v) return;
    if (!comSom) {
      // 1º clique: volta ao início e toca com narração
      setComSom(true);
      pausadoPeloBotao.current = false;
      v.muted = false;
      v.loop = false;
      v.currentTime = 0;
      v.play().catch(() => {});
      return;
    }
    if (v.paused) {
      pausadoPeloBotao.current = false;
      v.play().catch(() => {});
    } else {
      pausadoPeloBotao.current = true;
      v.pause();
    }
  };

  const fim = () => {
    const v = ref.current;
    if (!v) return;
    setComSom(false);
    v.muted = true;
    v.loop = true;
    v.currentTime = 0;
    v.play().catch(() => {});
  };

  const pausar = comSom && tocando;

  return (
    <section className={styles.secao} id="tour" aria-label={t.legenda}>
      <div className={styles.inner}>
        <button
          type="button"
          className={styles.botao}
          onClick={alternar}
          aria-label={`${t.botao}: ${pausar ? "pausar" : "assistir com narração"}`}
        >
          {pausar ? (
            <svg width="14" height="14" viewBox="0 0 24 24" aria-hidden><path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" fill="currentColor" /></svg>
          ) : (
            <svg width="14" height="14" viewBox="0 0 24 24" aria-hidden><path d="M8 5.5v13l10.5-6.5z" fill="currentColor" /></svg>
          )}
          {t.botao}
        </button>
        <div className={styles.moldura}>
          <video
            ref={ref}
            className={styles.video}
            src={t.mp4}
            poster={t.poster}
            muted
            loop
            playsInline
            preload="metadata"
            aria-label={t.legenda}
            onPlay={() => setTocando(true)}
            onPause={() => setTocando(false)}
            onEnded={fim}
          />
        </div>
      </div>
    </section>
  );
}
