import type { ProdutoId, TemaProduto } from "@/content/site";
import { ProductIcon } from "./ProductIcon";
import styles from "./ProdutoPagina.module.css";

type Props = {
  /** Código do produto (ícone). */
  id: ProdutoId;
  pagina: { produto: string; frase: string; definicao: string; tema: TemaProduto };
};

/** Seção 1 das páginas de produto: selo com o ícone, a frase em destaque e a definição, no fundo da Hero com a cor do produto. */
export function ProdutoAbertura({ id, pagina: o }: Props) {
  const t = o.tema;
  const vars = { "--brilho": t.brilho, "--borda": t.borda, "--fundo": t.fundo, "--sombra": t.sombra } as React.CSSProperties;
  return (
    <section className={styles.abertura} style={vars}>
      <div className={styles.aberturaInner}>
        <p className={styles.selo}>
          <ProductIcon produto={id} size={28} />
          <span>{o.produto}</span>
        </p>
        <h1 className={styles.frase}>{o.frase}</h1>
        <p className={styles.definicao}>{o.definicao}</p>
      </div>
    </section>
  );
}
