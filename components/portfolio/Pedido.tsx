"use client";

import { useState, type ReactNode } from "react";
import Pedra from "@/components/portfolio/Pedra";
import { waLink, type Service } from "@/data/portfolio";
import { textos, type Idioma } from "@/data/textos";

function Escolhas({ titulo, opcoes, marcadas, muda }: { titulo: string; opcoes: { id: string; label: string }[]; marcadas: string[]; muda: (id: string) => void }) {
  return (
    <fieldset>
      <legend>{titulo}</legend>
      <div className="parede">
      {opcoes.map((o) => (
        <button key={o.id} type="button" aria-pressed={marcadas.includes(o.id)} onClick={() => muda(o.id)}>
          {o.label}
        </button>
      ))}
      </div>
    </fieldset>
  );
}

// O pedido de orçamento se escreve sozinho no balão que o Igor aponta, e sai pronto no WhatsApp.
export default function Pedido({ idioma, services, children }: { idioma: Idioma; services: Service[]; children: ReactNode }) {
  const t = textos[idioma].pedido;
  const junta = (l: string[]) => (l.length < 2 ? l.join("") : `${l.slice(0, -1).join(", ")}${t.e}${l[l.length - 1]}`);
  const [tipo, setTipo] = useState("");
  const [tem, setTem] = useState<string[]>([]);
  const [quando, setQuando] = useState("");

  const escolhido = services.find((s) => s.id === tipo);
  const prazo = t.prazos.find((q) => q.id === quando);
  const itens = t.pronto.filter((p) => tem.includes(p.id)).map((p) => p.frase);
  // Cada pedaço tem chave própria: só o que mudou reaparece no balão.
  const partes = [
    { id: "oi", texto: t.oi },
    { id: `tipo-${tipo}`, texto: escolhido ? t.de + escolhido.ask : t.geral },
    { id: `prazo-${quando}`, texto: prazo ? `, ${prazo.frase}.` : "." },
    ...(itens.length ? [{ id: `itens-${itens.join()}`, texto: t.ja(junta(itens)) }] : []),
  ];

  return (
    <div className="pedido">
      <div className="pedido-escolhas">
        {children}
        <Escolhas
          titulo={t.precisa}
          opcoes={services.map((s) => ({ id: s.id, label: s.name }))}
          marcadas={[tipo]}
          muda={(id) => setTipo(tipo === id ? "" : id)}
        />
        <Escolhas
          titulo={t.tem}
          opcoes={t.pronto}
          marcadas={tem}
          muda={(id) => setTem(tem.includes(id) ? tem.filter((x) => x !== id) : [...tem, id])}
        />
        <Escolhas titulo={t.quando} opcoes={t.prazos} marcadas={[quando]} muda={(id) => setQuando(quando === id ? "" : id)} />
      </div>

      <div className="pedido-cena">
        <div className="balao tema-marmore">
          <p aria-live="polite">
            {partes.map((p) => (
              <span key={p.id}>{p.texto}</span>
            ))}
          </p>
          <Pedra peso="forte" ponta="zap" href={waLink(partes.map((p) => p.texto).join(""))} target="_blank" rel="noopener">
            {t.enviar}
          </Pedra>
          <svg className="balao-rabo" viewBox="0 0 60 80" aria-hidden="true">
            <path d="M0 0h52C40 18 24 42 14 80 12 46 8 20 0 0Z" />
          </svg>
        </div>
        <img
          src="/portfolio/igor/apontando-1100.webp?v=20261221"
          srcSet="/portfolio/igor/apontando-700.webp?v=20261221 703w, /portfolio/igor/apontando-1100.webp?v=20261221 1105w"
          sizes="(max-width: 900px) 100vw, 600px"
          alt={t.foto}
          width={1105}
          height={1100}
          loading="lazy"
          decoding="async"
        />
      </div>
    </div>
  );
}
