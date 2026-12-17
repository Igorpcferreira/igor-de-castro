"use client";

import { useEffect, useRef, useState } from "react";

// Barra de rolagem da casa: um trilho fino com um risco por capítulo (data-capitulo), que se arrasta no computador.
// Branco com mix-blend-mode difference: lê no escuro, no mármore e no verde. Sem JavaScript, fica a barra nativa.
export default function Trilho() {
  const trilho = useRef<HTMLDivElement>(null);
  const pega = useRef<HTMLDivElement>(null);
  const [marcas, setMarcas] = useState<{ id: string; nome: string; y: number }[]>([]);

  useEffect(() => {
    const t = trilho.current!;
    const p = pega.current!;
    const html = document.documentElement;
    html.classList.add("tem-trilho");
    let quadro = 0, arrasta = false, folga = 0;
    const total = () => Math.max(1, html.scrollHeight - innerHeight);
    const pinta = () => {
      quadro = 0;
      const alto = Math.max(36, (innerHeight / html.scrollHeight) * t.clientHeight);
      p.style.height = `${alto}px`;
      p.style.transform = `translateY(${(scrollY / total()) * (t.clientHeight - alto)}px)`;
    };
    const rola = () => {
      if (!quadro) quadro = requestAnimationFrame(pinta);
    };
    const mede = () => {
      setMarcas(
        Array.from(document.querySelectorAll<HTMLElement>("[data-capitulo]")).map((s) => ({
          id: s.id,
          nome: s.dataset.capitulo!,
          y: Math.min(1, (s.getBoundingClientRect().top + scrollY) / total()),
        })),
      );
      rola();
    };
    const leva = (y: number) => {
      const r = t.getBoundingClientRect();
      window.scrollTo({ top: ((y - r.top - folga) / (r.height - p.offsetHeight)) * total(), behavior: "instant" });
    };
    const desce = (e: PointerEvent) => {
      if ((e.target as HTMLElement).closest("a")) return;
      const r = p.getBoundingClientRect();
      folga = e.clientY >= r.top && e.clientY <= r.bottom ? e.clientY - r.top : r.height / 2;
      arrasta = true;
      t.setPointerCapture(e.pointerId);
      leva(e.clientY);
      e.preventDefault();
    };
    const anda = (e: PointerEvent) => {
      if (arrasta) leva(e.clientY);
    };
    const solta = () => {
      arrasta = false;
    };
    t.addEventListener("pointerdown", desce);
    t.addEventListener("pointermove", anda);
    t.addEventListener("pointerup", solta);
    t.addEventListener("pointercancel", solta);
    addEventListener("scroll", rola, { passive: true });
    const tamanho = new ResizeObserver(mede);
    tamanho.observe(document.body);
    return () => {
      html.classList.remove("tem-trilho");
      cancelAnimationFrame(quadro);
      tamanho.disconnect();
      removeEventListener("scroll", rola);
      t.removeEventListener("pointerdown", desce);
      t.removeEventListener("pointermove", anda);
      t.removeEventListener("pointerup", solta);
      t.removeEventListener("pointercancel", solta);
    };
  }, []);

  return (
    <div ref={trilho} className="trilho" aria-hidden="true">
      {marcas.map((m) => (
        <a key={m.id} href={`#${m.id}`} tabIndex={-1} style={{ top: `${m.y * 100}%` }}>
          <span>{m.nome}</span>
        </a>
      ))}
      <div ref={pega} className="trilho-pega" />
    </div>
  );
}
