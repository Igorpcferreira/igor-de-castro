"use client";

import { useEffect, useRef } from "react";

declare global {
  interface Window {
    mountField?: (canvas: HTMLCanvasElement) => () => void;
  }
}

// O mesmo fundo de pontos da página de links (public/links/field.js, desenhado em WebGL).
// O script é carregado depois da primeira pintura, então não atrasa o conteúdo.
export default function Field() {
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
      script.src = "/links/field.js";
      script.async = true;
      script.onload = mount;
      document.head.appendChild(script);
    }
    return () => {
      cancelled = true;
      unmount?.();
    };
  }, []);

  return (
    <>
      <canvas ref={ref} className="field" aria-hidden="true" />
      <div className="field-shade" aria-hidden="true" />
    </>
  );
}
