"use client";

import { useRef, type ReactNode } from "react";

import { cn } from "@/lib/utils";

import { gsap, ScrollTrigger, useGSAP } from "./gsap";

/**
 * Faixa contínua. A velocidade acompanha a da rolagem (e volta ao normal
 * depois), com uma leve inclinação na direção do movimento. `reverse` corre
 * no sentido oposto.
 */
export function Marquee({
  children,
  reverse = false,
  duration = 50,
  className,
}: {
  children: ReactNode;
  reverse?: boolean;
  /** Segundos para uma volta completa. */
  duration?: number;
  className?: string;
}) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const track = root.current?.querySelector<HTMLElement>("[data-marquee-track]");
      if (!track) return;
      const loop = gsap.fromTo(
        track,
        { xPercent: reverse ? -50 : 0 },
        { xPercent: reverse ? 0 : -50, duration, ease: "none", repeat: -1 },
      );
      let boostTween: gsap.core.Tween | null = null;
      let resetTween: gsap.core.Tween | null = null;
      let skewReset: gsap.core.Tween | null = null;
      const skew = gsap.quickTo(track, "skewX", { duration: 0.6, ease: "power3" });
      const trigger = ScrollTrigger.create({
        trigger: root.current,
        start: "top bottom",
        end: "bottom top",
        onUpdate: (self) => {
          const velocity = self.getVelocity();
          const boost = gsap.utils.clamp(1, 6, 1 + Math.abs(velocity) / 400);
          boostTween?.kill();
          resetTween?.kill();
          skewReset?.kill();
          boostTween = gsap.to(loop, { timeScale: boost, duration: 0.2 });
          resetTween = gsap.to(loop, {
            timeScale: 1,
            duration: 1.2,
            delay: 0.2,
            ease: "power2.out",
          });
          skew(gsap.utils.clamp(-6, 6, (velocity / 300) * (reverse ? 1 : -1)));
          skewReset = gsap.delayedCall(0.15, () => skew(0));
        },
      });
      return () => {
        boostTween?.kill();
        resetTween?.kill();
        skewReset?.kill();
        trigger.kill();
        loop.kill();
      };
    },
    { scope: root, dependencies: [reverse, duration] },
  );

  return (
    <div ref={root} className={cn("marquee-mask overflow-hidden", className)}>
      {/* Conteúdo duplicado: a animação desloca 50% e recomeça sem salto. */}
      <div data-marquee-track className="marquee-track flex w-max will-change-transform">
        <div className="flex shrink-0">{children}</div>
        <div className="flex shrink-0" aria-hidden="true">
          {children}
        </div>
      </div>
    </div>
  );
}
