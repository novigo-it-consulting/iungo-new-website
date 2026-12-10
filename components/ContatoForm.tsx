"use client";

import { useState } from "react";
import { contato } from "@/content/site";
import { enviarContato } from "@/lib/formsubmit";
import styles from "./ContatoForm.module.css";

type Estado = "livre" | "enviando" | "ok" | "erro";

/**
 * Formulário de contato em cartão (nome, sobrenome, e-mail, empresa, segmento, cargo,
 * telefone com país, origem, mensagem e aceite de comunicações).
 * Envio para o comercial da Iungo (comercial@iungo-ai.com):
 * 1. tenta a rota /api/contato, que manda o e-mail pelo provedor configurado no servidor (SMTP ou Resend);
 * 2. se o servidor não tiver provedor configurado (503 "nao-configurado"), envia pelo FormSubmit, direto do navegador.
 */
export function ContatoForm({ ativo = true }: { ativo?: boolean }) {
  const c = contato;
  const [estado, setEstado] = useState<Estado>("livre");
  const tab = ativo ? 0 : -1;

  const enviar = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const dados = Object.fromEntries(new FormData(form).entries());
    setEstado("enviando");
    const texto = (k: string) => (typeof dados[k] === "string" ? (dados[k] as string) : "");
    try {
      let enviado = false;
      if (c.destino) {
        const r = await fetch(c.destino, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(dados) });
        if (r.ok) enviado = true;
        else if (r.status !== 503) throw new Error(String(r.status));
      }
      // servidor sem provedor de e-mail: envia pelo FormSubmit
      if (!enviado) {
        enviado = await enviarContato({
          nome: texto("nome"), sobrenome: texto("sobrenome"), email: texto("email"), empresa: texto("empresa"),
          segmento: texto("segmento"), cargo: texto("cargo"), pais: texto("pais"), telefone: texto("telefone"),
          origem: texto("origem"), mensagem: texto("mensagem"), optin: Boolean(dados.optin), honey: texto("site"),
        });
      }
      if (!enviado) throw new Error("envio");
      form.reset();
      setEstado("ok");
    } catch {
      setEstado("erro");
    }
  };

  return (
    <div className={styles.cartao}>
      <p className={styles.titulo}>{c.formTitulo}</p>
      {estado === "ok" ? (
        <div className={styles.ok} role="status">
          <svg width="32" height="32" viewBox="0 0 24 24" aria-hidden><circle cx="12" cy="12" r="11" fill="none" stroke="currentColor" strokeWidth="1.6" /><path d="M7 12.5l3.2 3.2L17 9" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
          <p>{c.sucesso}</p>
          <button type="button" className={styles.link} onClick={() => setEstado("livre")} tabIndex={tab}>Enviar outra mensagem</button>
        </div>
      ) : (
        <form className={styles.form} onSubmit={enviar}>
          {/* campo invisível contra robôs: pessoas não veem nem preenchem */}
          <input name="site" type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ position: "absolute", left: "-9999px", width: 1, height: 1, opacity: 0 }} />
          <input name="nome" placeholder={c.campos.nome} aria-label={c.campos.nome} autoComplete="given-name" required tabIndex={tab} />
          <input name="sobrenome" placeholder={c.campos.sobrenome} aria-label={c.campos.sobrenome} autoComplete="family-name" required tabIndex={tab} />
          <input name="email" type="email" placeholder={c.campos.email} aria-label={c.campos.email} autoComplete="email" required tabIndex={tab} />
          <input name="empresa" placeholder={c.campos.empresa} aria-label={c.campos.empresa} autoComplete="organization" required tabIndex={tab} />
          <select name="segmento" aria-label={c.campos.segmento} required defaultValue="" tabIndex={tab}>
            <option value="" disabled>{c.campos.segmento}</option>
            {c.segmentos.map((s) => <option key={s}>{s}</option>)}
          </select>
          <input name="cargo" placeholder={c.campos.cargo} aria-label={c.campos.cargo} autoComplete="organization-title" tabIndex={tab} />
          <div className={`${styles.telefone} ${styles.cheio}`}>
            <select name="pais" aria-label="País" defaultValue={c.paises[0]} tabIndex={tab}>
              {c.paises.map((p) => <option key={p}>{p}</option>)}
            </select>
            <input name="telefone" type="tel" inputMode="tel" placeholder={c.campos.telefone} aria-label={c.campos.telefone} autoComplete="tel-national" required tabIndex={tab} />
          </div>
          <input className={styles.cheio} name="origem" placeholder={c.campos.origem} aria-label={c.campos.origem} required tabIndex={tab} />
          <textarea className={styles.cheio} name="mensagem" rows={3} placeholder={c.campos.mensagem} aria-label={c.campos.mensagem} tabIndex={tab} />
          <label className={`${styles.optin} ${styles.cheio}`}>
            <input type="checkbox" name="optin" tabIndex={tab} />
            <span>{c.optin}</span>
          </label>
          <p className={`${styles.nota} ${styles.cheio}`}>{c.privacidade}</p>
          {estado === "erro" && <p className={`${styles.erro} ${styles.cheio}`} role="alert">{c.erro}</p>}
          <button type="submit" className={`${styles.enviar} ${styles.cheio}`} disabled={estado === "enviando"} tabIndex={tab}>
            {estado === "enviando" ? c.enviando : c.enviar}
          </button>
        </form>
      )}
    </div>
  );
}
