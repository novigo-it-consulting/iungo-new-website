import { paginaDemos, produtos, menuSuite } from "@/content/site";
import { ProductIcon } from "./ProductIcon";
import { DemoTour } from "./DemoTour";
import pagina from "./ProdutoPagina.module.css";
import styles from "./Demos.module.css";

/** Cores da abertura: azul da marca, no mesmo fundo das páginas de produto. */
const temaMarca = {
  "--brilho": "rgba(0, 60, 230, 0.30)",
  "--borda": "rgba(192, 217, 253, 0.45)",
  "--fundo": "rgba(0, 36, 174, 0.28)",
  "--sombra": "rgba(0, 80, 255, 0.32)",
} as React.CSSProperties;

/**
 * Página de demos: 1 faixa de abertura (mesmo visual das páginas de produto) e, depois,
 * uma seção por produto com o vídeo em meia página e o texto ao lado, alternando o lado do vídeo.
 */
export function Demos() {
  const d = paginaDemos;
  return (
    <>
      <section className={pagina.abertura} style={temaMarca}>
        <div className={pagina.aberturaInner}>
          <p className={pagina.selo}>
            <span className={styles.seloPonto} aria-hidden />
            <span>{d.selo}</span>
          </p>
          <h1 className={pagina.frase}>{d.frase}</h1>
          <p className={pagina.definicao}>{d.definicao}</p>
        </div>
      </section>

      {d.itens.map((item, i) => {
        const p = item.id === "collect" ? menuSuite.extras.collect : produtos[item.id];
        const videoADireita = i % 2 === 1;
        return (
          <section
            key={item.id}
            id={item.id}
            className={`${styles.secao} ${i % 2 === 1 ? styles.secaoAlt : ""}`}
            aria-labelledby={`demo-${item.id}`}
          >
            <div className={`${styles.inner} ${videoADireita ? styles.videoADireita : ""}`}>
              <DemoTour tour={item.tour} />
              <div className={styles.texto}>
                <p className={styles.categoria} style={{ "--c": p.cor } as React.CSSProperties}>{p.category}</p>
                <h2 id={`demo-${item.id}`} className={styles.titulo}>
                  <ProductIcon produto={item.id} size={40} />
                  <span>{item.nome}</span>
                </h2>
                <p className={styles.descricao}>{item.texto}</p>
                <a className={styles.link} href={item.href}>
                  {item.link}
                  <svg width="14" height="14" viewBox="0 0 24 24" aria-hidden><path d="M5 12h13M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                </a>
              </div>
            </div>
          </section>
        );
      })}
    </>
  );
}
