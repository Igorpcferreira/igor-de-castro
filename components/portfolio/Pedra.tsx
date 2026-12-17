import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";

// O botão da casa é uma pedra da muralha: canto na proporção do símbolo IC e duas peças separadas por uma junta, o
// texto e a ponta. Com o mouse, a pedra sobe e mostra a lateral; no toque, afunda e a junta fecha.
const DESENHO = {
  // Seta maciça com a mesma inclinação do IC.
  seta: "M3.2 14.8 4.9 9.2H12.4L13.9 4.2 21.4 11.8 10.5 19.8 12 14.8Z",
  toca: "M8.4 4.6 19.6 12 5.6 19.4Z",
};
const GIRO = { frente: 0, fora: -42, baixa: 90, toca: 0 };

type Comum = { cor: "verde" | "noite" | "claro" | "musgo" | "marmore"; ponta?: keyof typeof GIRO; children: ReactNode };
type Link = Comum & { href: string } & AnchorHTMLAttributes<HTMLAnchorElement>;
type Botao = Comum & { href?: undefined } & ButtonHTMLAttributes<HTMLButtonElement>;

export default function Pedra({ cor, ponta = "frente", children, ...resto }: Link | Botao) {
  const classe = `pedra pedra-${cor}`;
  const icone = (
    <svg viewBox="0 0 24 24">
      <path d={ponta === "toca" ? DESENHO.toca : DESENHO.seta} />
    </svg>
  );
  const dentro = (
    <>
      <span className="pedra-texto">{children}</span>
      <span className="pedra-ponta" aria-hidden="true">
        {/* Dois ícones em fila, na direção da seta: um sai e o outro entra quando a pedra sobe. */}
        <span style={{ rotate: `${GIRO[ponta]}deg` }}>
          {icone}
          {icone}
        </span>
      </span>
    </>
  );
  if (resto.href !== undefined) return <a className={classe} {...(resto as Omit<Link, keyof Comum>)}>{dentro}</a>;
  return (
    <button type="button" className={classe} {...(resto as Omit<Botao, keyof Comum>)}>
      {dentro}
    </button>
  );
}
