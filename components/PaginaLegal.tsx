import type { BlocoTexto } from "@/content/site";
import styles from "./PaginaLegal.module.css";

type Conteudo = {
  eyebrow: string;
  titulo: string;
  intro: string;
  atualizacao: string;
  sumarioTitulo: string;
  secoes: { id: string; titulo: string; blocos: BlocoTexto[] }[];
};

/** Trechos entre colchetes ainda precisam ser preenchidos: aparecem destacados. */
function Texto({ t }: { t: string }) {
  const partes = t.split(/(\[[^\]]+\])/g);
  return (
    <>
      {partes.map((p, i) =>
        p.startsWith("[") && p.endsWith("]") ? <mark key={i} className={styles.pendente}>{p}</mark> : p
      )}
    </>
  );
}

/** Página de texto legal (Política de Privacidade, Termos de Uso...): sumário à esquerda, seções numeradas à direita. */
export function PaginaLegal({ conteudo: c }: { conteudo: Conteudo }) {
  return (
    <article className={styles.pagina}>
      <header className={styles.topo}>
        <span className={styles.eyebrow}>{c.eyebrow}</span>
        <h1 className={styles.titulo}>{c.titulo}</h1>
        <p className={styles.intro}>{c.intro}</p>
        <p className={styles.atualizacao}><Texto t={c.atualizacao} /></p>
      </header>

      <div className={styles.corpo}>
        <nav className={styles.sumario} aria-label={c.sumarioTitulo}>
          <p className={styles.sumarioTitulo}>{c.sumarioTitulo}</p>
          <ol>
            {c.secoes.map((s) => (
              <li key={s.id}><a href={`#secao-${s.id}`}>{s.titulo}</a></li>
            ))}
          </ol>
        </nav>

        {/* âncoras com prefixo "secao-": evita que #quem-somos ou #contato abram os painéis do menu */}
        <div className={styles.secoes}>
          {c.secoes.map((s, i) => (
            <section key={s.id} id={`secao-${s.id}`} className={styles.secao}>
              <h2>
                <span className={styles.num}>{String(i + 1).padStart(2, "0")}</span>
                {s.titulo}
              </h2>
              {s.blocos.map((b, j) =>
                "p" in b ? (
                  <p key={j}><Texto t={b.p} /></p>
                ) : (
                  <ul key={j}>
                    {b.lista.map((it) => <li key={it}><Texto t={it} /></li>)}
                  </ul>
                )
              )}
            </section>
          ))}
        </div>
      </div>
    </article>
  );
}
