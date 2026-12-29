"use client";

import { useEffect, useState } from "react";
import SeletorIdioma from "@/components/portfolio/Idioma";
import { Icone } from "@/components/portfolio/Pedra";
import { textos, type Idioma } from "@/data/textos";

const SECTIONS = ["servicos", "projetos", "experiencia", "codigo", "contato"] as const;

// Topo do /portfolio, sempre à vista. A logo é o destino do voo da tela de carregamento (abertura.js procura
// .badge-logo .lg), por isso as classes são as mesmas da página inicial.
export default function Topbar({ idioma, zap, logo, bandeiras }: { idioma: Idioma; zap: string; logo: string; bandeiras: string }) {
  const t = textos[idioma];
  const [active, setActive] = useState("");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let frame = 0;
    const check = () => {
      frame = 0;
      let current = "";
      for (const id of SECTIONS) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top < window.innerHeight * 0.45) current = id;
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

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && setOpen(false);
    const onPointer = (event: PointerEvent) => !(event.target as HTMLElement).closest(".topo") && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open]);

  const close = () => setOpen(false);
  return (
    <header className={open ? "topo is-aberto" : "topo"}>
      <a className="badge badge-logo" href="/" aria-label={t.topo.voltar}>
        <span className="lg" dangerouslySetInnerHTML={{ __html: logo }} />
      </a>
      <nav id="menu" className="topo-links" aria-label={t.topo.nav}>
        {SECTIONS.map((id) => (
          <a key={id} href={`#${id}`} className={active === id ? "is-active" : undefined} onClick={close}>
            {t.secoes[id]}
          </a>
        ))}
      </nav>
      <SeletorIdioma idioma={idioma} secao={active} bandeiras={bandeiras} />
      <a className="topo-pedir" href={zap} target="_blank" rel="noopener" onClick={close}>
        <Icone ponta="zap" />
        {t.topo.pedir}
      </a>
      <button type="button" className="topo-menu" aria-expanded={open} aria-controls="menu" aria-label={open ? t.topo.fechar : t.topo.abrir} onClick={() => setOpen(!open)}>
        <i />
        <i />
      </button>
    </header>
  );
}
