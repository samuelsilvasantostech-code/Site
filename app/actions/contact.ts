"use server";

import { headers } from "next/headers";

import { CONTACT_MIN_FILL_MS } from "@/lib/constants";
import { createRateLimiter } from "@/lib/rate-limit";
import { contactSchema, type ContactInput } from "@/lib/schemas/contact";

/** No máximo 5 envios por IP a cada 10 minutos (por instância da função). */
const allowContact = createRateLimiter({ limit: 5, windowMs: 10 * 60_000 });

async function clientIp() {
  const list = await headers();
  return (
    list.get("x-real-ip") ?? list.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "desconhecido"
  );
}

export type ContactResult =
  | { status: "ok" }
  | { status: "invalid"; fieldErrors: Partial<Record<keyof ContactInput, string>> }
  | { status: "not-configured" }
  | { status: "too-fast" }
  | { status: "error" };

/**
 * Recebe a solicitação de diagnóstico, valida no servidor e encaminha ao
 * endpoint de formulários (Formspree), que entrega por e-mail.
 *
 * O endpoint fica em `FORMSPREE_ENDPOINT`, variável de servidor nunca exposta
 * ao navegador. Sem ela, a função responde "not-configured" e o site avisa a
 * pessoa, em vez de fingir que a mensagem foi enviada. Nada é armazenado aqui.
 */
export async function sendContact(input: unknown): Promise<ContactResult> {
  // Muitas tentativas do mesmo IP: pede para aguardar (mesma resposta do envio rápido).
  if (!allowContact(await clientIp())) return { status: "too-fast" };

  const parsed = contactSchema.safeParse(input);

  if (!parsed.success) {
    const fieldErrors: Partial<Record<keyof ContactInput, string>> = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0] as keyof ContactInput;
      fieldErrors[key] ??= issue.message;
    }
    return { status: "invalid", fieldErrors };
  }

  const { website, startedAt, consent: _consent, ...lead } = parsed.data;

  // Honeypot preenchido: robô. Responde como sucesso para não dar pistas,
  // mas não encaminha nada (pessoas não veem esse campo).
  if (website) return { status: "ok" };

  // Envio rápido demais: provável robô, mas pode ser alguém com preenchimento
  // automático. Nunca fingimos sucesso: pedimos para tentar de novo.
  if (Date.now() - startedAt < CONTACT_MIN_FILL_MS) return { status: "too-fast" };

  const endpoint = process.env.FORMSPREE_ENDPOINT;
  if (!endpoint) return { status: "not-configured" };

  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: { Accept: "application/json", "Content-Type": "application/json" },
      body: JSON.stringify({
        ...lead,
        _replyto: lead.email,
        _subject: `Solicitação de diagnóstico: ${lead.service}`,
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (response.ok) return { status: "ok" };
    // Sem dados pessoais no log: só o status, para perceber endpoint revogado ou cota esgotada.
    console.error(`[contato] Formspree respondeu ${response.status}`);
    return { status: "error" };
  } catch (error) {
    console.error("[contato] falha ao enviar ao Formspree:", (error as Error).name);
    return { status: "error" };
  }
}
