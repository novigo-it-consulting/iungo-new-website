"use client";

import { useRef, useState } from "react";
import { paginaOrganizer } from "@/content/site";
import styles from "./OrganizerVideo.module.css";

/** Seção 2 da página do Organizer: vídeo de apresentação em fundo branco (toca com som pelo play). */
export function OrganizerVideo() {
  const v = paginaOrganizer.video;
  const ref = useRef<HTMLVideoElement>(null);
  const [tocando, setTocando] = useState(false);

  const tocar = () => {
    const el = ref.current;
    if (!el) return;
    if (el.paused) el.play().catch(() => {});
    else el.pause();
  };

  return (
    <section className={styles.secao} aria-label={v.legenda}>
      <div className={styles.inner}>
        <div className={styles.moldura}>
          <video
            ref={ref}
            className={styles.video}
            src={v.mp4}
            poster={v.poster}
            playsInline
            preload="metadata"
            controls={tocando}
            aria-label={v.legenda}
            onPlay={() => setTocando(true)}
            onEnded={() => setTocando(false)}
          />
          {!tocando && (
            <button type="button" className={styles.play} onClick={tocar} aria-label="Assistir ao vídeo do Organizer">
              <svg width="28" height="28" viewBox="0 0 24 24" aria-hidden><path d="M8 5.5v13l10.5-6.5z" fill="currentColor" /></svg>
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
