import { paginaCollect } from "@/content/site";
import { ProductIcon } from "./ProductIcon";
import styles from "./CollectAbertura.module.css";

/** Seção 1 da página do Collect: selo com o ícone, a frase em destaque e a definição. */
export function CollectAbertura() {
  const o = paginaCollect;
  return (
    <section className={styles.secao}>
      <div className={styles.inner}>
        <p className={styles.selo}>
          <ProductIcon produto="collect" size={28} />
          <span>{o.produto}</span>
        </p>
        <h1 className={styles.frase}>{o.frase}</h1>
        <p className={styles.definicao}>{o.definicao}</p>
      </div>
    </section>
  );
}
