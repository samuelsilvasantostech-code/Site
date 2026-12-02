/**
 * Limite de tentativas por chave (ex.: IP) em janela deslizante, em memória.
 *
 * É uma barreira de melhor esforço: cada instância da função guarda a própria
 * contagem (a Vercel reaproveita instâncias, então ela segura a maior parte do
 * abuso simples). Para um limite global, crie também uma regra de Rate Limit
 * no Vercel Firewall para `POST /contato`.
 */
export function createRateLimiter({ limit, windowMs }: { limit: number; windowMs: number }) {
  const hits = new Map<string, number[]>();

  return function isAllowed(key: string, now = Date.now()) {
    const recent = (hits.get(key) ?? []).filter((time) => now - time < windowMs);

    // Limpa chaves antigas de vez em quando, para a memória não crescer.
    if (hits.size > 5_000) {
      for (const [k, times] of hits) {
        if (times.every((time) => now - time >= windowMs)) hits.delete(k);
      }
    }

    if (recent.length >= limit) {
      hits.set(key, recent);
      return false;
    }
    recent.push(now);
    hits.set(key, recent);
    return true;
  };
}
