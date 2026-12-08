import { Icon } from "@iungo-ui/components";
import { produtos, iconesPng, type ProdutoId } from "@/content/site";
import styles from "./ProductIcon.module.css";

type Props = {
  produto: ProdutoId | "collect";
  size?: number;
  /** 0 = cinza, 1 = colorido. Pode ser animado pela variável CSS --on. */
  on?: number;
  className?: string;
  style?: React.CSSProperties;
};

/**
 * Ícone de produto da biblioteca, com as duas versões (cinza e colorida)
 * empilhadas. A troca de cor é feita pela variável CSS --on (0 a 1).
 * O Tracker ainda não tem ícone na biblioteca: usamos um quadrado com "T".
 */
export function ProductIcon({ produto, size = 48, on, className, style }: Props) {
  const vars = { "--s": `${size}px`, ...(on !== undefined ? { "--on": on } : {}), ...style } as React.CSSProperties;
  const png = iconesPng[produto];
  const nome = produto === "collect" ? "Collect" : produtos[produto].name;

  // Ícone oficial em PNG: a versão cinza é o mesmo PNG sem saturação.
  if (png) {
    return (
      <span className={`${styles.wrap} ${className ?? ""}`} style={vars} role="img" aria-label={nome}>
        <img className={`${styles.layer} ${styles.png} ${styles.gray} ${styles.semCor}`} src={png} alt="" aria-hidden />
        <img className={`${styles.layer} ${styles.png} ${styles.color}`} src={png} alt="" aria-hidden />
      </span>
    );
  }

  const p = produtos[produto as ProdutoId];

  if (!p.icone || !p.iconeCor) {
    return (
      <span className={`${styles.wrap} ${className ?? ""}`} style={vars} role="img" aria-label={p.name}>
        <span className={`${styles.layer} ${styles.fallback} ${styles.gray}`}>T</span>
        <span className={`${styles.layer} ${styles.fallback} ${styles.color}`} style={{ background: p.cor }}>T</span>
      </span>
    );
  }

  return (
    <span className={`${styles.wrap} ${className ?? ""}`} style={vars} role="img" aria-label={p.name}>
      <span className={`${styles.layer} ${styles.gray}`} aria-hidden>
        <Icon name={p.icone} size={size} />
      </span>
      <span className={`${styles.layer} ${styles.color}`} aria-hidden>
        <Icon name={p.iconeCor} size={size} />
      </span>
    </span>
  );
}
