"use client";

import { useEffect, useRef } from "react";
import { site } from "@/content/site";
import styles from "./VideoSuite.module.css";

/** Vídeo quase em tela cheia. Começa sem som quando aparece na tela e pausa quando sai. */
export function VideoSuite() {
  const v = site.videoSuite;
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) el.play().catch(() => {});
        else el.pause();
      },
      { threshold: 0.5 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section className={styles.secao} id="suite" aria-label={v.legenda}>
      <video
        ref={ref}
        className={styles.video}
        src={v.mp4}
        poster={v.poster}
        muted
        playsInline
        controls
        preload="metadata"
      />
    </section>
  );
}
