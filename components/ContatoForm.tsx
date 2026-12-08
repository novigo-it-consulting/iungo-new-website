"use client";

import { useState } from "react";
import { contato } from "@/content/site";
import { enviarContato } from "@/lib/formsubmit";
import styles from "./ContatoForm.module.css";

type Estado = "livre" | "enviando" | "ok" | "erro";

/**
 * Formulário de contato em cartão (nome, sobrenome, e-mail, empresa, segmento, cargo,
 * telefone com país, origem, mensagem e aceite de comunicações).
 * O envio sai do navegador para o FormSubmit (comercial@iungo-ai.com).
 */
export function ContatoForm({ ativo = true }: { ativo?: boolean }) {
  const c = contato;
  const [estado, setEstado] = useState<Estado>("livre");
  const tab = ativo ? 0 : -1;

  const enviar = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const dados = new FormData(form);
    const texto = (nome: string) => {
      const valor = dados.get(nome);
      return typeof valor === "string" ? valor.trim() : "";
    };
    setEstado("enviando");
    const ok = await enviarContato({
      nome: texto("nome"),
      sobrenome: texto("sobrenome"),
      email: texto("email"),
      empresa: texto("empresa"),
      segmento: texto("segmento"),
      cargo: texto("cargo"),
      pais: texto("pais"),
      telefone: texto("telefone"),
      origem: texto("origem"),
      mensagem: texto("mensagem"),
      optin: dados.get("optin") != null,
      honey: texto("_honey"),
    });
    if (!ok) {
      setEstado("erro");
      return;
    }
    form.reset();
    setEstado("ok");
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
          {/*
            Honeypot (_honey): depois dos campos reais. No desktop o gerenciador
            de senhas preenche o primeiro input; se esse for o honeypot, o
            FormSubmit descarta o envio. Não remover este campo.
          */}
          <div className={styles.honey} aria-hidden="true">
            <label>
              Não preencha
              <input
                type="text"
                name="_honey"
                defaultValue=""
                tabIndex={-1}
                autoComplete="off"
                autoCorrect="off"
                spellCheck={false}
                data-lpignore="true"
                data-1p-ignore="true"
              />
            </label>
          </div>
          {estado === "erro" && <p className={`${styles.erro} ${styles.cheio}`} role="alert">{c.erro}</p>}
          <button type="submit" className={`${styles.enviar} ${styles.cheio}`} disabled={estado === "enviando"} tabIndex={tab}>
            {estado === "enviando" ? c.enviando : c.enviar}
          </button>
        </form>
      )}
    </div>
  );
}
