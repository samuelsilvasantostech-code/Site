"use client";

/**
 * Ponto único de importação do GSAP. Registra os plugins uma vez e reexporta,
 * para que nenhum componente importe "gsap" diretamente sem os plugins.
 * O SplitText não entra aqui: só o ScrollReveal o usa, e ele o carrega sob
 * demanda (com o navegador ocioso), fora do pacote inicial de todas as páginas.
 */
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export { gsap, ScrollTrigger, useGSAP };
