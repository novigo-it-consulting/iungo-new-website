import styles from "./ProdutoPagina.module.css";

type Props = {
  /** Usado no id do título (acessibilidade). */
  id: string;
  cor: string;
  recursos: { categoria: string; titulo: string; texto: string; categorias: { nome: string; itens: { t: string }[] }[] };
};

/** Seção das páginas de produto com o que ele faz em cada etapa: as categorias do modal da home, em cards numerados. */
export function ProdutoRecursos({ id, cor, recursos: r }: Props) {
  return (
    <section className={styles.recursos} style={{ "--cor": cor } as React.CSSProperties} aria-labelledby={`${id}-recursos`}>
      <div className={styles.recursosInner}>
        <header className={styles.topo}>
          <div>
            <span className={styles.categoria}>{r.categoria}</span>
            <h2 id={`${id}-recursos`} className={styles.titulo}>{r.titulo}</h2>
          </div>
          <p className={styles.texto}>{r.texto}</p>
        </header>
        <ol className={styles.grade}>
          {r.categorias.map((c, i) => (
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
