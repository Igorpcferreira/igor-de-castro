"use client";

import { useEffect, useRef, useState } from "react";

declare global {
  interface Window {
    mountField?: (canvas: HTMLCanvasElement) => () => void;
  }
}

// O mesmo fundo de pontos da página de links (public/links/field.js, desenhado em WebGL).
// O script é carregado depois da primeira pintura, então não atrasa o conteúdo.
function Tela() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    let unmount: (() => void) | undefined;
    let cancelled = false;
    const mount = () => {
      if (!cancelled && ref.current && window.mountField) unmount = window.mountField(ref.current);
    };
    if (window.mountField) mount();
    else {
      const script = document.createElement("script");
      script.src = "/links/field.js?v=20261217i";
      script.async = true;
      script.onload = mount;
      document.head.appendChild(script);
    }
    return () => {
      cancelled = true;
      unmount?.();
    };
  }, []);

  return <canvas ref={ref} className="field" />;
}

// Fica atrás das seções escuras e só existe enquanto uma delas está na tela: a abertura e o mármore não pagam por ele.
export default function Field() {
  const caixa = useRef<HTMLDivElement>(null);
  const [perto, setPerto] = useState(false);

  useEffect(() => {
    const olho = new IntersectionObserver(([x]) => setPerto(x.isIntersecting), { rootMargin: "25% 0px" });
    olho.observe(caixa.current!);
    return () => olho.disconnect();
  }, []);

  return (
    <div ref={caixa} className="campo" aria-hidden="true">
      {perto && <Tela />}
    </div>
  );
}
