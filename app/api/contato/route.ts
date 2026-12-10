import nodemailer from "nodemailer";
import { CONTATO_EMAIL } from "@/lib/formsubmit";

/**
 * Recebe o formulário de contato (POST JSON) e envia um e-mail para o comercial da Iungo (CONTATO_EMAIL, fixo no código).
 * O provedor de envio vem de variáveis de ambiente (veja .env.example).
 * Sem provedor configurado, responde 503 "nao-configurado" e o formulário envia pelo FormSubmit, direto do navegador.
 * Configuração:
 * no computador, em .env.local; no site publicado, em Vercel > Settings > Environment Variables.
 *
 * Provedores aceitos (EMAIL_PROVEDOR):
 * - "smtp":   qualquer servidor SMTP (Google Workspace, Microsoft 365, SendGrid, Amazon SES...)
 * - "resend": API da Resend (só precisa de RESEND_API_KEY)
 */

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const LIMITES: Record<string, number> = {
  nome: 80, sobrenome: 80, email: 160, empresa: 120, segmento: 60, cargo: 100,
  pais: 40, telefone: 40, origem: 200, mensagem: 4000,
};
const OBRIGATORIOS = ["nome", "sobrenome", "email", "empresa", "segmento", "telefone", "origem"];

const ROTULOS: [string, string][] = [
  ["nome", "Nome"], ["sobrenome", "Sobrenome"], ["email", "E-mail"], ["empresa", "Empresa"],
  ["segmento", "Segmento"], ["cargo", "Cargo"], ["telefone", "Telefone"], ["origem", "Como conheceu a Iungo"],
  ["optin", "Aceita receber novidades"], ["mensagem", "Mensagem"],
];

const env = (k: string) => (process.env[k] || "").trim();
const escapar = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

function resposta(status: number, corpo: Record<string, unknown>) {
  return Response.json(corpo, { status, headers: { "Cache-Control": "no-store" } });
}

export async function POST(req: Request) {
  let bruto: Record<string, unknown>;
  try {
    bruto = await req.json();
  } catch {
    return resposta(400, { ok: false, erro: "formato" });
  }

  // Campo invisível para robôs: pessoas nunca preenchem. Se vier preenchido, finge sucesso e descarta.
  if (typeof bruto.site === "string" && bruto.site.trim()) return resposta(200, { ok: true });

  const d: Record<string, string> = {};
  for (const [campo, max] of Object.entries(LIMITES)) {
    const v = typeof bruto[campo] === "string" ? (bruto[campo] as string).trim() : "";
    if (v.length > max) return resposta(400, { ok: false, erro: "tamanho", campo });
    d[campo] = v;
  }
  for (const c of OBRIGATORIOS) if (!d[c]) return resposta(400, { ok: false, erro: "obrigatorio", campo: c });
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email)) return resposta(400, { ok: false, erro: "email" });

  d.telefone = `${d.pais.replace(/^.*\((\+\d+)\).*$/, "$1")} ${d.telefone}`.trim();
  d.optin = bruto.optin ? "Sim" : "Não";

  // destinatário fixo: o comercial da Iungo (mesmo endereço do envio pelo FormSubmit)
  const para = [CONTATO_EMAIL];
  const provedor = env("EMAIL_PROVEDOR").toLowerCase();
  const de = env("CONTATO_DE") || env("SMTP_USUARIO");
  if (!provedor || !de) {
    // sem provedor no servidor: o formulário usa o FormSubmit no navegador
    return resposta(503, { ok: false, erro: "nao-configurado" });
  }

  const assunto = `${env("CONTATO_ASSUNTO") || "Novo contato pelo site"}: ${d.nome} ${d.sobrenome} (${d.empresa})`;
  const texto = ROTULOS.filter(([k]) => d[k]).map(([k, r]) => `${r}: ${d[k]}`).join("\n");
  const html =
    `<table cellpadding="6" style="font-family:Arial,sans-serif;font-size:14px;color:#131927;border-collapse:collapse">` +
    ROTULOS.filter(([k]) => d[k])
      .map(([k, r]) => `<tr><td style="color:#4A5260;vertical-align:top;white-space:nowrap"><b>${r}</b></td><td>${escapar(d[k]).replace(/\n/g, "<br>")}</td></tr>`)
      .join("") +
    `</table>`;
  const responderPara = `${d.nome} ${d.sobrenome} <${d.email}>`;

  try {
    if (provedor === "smtp") {
      const porta = Number(env("SMTP_PORTA") || 587);
      const transporte = nodemailer.createTransport({
        host: env("SMTP_HOST"),
        port: porta,
        secure: env("SMTP_SEGURO") ? env("SMTP_SEGURO") === "true" : porta === 465,
        auth: { user: env("SMTP_USUARIO"), pass: env("SMTP_SENHA") },
      });
      await transporte.sendMail({ from: de, to: para, replyTo: responderPara, subject: assunto, text: texto, html });
    } else if (provedor === "resend") {
      const r = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${env("RESEND_API_KEY")}`, "Content-Type": "application/json" },
        body: JSON.stringify({ from: de, to: para, reply_to: responderPara, subject: assunto, text: texto, html }),
      });
      if (!r.ok) throw new Error(`Resend ${r.status}: ${await r.text()}`);
    } else {
      console.error(`[contato] EMAIL_PROVEDOR inválido: "${provedor}" (use smtp ou resend).`);
      return resposta(503, { ok: false, erro: "nao-configurado" });
    }
  } catch (e) {
    console.error("[contato] Falha no envio:", e);
    return resposta(502, { ok: false, erro: "envio" });
  }

  return resposta(200, { ok: true });
}
