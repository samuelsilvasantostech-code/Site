"use client";

import { useEffect, useRef, useState } from "react";
import type { SplitText as SplitTextPlugin } from "gsap/SplitText";

import { gsap, ScrollTrigger, useGSAP } from "./gsap";
import { useIdle } from "./use-idle";

/** Easing padrão da marca, o mesmo de `--ease` no CSS. */
const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";
const START = "top 85%";

/**
 * Animações de entrada ligadas à rolagem, montadas uma vez por página (no template):
 * - `data-split`: título revelado linha a linha, saindo de trás de uma máscara;
 * - `data-animate`: fade-in com leve deslocamento para cima;
 * - `data-scrub-line`: linha que se desenha conforme a seção atravessa a tela;
 * - `data-parallax`: deslocamento em velocidade diferente da página.
 *
 * O estado oculto só existe depois que este script roda (sem JavaScript, tudo
 * aparece). Ao chegar por âncora (/servicos#integracao, links do rodapé), o
 * que já está na tela ou acima dela aparece pronto, sem áreas vazias.
 *
 * As animações só são montadas com o navegador ocioso, depois que o React
 * terminou de hidratar a página (alterar o DOM antes causaria divergência de
 * hidratação). O que já está na tela nesse momento fica como está. O plugin
 * SplitText também só é baixado e registrado nesse momento.
 */
export function ScrollReveal() {
  const idle = useIdle({ timeout: 1200 });
  const [ready, setReady] = useState(false);
  const splitText = useRef<typeof SplitTextPlugin | null>(null);

  useEffect(() => {
    if (!idle) return;
    let alive = true;
    import("gsap/SplitText")
      .then(({ SplitText }) => {
        gsap.registerPlugin(SplitText);
        splitText.current = SplitText;
      })
      // Sem o plugin, os títulos só não ganham a revelação por linha.
      .catch(() => {})
      .finally(() => {
        if (alive) setReady(true);
      });
    return () => {
      alive = false;
    };
  }, [idle]);

  useGSAP(
    () => {
      if (!ready) return;
      const SplitText = splitText.current;
      const reveals: { el: Element; tween: gsap.core.Animation }[] = [];
      // Já visível agora: não esconde para animar de novo.
      const onScreen = (el: Element) => el.getBoundingClientRect().top < window.innerHeight;

      gsap.utils.toArray<HTMLElement>("[data-split]").forEach((heading) => {
        if (!SplitText || onScreen(heading)) return;
        SplitText.create(heading, {
          type: "lines",
          mask: "lines",
          linesClass: "split-line",
          autoSplit: true,
          // O leitor de tela lê o título inteiro, não as linhas soltas.
          aria: "auto",
          onSplit: (self) => {
            const tween = gsap.from(self.lines, {
              yPercent: 100,
              duration: 0.9,
              ease: EASE,
              stagger: 0.08,
              scrollTrigger: { trigger: heading, start: START, once: true },
            });
            reveals.push({ el: heading, tween });
            return tween;
          },
        });
      });

      gsap.utils.toArray<HTMLElement>("[data-animate]").forEach((el) => {
        if (onScreen(el)) return;
        const tween = gsap.from(el, {
          opacity: 0,
          y: 24,
          // `data-animate="scale"`: blocos que também crescem levemente (0.96 → 1).
          scale: el.dataset.animate === "scale" ? 0.96 : 1,
          duration: 0.9,
          ease: EASE,
          // Itens vizinhos que entram juntos ganham um pequeno atraso em cascata.
          delay: Number(el.dataset.animateDelay ?? 0),
          scrollTrigger: { trigger: el, start: START, once: true },
        });
        reveals.push({ el, tween });
      });

      gsap.utils.toArray<HTMLElement>("[data-scrub-line]").forEach((line) => {
        gsap.fromTo(
          line,
          {
            scaleY: line.dataset.scrubLine === "y" ? 0 : 1,
            scaleX: line.dataset.scrubLine === "y" ? 1 : 0,
          },
          {
            scaleX: 1,
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: line.closest("section") ?? line,
              start: "top 70%",
              end: "bottom 60%",
              scrub: 0.6,
            },
          },
        );
      });

      // `data-parallax="0.1"`: desloca o elemento em velocidade diferente da página.
      gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
        const speed = Number(el.dataset.parallax) || 0.1;
        gsap.fromTo(
          el,
          { yPercent: -speed * 100 },
          {
            yPercent: speed * 100,
            ease: "none",
            scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true },
          },
        );
      });

      /** Termina na hora as entradas do que já está na tela ou acima dela. */
      const settle = () => {
        const limit = window.innerHeight;
        for (const { el, tween } of reveals) {
          if (el.getBoundingClientRect().top < limit) tween.progress(1);
        }
      };

      /** Espera a rolagem até a âncora parar e então acomoda a tela. */
      let frame = 0;
      const settleAfterScroll = () => {
        cancelAnimationFrame(frame);
        let last = -1;
        let still = 0;
        const check = () => {
          const y = window.scrollY;
          still = y === last ? still + 1 : 0;
          last = y;
          if (still >= 6) settle();
          else frame = requestAnimationFrame(check);
        };
        frame = requestAnimationFrame(check);
      };

      const onClick = (event: MouseEvent) => {
        const link = (event.target as Element | null)?.closest?.("a[href*='#']");
        if (link) settleAfterScroll();
      };

      if (window.location.hash) settleAfterScroll();
      window.addEventListener("hashchange", settleAfterScroll);
      document.addEventListener("click", onClick, true);
      ScrollTrigger.refresh();

      return () => {
        cancelAnimationFrame(frame);
        window.removeEventListener("hashchange", settleAfterScroll);
        document.removeEventListener("click", onClick, true);
      };
    },
    { dependencies: [ready] },
  );

  return null;
}
