import { paginaEngagement } from "@/content/site";
import styles from "./EngagementRecursos.module.css";

/** Seção 3 da página do Engagement: o que ele faz em cada etapa, em cards numerados. */
export function EngagementRecursos() {
  const r = paginaEngagement.recursos;
  const categorias = r.categorias;
  return (
    <section className={styles.secao} aria-labelledby="engagement-recursos">
      <div className={styles.inner}>
        <header className={styles.topo}>
          <div>
            <span className={styles.categoria}>{r.categoria}</span>
            <h2 id="engagement-recursos" className={styles.titulo}>{r.titulo}</h2>
          </div>
          <p className={styles.texto}>{r.texto}</p>
        </header>
        <ol className={styles.grade}>
          {categorias.map((c, i) => (
            <li key={c.nome} className={styles.bloco}>
              <div className={styles.blocoTopo}>
                <span className={styles.num}>{String(i + 1).padStart(2, "0")}</span>
                <h3 className={styles.nome}>{c.nome}</h3>
              </div>
              <ul className={styles.itens}>
                {c.itens.map((it) => (
                  <li key={it.t}><span className={styles.ponto} aria-hidden="true" />{it.t}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
