"use client";

import { camadasCena, CENA_PROPORCAO } from "@/content/heroCena";
import styles from "./HeroCena.module.css";

const PASTA = "/media/hero-cena/";

/**
 * Ilustração 3D da Hero montada em camadas.
 * No hover (ou toque), a cena gira 45° para a esquerda e cada cartão ganha vida:
 * o gráfico se desenha e as barras crescem, o perfil é preenchido, a lista é marcada,
 * as colunas de pessoas sobem, a moeda cai no funil e o alvo emite ondas.
 * Sem máscaras nem sombras animadas dentro do 3D: no Chrome do Mac elas faziam a cena piscar em branco.
 */
export function HeroCena({ alt }: { alt: string }) {
  // cabeças das pessoas acompanham a barra da mesma coluna
  const barras = camadasCena.filter((c) => c.grupo === "pessoas" && c.anim === "crescer");

  return (
    <div className={styles.palco} role="img" aria-label={alt} tabIndex={0}>
      <div className={styles.cena} style={{ aspectRatio: CENA_PROPORCAO }}>
        {camadasCena.map((c) => {
          const estilo: Record<string, string | number> = {
            left: `${c.x}%`,
            top: `${c.y}%`,
            width: `${c.w}%`,
            height: `${c.h}%`,
            "--z": `${c.z}px`,
            "--o": c.ordem,
          };
          if (c.grupo === "pessoas" && c.anim === "pular") {
            const barra = barras.find((b) => b.ordem === c.ordem);
            if (barra) estilo["--desce"] = `${((barra.h * 0.45) / c.h) * 100}%`;
          }
          return (
            <div key={c.id} className={`${styles.camada} ${styles[c.anim] ?? ""}`} style={estilo as React.CSSProperties}>
              <img src={`${PASTA}${c.id}.webp`} alt="" draggable={false} />
              {c.anim === "cair" && <img className={styles.fantasma} src={`${PASTA}${c.id}.webp`} alt="" draggable={false} />}
            </div>
          );
        })}
      </div>
    </div>
  );
}
