"use client";

import { useEffect, useRef, useState } from "react";

const SECTIONS = [
  { id: "experiencia", label: "Experiência" },
  { id: "competencias", label: "Competências" },
  { id: "projetos", label: "Projetos" },
  { id: "formacao", label: "Formação" },
];

// Topo do /portfolio: na abertura é uma faixa da largura da tela; ao rolar (is-docked) vira uma cápsula de vidro
// sobre o brilho colorido do fundo. Mostra a seção atual e uma barra de progresso da leitura.
export default function Topbar({ resume, photo }: { resume: string; photo: string }) {
  const [docked, setDocked] = useState(false);
  const [active, setActive] = useState("");
  const nav = useRef<HTMLElement>(null);

  useEffect(() => {
    let frame = 0;
    const check = () => {
      frame = 0;
      const y = window.scrollY;
      setDocked(y > 24);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      nav.current?.style.setProperty("--p", String(max > 0 ? Math.min(y / max, 1) : 0));
      // Seção atual: a última cujo topo já passou de 40% da tela.
      let current = "";
      for (const section of SECTIONS) {
        const el = document.getElementById(section.id);
        if (el && el.getBoundingClientRect().top < window.innerHeight * 0.4) current = section.id;
      }
      setActive(current);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(check);
    };
    check();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <nav ref={nav} className={docked ? "topbar is-docked" : "topbar"} aria-label="Seções">
      <a className="brand" href="/" title="Página inicial">
        <img src={photo} alt="" width={32} height={32} />
        <span className="brand-text">
          <strong>Igor de Castro</strong>
          <span>← página inicial</span>
        </span>
      </a>
      <span className="nav-links">
        {SECTIONS.map((section) => (
          <a key={section.id} href={`#${section.id}`} className={active === section.id ? "is-active" : undefined} data-s={section.id}>
            {section.label}
          </a>
        ))}
      </span>
      <a className="nav-cv" href={resume} download>
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 3v11m0 0 4.5-4.5M12 14l-4.5-4.5M5 19h14" />
        </svg>
        Currículo
      </a>
      <span className="progress" aria-hidden="true" />
    </nav>
  );
}
