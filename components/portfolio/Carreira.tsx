"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

export interface Etapa {
  id: string;
  /** Nome curto, escrito na muralha. */
  curto: string;
  nome: string;
  conteudo: ReactNode;
}

const ALTO = 44; // altura de cada muralha no desenho

// A carreira como um castro (fortaleza em degraus, no alto do morro): cada etapa é uma muralha, a mais antiga embaixo.
// A etapa que está sendo lida acende. Desenho em SVG, sem imagem.
export default function Carreira({ etapas, legenda }: { etapas: Etapa[]; legenda: string }) {
  const [ativa, setAtiva] = useState(0);
  const lista = useRef<HTMLOListElement>(null);
  const n = etapas.length;

  useEffect(() => {
    let quadro = 0;
    const olha = () => {
      quadro = 0;
      let k = 0;
      Array.from(lista.current?.children ?? []).forEach((li, i) => {
        if (li.getBoundingClientRect().top < innerHeight * 0.5) k = i;
      });
      setAtiva(k);
    };
    const rola = () => {
      if (!quadro) quadro = requestAnimationFrame(olha);
    };
    olha();
    addEventListener("scroll", rola, { passive: true });
    return () => {
      removeEventListener("scroll", rola);
      cancelAnimationFrame(quadro);
    };
  }, []);

  const muralha = (k: number) => {
    const nivel = n - 1 - k; // 0 é a base, a etapa mais antiga
    const rx = 204 - nivel * 34;
    const ry = rx * 0.27;
    const topo = 300 - nivel * ALTO;
    const pedras = 15 - nivel * 2;
    let juntas = `M${220 - rx} ${topo + ALTO / 2}a${rx} ${ry} 0 0 0 ${rx * 2} 0`;
    for (let fiada = 0; fiada < 2; fiada++) {
      for (let i = 0; i < pedras; i++) {
        const a = ((i + (fiada ? 0.5 : 0)) / pedras) * Math.PI;
        const x = 220 - Math.cos(a) * rx;
        const y = topo + Math.sin(a) * ry + (fiada * ALTO) / 2;
        juntas += `M${x.toFixed(1)} ${y.toFixed(1)}v${ALTO / 2}`;
      }
    }
    return (
      <g key={etapas[k].id} onClick={() => document.getElementById(etapas[k].id)?.scrollIntoView({ behavior: "smooth" })} className={k === ativa ? "muralha is-ativa" : "muralha"}>
        <path className="muralha-lado" d={`M${220 - rx} ${topo}v${ALTO}a${rx} ${ry} 0 0 0 ${rx * 2} 0v${-ALTO}`} />
        <path className="muralha-junta" d={juntas} />
        <ellipse className="muralha-topo" cx="220" cy={topo} rx={rx} ry={ry} />
        <text x="220" y={topo + ry + ALTO / 2 + 6}>
          {etapas[k].curto}
        </text>
      </g>
    );
  };

  return (
    <div className="carreira">
      <div className="castro">
        <svg viewBox="0 0 440 400" aria-hidden="true">
          <ellipse cx="220" cy="352" rx="216" ry="42" className="castro-sombra" />
          {etapas.map((_, i) => muralha(n - 1 - i))}
        </svg>
        <p className="castro-legenda">
          <strong>{etapas[ativa].nome}</strong>
          <span>{legenda}</span>
        </p>
      </div>
      <ol ref={lista} className="etapas">
        {etapas.map((etapa, k) => (
          <li key={etapa.id} id={etapa.id} className={k === ativa ? "etapa is-ativa" : "etapa"}>
            {etapa.conteudo}
          </li>
        ))}
      </ol>
    </div>
  );
}
