"use client";

import { useEffect, useRef, useState } from "react";
import { TONS, type Work } from "@/data/portfolio";
import Pedra, { Icone } from "@/components/portfolio/Pedra";
import { textos, type Idioma } from "@/data/textos";

interface Grupo {
  id: string;
  label: string;
  kinds: readonly string[];
}

const toca = (alvo: HTMLElement, liga: boolean) => {
  const v = alvo.querySelector("video");
  if (!v) return;
  if (!liga) {
    v.pause();
    alvo.classList.remove("is-tocando");
    return;
  }
  if (!v.src) v.src = v.dataset.src!;
  v.play().then(() => alvo.classList.add("is-tocando")).catch(() => {});
};

// A vitrine, com filtro. O trecho em vídeo toca ao passar o mouse e, no toque, na obra que está no meio da tela.
// O clique abre a gravação inteira. Todo cartão tem o mesmo tamanho; no celular entram seis, e o resto a pedido.
export default function Galeria({ idioma, works, groups }: { idioma: Idioma; works: Work[]; groups: Grupo[] }) {
  const t = textos[idioma];
  const [filtro, setFiltro] = useState("todos");
  const [tudo, setTudo] = useState(false);
  const doGrupo = (g: Grupo) => works.filter((w) => g.kinds.includes(w.kind));
  const caixa = useRef<HTMLUListElement>(null);
  const grupo = groups.find((g) => g.id === filtro);
  const lista = grupo ? doGrupo(grupo) : works;

  useEffect(() => {
    const rede = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    if (matchMedia("(hover: hover), (prefers-reduced-motion: reduce)").matches || rede?.saveData) return;
    const olho = new IntersectionObserver((vistas) => vistas.forEach((v) => toca(v.target as HTMLElement, v.isIntersecting)), { rootMargin: "-46% 0px -46% 0px" });
    caixa.current!.querySelectorAll<HTMLElement>(".obra").forEach((obra) => olho.observe(obra));
    return () => olho.disconnect();
  }, [filtro, tudo]);

  return (
    <>
      <div className="filtro parede" role="group" aria-label={t.projetos.filtrar}>
        <button type="button" aria-pressed={filtro === "todos"} onClick={() => setFiltro("todos")}>
          {t.projetos.todos} <span>{works.length}</span>
        </button>
        {groups.map((g) => (
          <button key={g.id} type="button" aria-pressed={filtro === g.id} onClick={() => setFiltro(g.id)}>
            {g.label} <span>{doGrupo(g).length}</span>
          </button>
        ))}
      </div>
      <ul ref={caixa} className={tudo ? "galeria is-tudo" : "galeria"}>
        {lista.map((item) => (
          <li key={item.slug}>
            <button
              type="button"
              className="obra"
              data-video={item.video}
              data-title={item.name}
              data-href={item.href}
              data-text={item.text}
              aria-label={t.verVideoDe(item.name)}
              onPointerEnter={(e) => e.pointerType === "mouse" && toca(e.currentTarget, true)}
              onPointerLeave={(e) => e.pointerType === "mouse" && toca(e.currentTarget, false)}
            >
              <span className="obra-tela" style={{ backgroundColor: TONS[item.slug] }}>
                <img src={`/portfolio/projects/${item.slug}.webp`} alt="" width={960} height={600} loading="lazy" decoding="async" />
                {item.clip && <video data-src={item.clip} muted loop playsInline preload="none" tabIndex={-1} aria-hidden="true" />}
              </span>
              <span className="obra-pe">
                <span className="obra-nome">
                  <strong>{item.name}</strong>
                  <span>
                    {t.tipos[item.kind]} · {item.area}
                  </span>
                </span>
                <span className="obra-ponta" aria-hidden="true">
                  <Icone ponta="toca" />
                </span>
              </span>
            </button>
          </li>
        ))}
      </ul>
      {!tudo && lista.length > 6 && (
        <div className="galeria-mais">
          <Pedra peso="leve" ponta="baixa" onClick={() => setTudo(true)}>
            {t.projetos.mais(lista.length - 6)}
          </Pedra>
        </div>
      )}
    </>
  );
}
