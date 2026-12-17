"use client";

import { useEffect } from "react";
import { textos, type Idioma as Sigla } from "@/data/textos";

// Português e inglês são duas páginas. O seletor leva para a mesma seção da outra, sem repetir a tela de carregamento.
// As bandeiras são as da página inicial (public/index.html) e o estilo está em public/links/abertura.css.
export default function Idioma({ idioma, secao, bandeiras }: { idioma: Sigla; secao: string; bandeiras: string }) {
  const { outro } = textos[idioma];
  useEffect(() => {
    try {
      localStorage.setItem("idioma", idioma);
    } catch {}
  }, [idioma]);
  const troca = () => {
    try {
      sessionStorage.setItem("troca-idioma", "1");
    } catch {}
  };
  return (
    <a className="idioma" href={outro.url + (secao && `#${secao}`)} hrefLang={outro.lang} lang={outro.lang} aria-label={outro.rotulo} title={outro.rotulo} onClick={troca}>
      <span className="bandeiras" aria-hidden="true" dangerouslySetInnerHTML={{ __html: bandeiras }} />
    </a>
  );
}
