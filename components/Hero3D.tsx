"use client";

import { useEffect, useRef, useState } from "react";
import { HeroCena } from "./HeroCena";
import styles from "./Hero3D.module.css";

/**
 * Animação 3D da Hero feita com o Codex (lib/iungo-hero): a original, com seis cenas em sequência
 * (Organizer, Collect, Oraklo, Engagement, Advisor, Concierge), giro de 45° no hover.
 * O próprio módulo mostra a imagem estática enquanto carrega e se o WebGL falhar.
 */
export function Hero3D({ alt }: { alt: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [erro, setErro] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let dispose: (() => void) | undefined;
    let cancelado = false;
    import("@/lib/iungo-hero/iungo-hero")
      .then(({ mountIungoHero }) => {
        if (cancelado) return;
        dispose = mountIungoHero(el, {
          assetBaseUrl: "/media/iungo-hero/models/",
          decoderPath: "/draco/",
          fallbackUrl: "/media/iungo-hero/fallback.webp",
          duration: 10,
        });
      })
      .catch(() => setErro(true));
    return () => {
      cancelado = true;
      dispose?.();
    };
  }, []);

  if (erro) return <HeroCena alt={alt} />;
  return <div ref={ref} className={styles.arte} role="img" aria-label={alt} />;
}
