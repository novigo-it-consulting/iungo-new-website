"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./Demos.module.css";

type Tour = { botao: string; mp4: string; poster: string; legenda: string };

/**
 * Vídeo de um produto na página de demos: o mesmo tour narrado da página do produto.
 * Toca sozinho, sem som e em loop quando aparece na tela. O botão toca do início com narração;
 * depois pausa e retoma. Ao terminar a versão narrada, volta a tocar sem som em loop.
 */
export function DemoTour({ tour }: { tour: Tour }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [tocando, setTocando] = useState(false);
  const [comSom, setComSom] = useState(false);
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
    <div className={styles.midia}>
      <div className={styles.moldura}>
        <video
          ref={ref}
          className={styles.video}
          src={tour.mp4}
          poster={tour.poster}
          muted
          loop
          playsInline
          preload="metadata"
          aria-label={tour.legenda}
          onPlay={() => setTocando(true)}
          onPause={() => setTocando(false)}
          onEnded={fim}
        />
      </div>
      <button
        type="button"
        className={styles.botao}
        onClick={alternar}
        aria-label={`${tour.botao}: ${pausar ? "pausar" : "assistir com narração"}`}
      >
        {pausar ? (
          <svg width="14" height="14" viewBox="0 0 24 24" aria-hidden><path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" fill="currentColor" /></svg>
        ) : (
          <svg width="14" height="14" viewBox="0 0 24 24" aria-hidden><path d="M8 5.5v13l10.5-6.5z" fill="currentColor" /></svg>
        )}
        {pausar ? "Pausar" : "Assistir com narração"}
      </button>
    </div>
  );
}
