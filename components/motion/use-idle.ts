"use client";

import { useEffect, useState } from "react";

/**
 * `true` quando o navegador fica ocioso depois da hidratação. Com `afterLoad`,
 * só começa a esperar depois do evento `load` (imagens, fontes e scripts
 * iniciais já baixados), para não disputar banda e CPU com o carregamento.
 * `timeout` é o máximo de espera pelo ócio, em milissegundos.
 */
export function useIdle({ timeout = 1500, afterLoad = false } = {}) {
  const [idle, setIdle] = useState(false);

  useEffect(() => {
    let idleId: number | undefined;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const schedule = () => {
      if ("requestIdleCallback" in window) {
        idleId = window.requestIdleCallback(() => setIdle(true), { timeout });
      } else {
        timer = setTimeout(() => setIdle(true), 300);
      }
    };

    if (!afterLoad || document.readyState === "complete") schedule();
    else window.addEventListener("load", schedule, { once: true });

    return () => {
      window.removeEventListener("load", schedule);
      if (idleId !== undefined) window.cancelIdleCallback(idleId);
      if (timer !== undefined) clearTimeout(timer);
    };
  }, [timeout, afterLoad]);

  return idle;
}
