"use client";

import { useEffect, useRef } from "react";

// Um ponto por teste automatizado dos projetos abertos. Quando o bloco entra na tela, eles passam um a um, em onda.
export default function Testes({ total, rotulo }: { total: number; rotulo: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = ref.current!;
    const g = cv.getContext("2d");
    if (!g) return;
    const parado = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let quadro = 0, inicio = 0, p = parado ? 1 : 0;

    const desenha = () => {
      const W = cv.clientWidth;
      const dpr = Math.min(devicePixelRatio || 1, 2);
      const passo = W < 640 ? 11 : 15;
      const colunas = Math.max(1, Math.floor(W / passo));
      const linhas = Math.ceil(total / colunas);
      const H = linhas * passo;
      if (cv.width !== Math.round(W * dpr) || cv.height !== Math.round(H * dpr)) {
        cv.width = Math.round(W * dpr);
        cv.height = Math.round(H * dpr);
        cv.style.height = `${H}px`;
      }
      g.setTransform(dpr, 0, 0, dpr, 0, 0);
      g.clearRect(0, 0, W, H);
      const alcance = Math.hypot(colunas, linhas * 2.2);
      for (let i = 0; i < total; i++) {
        const c = i % colunas;
        const l = Math.floor(i / colunas);
        const d = Math.hypot(c, l * 2.2) / alcance;
        const t = Math.max(0, Math.min(1, (p * 1.25 - d) * 6));
        const pico = t > 0 && t < 1 ? Math.sin(t * Math.PI) : 0;
        g.globalAlpha = 0.16 + 0.84 * t;
        g.fillStyle = pico > 0.35 ? "#e4ffec" : t > 0 ? "#52ff7d" : "#ece6d8";
        g.beginPath();
        g.arc((c + 0.5) * passo, (l + 0.5) * passo, passo * (0.2 + 0.09 * t + 0.12 * pico), 0, 7);
        g.fill();
      }
    };
    const anda = (agora: number) => {
      if (!inicio) inicio = agora;
      p = Math.min(1, (agora - inicio) / 1900);
      desenha();
      if (p < 1) quadro = requestAnimationFrame(anda);
    };

    desenha();
    const olho = new IntersectionObserver(([x]) => {
      if (!x.isIntersecting) return;
      olho.disconnect();
      if (!parado) quadro = requestAnimationFrame(anda);
    }, { threshold: 0.35 });
    olho.observe(cv);
    const tamanho = new ResizeObserver(desenha);
    tamanho.observe(cv.parentElement!);
    return () => {
      cancelAnimationFrame(quadro);
      olho.disconnect();
      tamanho.disconnect();
    };
  }, [total]);

  return <canvas ref={ref} className="testes" role="img" aria-label={rotulo} />;
}
