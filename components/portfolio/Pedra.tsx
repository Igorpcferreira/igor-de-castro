import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";

// O botão da casa é uma pedra da muralha: canto na proporção do símbolo IC e duas peças separadas por uma junta, o
// texto e a ponta. Com o mouse, a pedra sobe e mostra a lateral; no toque, afunda e a junta fecha.
// `peso` diz a importância (uma pedra forte por bloco). A cor de cada peso muda com o tema em volta.
const DESENHO = {
  // Seta maciça com a mesma inclinação do IC.
  seta: "M3.2 14.8 4.9 9.2H12.4L13.9 4.2 21.4 11.8 10.5 19.8 12 14.8Z",
  toca: "M8.4 4.6 19.6 12 5.6 19.4Z",
  zap: "M18.403 5.633A8.92 8.92 0 0 0 12.053 3c-4.948 0-8.976 4.027-8.978 8.977 0 1.582.413 3.126 1.198 4.488L3 21.116l4.759-1.249a9 9 0 0 0 4.29 1.093h.004c4.947 0 8.975-4.027 8.977-8.977a8.93 8.93 0 0 0-2.627-6.35m-6.35 13.812h-.003a7.45 7.45 0 0 1-3.798-1.041l-.272-.162-2.824.741.753-2.753-.177-.282a7.45 7.45 0 0 1-1.141-3.971c.002-4.114 3.349-7.461 7.465-7.461a7.41 7.41 0 0 1 5.275 2.188 7.42 7.42 0 0 1 2.183 5.279c-.002 4.114-3.349 7.462-7.461 7.462m4.093-5.589c-.225-.113-1.327-.655-1.533-.73s-.354-.112-.504.112-.58.729-.711.879-.262.168-.486.056-.947-.349-1.804-1.113c-.667-.595-1.117-1.329-1.248-1.554s-.014-.346.099-.458c.101-.1.224-.262.336-.393s.149-.224.224-.374.038-.281-.019-.393c-.056-.113-.505-1.217-.692-1.666-.181-.435-.366-.377-.504-.383a10 10 0 0 0-.429-.008.83.83 0 0 0-.599.28c-.206.225-.785.767-.785 1.871s.804 2.171.916 2.321 1.582 2.415 3.832 3.387c.536.231.954.369 1.279.473.537.171 1.026.146 1.413.089.431-.064 1.327-.542 1.514-1.066s.187-.973.131-1.067-.207-.151-.43-.263",
};
const GIRO = { frente: 0, fora: -42, baixa: 90, toca: 0, zap: 0 };

type Comum = { peso: "forte" | "claro" | "leve"; ponta?: keyof typeof GIRO; children: ReactNode };
type Link = Comum & { href: string } & AnchorHTMLAttributes<HTMLAnchorElement>;
type Botao = Comum & { href?: undefined } & ButtonHTMLAttributes<HTMLButtonElement>;

export function Icone({ ponta }: { ponta: keyof typeof GIRO }) {
  return (
    <svg viewBox="0 0 24 24">
      <path d={DESENHO[ponta === "toca" || ponta === "zap" ? ponta : "seta"]} />
    </svg>
  );
}

export default function Pedra({ peso, ponta = "frente", children, ...resto }: Link | Botao) {
  const classe = `pedra pedra-${peso}`;
  const icone = <Icone ponta={ponta} />;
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
