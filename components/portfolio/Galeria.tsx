"use client";

import { useState } from "react";
import type { Work } from "@/data/portfolio";
import { textos, type Idioma } from "@/data/textos";

interface Grupo {
  id: string;
  label: string;
  kinds: readonly string[];
}

// Todos os sites, com filtro. No computador o trecho em vídeo toca ao passar o mouse; o clique abre a gravação inteira.
export default function Galeria({ idioma, works, groups }: { idioma: Idioma; works: Work[]; groups: Grupo[] }) {
  const t = textos[idioma];
  const [filtro, setFiltro] = useState("todos");
  const doGrupo = (g: Grupo) => works.filter((w) => g.kinds.includes(w.kind));
  const grupo = groups.find((g) => g.id === filtro);
  const lista = grupo ? doGrupo(grupo) : works;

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
      <ul className="galeria">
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
              <span className="obra-tela">
                <img src={`/portfolio/projects/${item.slug}.webp`} alt="" width={960} height={600} loading="lazy" decoding="async" />
                {item.clip && <video data-src={item.clip} muted loop playsInline preload="none" tabIndex={-1} aria-hidden="true" />}
              </span>
              <span className="obra-nome">
                <strong>{item.name}</strong>
                <span>
                  {t.tipos[item.kind]} · {item.area}
                </span>
              </span>
            </button>
          </li>
        ))}
      </ul>
    </>
  );
}
