import { site, menuSuite, produtos } from "@/content/site";
import { Wordmark } from "./Wordmark";
import { Consentimento } from "./Consentimento";
import styles from "./Footer.module.css";

/** Produtos que já têm página própria; os demais levam à seção da home (mesma regra do menu). */
const paginasProduto: Record<string, string> = { organizer: "/organizer", collect: "/collect", engagement: "/engagement", hyper: "/hyper-personalization", advisor: "/advisor", concierge: "/concierge" };
const rotaProduto = (id: string) => paginasProduto[id] ?? "/#produtos";

/** Rodapé em duas faixas: branca com o logo (o logo colorido só vai sobre fundo claro) e azul-marinho com o resto. */
export function Footer() {
  const r = site.rodape;
  return (
    <footer className={styles.footer} id="contato">
      <div className={styles.faixaLogo}>
        <div className={styles.inner}>
          <a href="/" className={styles.logo} aria-label="Iungo, início">
            <Wordmark />
          </a>
        </div>
      </div>
      <div className={styles.faixaAzul}>
        <div className={`${styles.inner} ${styles.topo}`}>
          <div className={styles.chamada}>
            <p className={styles.texto}>{r.texto}</p>
            <a href={r.cta.href} className={styles.cta}>{r.cta.label}</a>
          </div>
          <nav className={styles.colunas} aria-label="Rodapé">
            <div className={styles.coluna}>
              <p className={styles.colTitulo}>{r.institucional.titulo}</p>
              <ul>
                {r.institucional.links.map((l) => (
                  <li key={l.label}><a href={l.href}>{l.label}</a></li>
                ))}
              </ul>
            </div>
            <div className={styles.coluna}>
              <p className={styles.colTitulo}>{r.suiteTitulo}</p>
              <ul>
                {menuSuite.suite.produtos.map((id) => {
                  const nome = id === "collect" ? menuSuite.extras.collect.name : produtos[id].name;
                  return (
                    <li key={id}><a href={rotaProduto(id)}>{nome}</a></li>
                  );
                })}
              </ul>
            </div>
          </nav>
        </div>
        <div className={`${styles.inner} ${styles.base}`}>
          <p className={styles.copy}>{r.copyright}</p>
          <nav className={styles.legal} aria-label="Termos">
            {r.legal.map((l) => (
              <a key={l.label} href={l.href}>{l.label}</a>
            ))}
          </nav>
        </div>
      </div>
      <Consentimento />
    </footer>
  );
}
