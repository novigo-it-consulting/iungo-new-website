/**
 * Envio do formulário de contato pelo FormSubmit, disparado no navegador.
 * O destinatário fica só aqui. Nenhum campo do formulário escolhe o e-mail.
 *
 * O site anterior (formulário de demonstração) já usava este provedor e este
 * endereço. Não há variável de ambiente: o POST sai do browser, com
 * application/x-www-form-urlencoded, para o FormSubmit reconhecer a origem
 * já ativada. JSON dispara preflight CORS e o Chrome cancela o envio.
 * Este módulo não inventa Origin, Referer nem `_url`, e não envia `_captcha`.
 *
 * _honey preenchido faz o FormSubmit descartar o envio.
 */

export const CONTATO_EMAIL = "comercial@iungo-ai.com";

export const FORMSUBMIT_ENDPOINT = `https://formsubmit.co/ajax/${CONTATO_EMAIL}`;

const FORMSUBMIT_TIMEOUT_MS = 15_000;

export type ContatoEnvio = {
  nome: string;
  sobrenome: string;
  email: string;
  empresa: string;
  segmento: string;
  cargo: string;
  pais: string;
  telefone: string;
  origem: string;
  mensagem: string;
  optin: boolean;
  honey: string;
};

export function corpoFormSubmit(dados: ContatoEnvio): URLSearchParams {
  const params = new URLSearchParams();
  const definir = (chave: string, valor: string) => {
    const texto = valor.trim();
    if (texto) params.set(chave, texto);
  };

  definir("Nome", dados.nome);
  definir("Sobrenome", dados.sobrenome);
  definir("E-mail", dados.email);
  definir("Empresa", dados.empresa);
  definir("Segmento", dados.segmento);
  definir("Cargo", dados.cargo);
  definir(
    "Telefone",
    `${dados.pais.replace(/^.*\((\+\d+)\).*$/, "$1")} ${dados.telefone}`,
  );
  definir("Como conheceu a Iungo", dados.origem);
  params.set("Aceita receber novidades", dados.optin ? "Sim" : "Não");
  definir("Mensagem", dados.mensagem);

  params.set("_replyto", dados.email.trim());
  params.set(
    "_subject",
    `Novo contato pelo site: ${dados.nome.trim()} ${dados.sobrenome.trim()} (${dados.empresa.trim()})`,
  );
  params.set("_template", "table");
  params.set("_honey", dados.honey);

  return params;
}

function envioAceito(body: unknown): boolean {
  if (typeof body !== "object" || body === null) return false;
  const { success } = body as { success?: unknown };
  return success === true || success === "true";
}

export async function enviarContato(dados: ContatoEnvio): Promise<boolean> {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), FORMSUBMIT_TIMEOUT_MS);

  try {
    const response = await fetch(FORMSUBMIT_ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded;charset=UTF-8",
        Accept: "application/json",
      },
      body: corpoFormSubmit(dados),
      signal: controller.signal,
    });

    let body: unknown;
    try {
      body = await response.json();
    } catch {
      return false;
    }

    return response.ok && envioAceito(body);
  } catch {
    return false;
  } finally {
    clearTimeout(timeoutId);
  }
}
