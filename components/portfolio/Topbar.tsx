"use client";

import { useEffect, useState } from "react";

// Topo do /portfolio: na abertura ocupa a largura toda da tela; ao rolar, encolhe para uma cápsula
// translúcida do tamanho do conteúdo (a transição fica no CSS, classe is-docked).
export default function Topbar({ resume }: { resume: string }) {
  const [docked, setDocked] = useState(false);

  useEffect(() => {
    let frame = 0;
    const check = () => {
      frame = 0;
      setDocked(window.scrollY > 24);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(check);
    };
    check();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <nav className={docked ? "topbar is-docked" : "topbar"} aria-label="Seções">
      <a className="back" href="/" aria-label="Voltar para a página inicial">
        <span aria-hidden="true">←</span> Início
      </a>
      <span className="nav-links">
        <a href="#experiencia">Experiência</a>
        <a href="#projetos">Projetos</a>
        <a href="#formacao">Formação</a>
      </span>
      <a className="nav-cv" href={resume} download>
        Currículo
      </a>
    </nav>
  );
}
