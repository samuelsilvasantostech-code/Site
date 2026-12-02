"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react";

import { useIdle } from "@/components/motion/use-idle";
import { cn } from "@/lib/utils";

/* A cena 3D (three.js) só é baixada no navegador, depois do resto da página. */
const HeroScene = dynamic(() => import("./hero-scene"), { ssr: false });

const subscribeNoop = () => () => {};

const WIDE = "(min-width: 768px)";

function subscribeWide(onChange: () => void) {
  const query = window.matchMedia(WIDE);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

/* Verificado uma vez só: cada teste cria um contexto WebGL, e o navegador limita quantos existem. */
let capableCache: boolean | undefined;

/**
 * WebGL emulado na CPU (SwiftShader, llvmpipe…): a cena travaria a página.
 * Nesses casos fica a ilustração em SVG.
 */
function isSoftwareRenderer(gl: WebGLRenderingContext | WebGL2RenderingContext) {
  const info = gl.getExtension("WEBGL_debug_renderer_info");
  const renderer = info ? String(gl.getParameter(info.UNMASKED_RENDERER_WEBGL)) : "";
  return /swiftshader|llvmpipe|software|basic render/i.test(renderer);
}

function detectCapable() {
  if (capableCache !== undefined) return capableCache;
  const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection
    ?.saveData;
  if (saveData) return (capableCache = false);
  try {
    const canvas = document.createElement("canvas");
    const gl = canvas.getContext("webgl2") ?? canvas.getContext("webgl");
    capableCache = Boolean(gl) && !isSoftwareRenderer(gl!);
    gl?.getExtension("WEBGL_lose_context")?.loseContext();
  } catch {
    capableCache = false;
  }
  return capableCache;
}

/** Telas a partir de 768px recebem a cena em qualidade alta; menores, a versão leve. */
function useWide() {
  return useSyncExternalStore(
    subscribeWide,
    () => window.matchMedia(WIDE).matches,
    () => false,
  );
}

/**
 * `true` quando dá para carregar a cena 3D: WebGL disponível e sem o modo de
 * economia de dados. Caso contrário, a ilustração em SVG fica no lugar.
 * No servidor, assume que não.
 */
function useCanRender3D() {
  return useSyncExternalStore(subscribeNoop, detectCapable, () => false);
}

/**
 * Aparelho fraco (até 4 núcleos ou até 4 GB de memória): a cena roda na versão
 * leve e limitada a ~30 quadros por segundo. `deviceMemory` só existe no Chromium.
 */
function detectWeak() {
  const nav = navigator as Navigator & { deviceMemory?: number };
  const cores = nav.hardwareConcurrency ?? 8;
  const memory = nav.deviceMemory ?? 8;
  return cores <= 4 || memory <= 4;
}

function useWeakDevice() {
  return useSyncExternalStore(subscribeNoop, detectWeak, () => false);
}

/**
 * Margem do "perto da tela": a cena monta dentro dela e é desmontada (libera o
 * contexto WebGL e a memória da GPU) quando passa um tempo fora dela. Assim o
 * hero e o fechamento quase nunca têm dois contextos WebGL vivos ao mesmo tempo.
 */
const NEAR_MARGIN = "100% 0px";
/** Espera antes de desmontar, para não recriar a cena ao rolar para lá e para cá. */
const UNMOUNT_DELAY = 2500;

/**
 * Visual do hero, em tela cheia: mostra a ilustração estática (`fallback`) de
 * imediato e a troca pela cena 3D quando ela fica pronta, com um leve zoom de
 * entrada. O three.js só é baixado depois do `load`, com o navegador ocioso. Sem WebGL, com WebGL emulado na CPU, com economia de dados ou se a
 * máquina não sustentar a cena, fica a ilustração.
 */
export function HeroVisual({
  fallback,
  variant = "hero",
}: {
  fallback: ReactNode;
  variant?: "hero" | "finale";
}) {
  const webgl = useCanRender3D();
  const wide = useWide();
  const weak = useWeakDevice();
  // three.js só começa a baixar depois do `load`, com o navegador ocioso:
  // não disputa banda nem CPU com o carregamento e a primeira interação.
  const idle = useIdle({ afterLoad: true, timeout: 4500 });
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  // A cena só existe perto da tela: o fechamento monta ao se aproximar e o
  // hero desmonta quando fica bem para trás.
  const root = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(variant === "hero");
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        clearTimeout(timer);
        if (entry.isIntersecting) {
          setNear(true);
          return;
        }
        timer = setTimeout(() => {
          setNear(false);
          // Ao voltar, a ilustração reaparece até a cena estar pronta de novo.
          setReady(false);
        }, UNMOUNT_DELAY);
      },
      { rootMargin: NEAR_MARGIN },
    );
    observer.observe(el);
    return () => {
      clearTimeout(timer);
      observer.disconnect();
    };
  }, []);
  const show3D = webgl && !failed && idle && near;
  // Celular fraco: versão leve a ~30 fps. A cena continua aparecendo.
  const lowPower = weak && !wide;

  return (
    <div ref={root} aria-hidden="true" className="absolute inset-0">
      <div
        className={cn(
          "absolute inset-0 transition-opacity duration-700 ease-brand",
          show3D && ready && "opacity-0",
        )}
      >
        {fallback}
      </div>
      {show3D && (
        <div
          className={cn(
            "absolute inset-0 scale-90 opacity-0 transition-[opacity,scale] duration-[1400ms] ease-brand",
            ready && "scale-100 opacity-100",
          )}
        >
          <HeroScene
            variant={variant}
            quality={wide && !lowPower ? "high" : "low"}
            lowPower={lowPower}
            onReady={() => setReady(true)}
            onFallback={() => setFailed(true)}
          />
        </div>
      )}
    </div>
  );
}
