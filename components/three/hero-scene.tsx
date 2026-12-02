"use client";

import { Environment, Float, Lightformer, PerformanceMonitor } from "@react-three/drei";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useEffectEvent, useMemo, useRef, useState, type RefObject } from "react";
import * as THREE from "three";

import { hero } from "@/content/data";
import { cn } from "@/lib/utils";

import { CoreLogo } from "./core-logo";
import { SystemNetwork, type SceneState } from "./system-network";

export type SceneVariant = "hero" | "finale";

/** Inclinação máxima da cena seguindo o mouse (12°). */
const MAX_TILT = THREE.MathUtils.degToRad(12);

/** Poeira de fundo: dá profundidade sem chamar atenção. */
function Particles({ count }: { count: number }) {
  const points = useRef<THREE.Points>(null);
  const positions = useMemo(() => {
    // Gerador determinístico: a mesma "poeira" em toda visita.
    let seed = 7;
    const random = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };
    const array = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 4 + random() * 6;
      const theta = random() * Math.PI * 2;
      const phi = Math.acos(2 * random() - 1);
      array[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      array[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta) * 0.6;
      array[i * 3 + 2] = r * Math.cos(phi) - 4;
    }
    return array;
  }, [count]);

  useFrame((_, delta) => {
    if (points.current) points.current.rotation.y += delta * 0.015;
  });

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        color="#8A94A6"
        size={0.022}
        sizeAttenuation
        transparent
        opacity={0.5}
        depthWrite={false}
      />
    </points>
  );
}

/** Posição do container na página (topo absoluto e altura), medida fora do quadro. */
type Metrics = { top: number; height: number };

/**
 * Progresso da rolagem no estado da cena. No hero, 0 → 1 conforme ele sai
 * da tela (os sistemas se alinham). No fechamento, 1 → 0 conforme a seção
 * entra (os sistemas se reconectam em órbita). Usa só `scrollY` e a posição
 * já medida: nada de ler o layout a cada quadro.
 */
function readScroll(state: SceneState, metrics: Metrics, variant: SceneVariant) {
  if (metrics.height > 0) {
    const top = metrics.top - window.scrollY;
    const value = variant === "hero" ? -top / metrics.height : top / metrics.height;
    state.scroll = THREE.MathUtils.clamp(value, 0, 1);
  }
  return state.scroll;
}

/**
 * Mede o container uma vez e de novo só quando o layout muda: quando ele
 * muda de tamanho ou quando a página muda de altura (conteúdo carregado,
 * seções fixadas pelo GSAP), além do redimensionamento da janela.
 */
function useMetrics(container: RefObject<HTMLDivElement | null>) {
  const metrics = useRef<Metrics>({ top: 0, height: 0 });
  useEffect(() => {
    const el = container.current;
    if (!el) return;
    let frame = 0;
    const measure = () => {
      frame = 0;
      const rect = el.getBoundingClientRect();
      metrics.current = { top: rect.top + window.scrollY, height: rect.height };
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };
    measure();
    const observer = new ResizeObserver(schedule);
    observer.observe(el);
    observer.observe(document.body);
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("resize", schedule);
    };
  }, [container]);
  return metrics;
}

/**
 * Limita a cena a ~`fps` quadros por segundo (aparelhos fracos): com o
 * `frameloop="demand"`, só pede um quadro novo a cada intervalo.
 */
function FrameLimiter({ fps }: { fps: number }) {
  const invalidate = useThree((s) => s.invalidate);
  useEffect(() => {
    // Folga de 2 ms para não perder o quadro por arredondamento do relógio.
    const interval = 1000 / fps - 2;
    let last = 0;
    let id = 0;
    const tick = (now: number) => {
      if (now - last >= interval) {
        last = now;
        invalidate();
      }
      id = requestAnimationFrame(tick);
    };
    id = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(id);
  }, [fps, invalidate]);
  return null;
}

function dampCameraZ(camera: THREE.Camera, target: number, delta: number) {
  camera.position.z = THREE.MathUtils.damp(camera.position.z, target, 6, delta);
}

/**
 * A cena: núcleo + sistemas, deslocada para a direita em telas largas (o texto
 * ocupa a esquerda). Inclina na direção do mouse e, ao rolar, a câmera recua.
 */
function Rig({
  state,
  metrics,
  labelsRef,
  glass,
  variant,
}: {
  state: RefObject<SceneState>;
  metrics: RefObject<Metrics>;
  labelsRef: RefObject<HTMLDivElement | null>;
  glass: boolean;
  variant: SceneVariant;
}) {
  const group = useRef<THREE.Group>(null);
  const frameGroup = useRef<THREE.Group>(null);
  const viewport = useThree((s) => s.viewport);
  const wide = viewport.aspect > 1.15;
  const finale = variant === "finale";
  // Hero: à direita no desktop; em telas estreitas encolhe e sobe, longe do
  // texto. Fechamento: centralizada, atrás do título.
  const offset: [number, number, number] = finale
    ? [0, 0.1, -1.5]
    : wide
      ? [viewport.width * 0.27, 0.15, 0]
      : [0, viewport.height * 0.33, 0];
  const scale = finale ? (wide ? 1.55 : 0.9) : wide ? 1 : 0.5;

  useFrame((frame, delta) => {
    const scroll = readScroll(state.current, metrics.current, variant);
    // Ao rolar, a câmera recua e a cena "abre espaço" para a seção seguinte.
    dampCameraZ(frame.camera, 10 + scroll * 4, delta);

    // A cena vem para o centro conforme os sistemas se alinham.
    const outer = frameGroup.current;
    if (outer && !finale) {
      outer.position.x = offset[0] * (1 - Math.min(scroll / 0.85, 1) * 0.85);
    }

    const g = group.current;
    if (!g) return;
    g.rotation.y = THREE.MathUtils.damp(g.rotation.y, frame.pointer.x * MAX_TILT, 3, delta);
    g.rotation.x = THREE.MathUtils.damp(g.rotation.x, -frame.pointer.y * MAX_TILT, 3, delta);
  });

  return (
    <group ref={frameGroup} position={offset} scale={scale}>
      <group ref={group}>
        <Float speed={1.2} rotationIntensity={0.25} floatIntensity={0.4}>
          <CoreLogo glass={glass} />
        </Float>
        <SystemNetwork labels={hero.diagram.nodes} state={state} labelsRef={labelsRef} animate />
      </group>
    </group>
  );
}

/** Partes internas do PMREMGenerator usadas para pré-compilar o filtro de reflexos. */
type PmremInternals = THREE.PMREMGenerator & {
  _setSize?: (cubeSize: number) => void;
  _allocateTargets?: () => THREE.WebGLRenderTarget;
  _ggxMaterial?: THREE.ShaderMaterial | null;
};

/**
 * Compila em paralelo o filtro (GGX) que o three.js usa para preparar o mapa de
 * reflexos. É um shader pesado (laço de 256 amostras) e, sem isto, compila de
 * forma síncrona e trava a página por mais de um segundo. Compila no mesmo
 * estado da filtragem (render target, sem tone mapping), então o programa fica
 * no cache e é reaproveitado. Depende da interface interna do PMREMGenerator:
 * se ela mudar numa versão futura do three.js, não faz nada.
 * Devolve a limpeza, a ser chamada depois que os reflexos estiverem prontos.
 */
async function precompileReflections(gl: THREE.WebGLRenderer, cubeSize: number) {
  const generator = new THREE.PMREMGenerator(gl) as PmremInternals;
  if (!generator._setSize || !generator._allocateTargets) return () => generator.dispose();
  generator._setSize(cubeSize);
  const target = generator._allocateTargets();
  const material = generator._ggxMaterial;
  const cleanup = () => {
    target.dispose();
    generator.dispose();
  };
  if (!material) return cleanup;

  // Os atributos da geometria entram na chave do cache: só `position`, sem
  // normais, como os planos da filtragem.
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(new Float32Array(9), 3));
  const mesh = new THREE.Mesh(geometry, material);
  const previous = gl.getRenderTarget();
  gl.setRenderTarget(target);
  const ready = gl.compileAsync(mesh, new THREE.OrthographicCamera());
  gl.setRenderTarget(previous);
  await ready;
  return () => {
    mesh.geometry.dispose();
    cleanup();
  };
}

/**
 * Compila os shaders de todos os materiais em paralelo (KHR_parallel_shader_compile)
 * antes do primeiro quadro. Sem isso, o primeiro render trava a página
 * enquanto o driver compila cada material, um por vez.
 */
function WarmUp({ envResolution, onDone }: { envResolution: number; onDone: () => void }) {
  const gl = useThree((s) => s.gl);
  const scene = useThree((s) => s.scene);
  const camera = useThree((s) => s.camera);
  const finish = useEffectEvent(onDone);

  useEffect(() => {
    let alive = true;
    let release = () => {};
    const run = async () => {
      try {
        // Primeiro o filtro dos reflexos: o mapa é gerado durante a compilação da cena.
        release = await precompileReflections(gl, envResolution);
        await gl.compileAsync(scene, camera);
      } catch {
        // Segue mesmo assim: o primeiro quadro compila do jeito normal.
      }
      try {
        release();
      } catch {
        // O contexto WebGL pode já ter sido descartado no desmonte.
      }
      if (alive) finish();
    };
    void run();
    return () => {
      alive = false;
    };
  }, [gl, scene, camera, envResolution]);

  return null;
}

type HeroSceneProps = {
  /** `hero` (abertura) ou `finale` (chamada final, sistemas se reconectando). */
  variant?: SceneVariant;
  /** `low` no celular: sem refração, menos partículas e resolução menor. */
  quality?: "high" | "low";
  /** Aparelho fraco: limita a cena a ~30 quadros por segundo. */
  lowPower?: boolean;
  onReady?: () => void;
  /** A máquina não sustenta a cena: volta para a ilustração estática. */
  onFallback?: () => void;
};

/** A resolução sobe e desce em passos de 0,25×, entre 1× e o teto. */
const DPR_STEP = 0.25;
/** Quantas trocas de resolução antes de fixar uma e parar de medir. */
const MAX_FLIPFLOPS = 3;
/** Faixa de fps (abaixo: reduz; acima: aumenta) quando a cena está limitada a 30 fps. */
const LOW_POWER_BOUNDS = (): [number, number] => [20, 28];

export default function HeroScene({
  variant = "hero",
  quality = "high",
  lowPower = false,
  onReady,
  onFallback,
}: HeroSceneProps) {
  const low = quality === "low";
  const container = useRef<HTMLDivElement>(null);
  const labelsRef = useRef<HTMLDivElement>(null);
  const state = useRef<SceneState>({ scroll: 0, hovered: -1 });
  const metrics = useMetrics(container);
  const [visible, setVisible] = useState(true);
  // Só começa a desenhar depois que os shaders estão compilados.
  const [warm, setWarm] = useState(false);
  // Teto da resolução: nunca acima da tela (em tela 1× não renderiza a 1,5×).
  // O fechamento fica atrás de um véu, com opacidade reduzida: 1,25× basta.
  const [maxDpr] = useState(() => {
    const cap = low || variant === "finale" ? 1.25 : 1.5;
    return Math.max(1, Math.min(window.devicePixelRatio || 1, cap));
  });
  // Antialias (MSAA) só vale a pena em resolução baixa; a partir de 1,5× ou na
  // versão leve, o custo não compensa. Definido na criação do contexto.
  const antialias = !low && maxDpr < 1.5;
  const envResolution = low ? 64 : 128;
  const [dpr, setDprState] = useState(maxDpr);
  const dprRef = useRef(maxDpr);
  const slowRef = useRef(0);
  const setDpr = (value: number) => {
    dprRef.current = value;
    setDprState(value);
  };
  const active = visible && warm;

  // Pausa a renderização quando o hero sai da tela (economiza bateria e CPU).
  useEffect(() => {
    const el = container.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={container} className="absolute inset-0">
      <Canvas
        frameloop={active ? (lowPower ? "demand" : "always") : "never"}
        dpr={dpr}
        camera={{ position: [0, 0, 10], fov: 35 }}
        gl={{ antialias, alpha: true, powerPreference: "high-performance" }}
      >
        {active && lowPower && <FrameLimiter fps={30} />}
        <WarmUp
          envResolution={envResolution}
          onDone={() => {
            setWarm(true);
            onReady?.();
          }}
        />
        <PerformanceMonitor
          flipflops={MAX_FLIPFLOPS}
          bounds={lowPower ? LOW_POWER_BOUNDS : undefined}
          onIncline={() => setDpr(Math.min(maxDpr, dprRef.current + DPR_STEP))}
          onDecline={() => {
            // Primeiro reduz a resolução, em passos; se continuar lento já em 1×, desiste.
            if (dprRef.current > 1) setDpr(Math.max(1, dprRef.current - DPR_STEP));
            else if (++slowRef.current >= 2) onFallback?.();
          }}
          // Oscilou demais: fixa no degrau de baixo e para de medir.
          onFallback={() => setDpr(Math.max(1, dprRef.current - DPR_STEP))}
        />
        <ambientLight intensity={0.35} />
        <directionalLight position={[4, 6, 6]} intensity={1.5} />
        <pointLight position={[-5, -2, 4]} intensity={10} color="#00E0C6" distance={14} />
        <pointLight position={[5, 3, -2]} intensity={26} color="#2F6BFF" distance={16} />

        <Rig
          state={state}
          metrics={metrics}
          labelsRef={labelsRef}
          glass={!low && variant === "hero"}
          variant={variant}
        />
        <Particles count={low ? 60 : 160} />

        {/* Reflexos: luzes de estúdio geradas na hora, sem baixar imagens. */}
        <Environment resolution={envResolution}>
          <Lightformer form="rect" intensity={3} position={[0, 6, -4]} scale={[12, 2, 1]} />
          <Lightformer
            form="rect"
            intensity={1.2}
            color="#00E0C6"
            position={[-6, 0, 2]}
            rotation-y={Math.PI / 2}
            scale={[8, 2, 1]}
          />
          <Lightformer
            form="rect"
            intensity={3}
            color="#2F6BFF"
            position={[6, -1, 1]}
            rotation-y={-Math.PI / 2}
            scale={[8, 2, 1]}
          />
          <Lightformer form="ring" intensity={1.6} position={[0, 0, 8]} scale={4} />
        </Environment>
      </Canvas>

      {/* Rótulos dos sistemas, na mesma ordem dos nós. */}
      <div
        ref={labelsRef}
        className={cn(
          "pointer-events-none absolute inset-0 overflow-hidden max-md:hidden",
          variant === "finale" && "hidden",
        )}
      >
        {hero.diagram.nodes.map((name) => (
          <span key={name} className="node-label">
            {name}
          </span>
        ))}
      </div>
    </div>
  );
}
