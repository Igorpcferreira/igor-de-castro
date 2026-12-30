import type { CSSProperties, ReactNode } from "react";

// Peças do sistema que não precisam de JavaScript. Todas funcionam nos três temas (noite, mármore e neon):
// a cor vem dos papéis em estilo/tokens.css, nunca daqui.

/** O castro em três linhas: fechado desce, aberto sobe. É o sinal de abrir e fechar da casa. */
export function Degrau() {
  return (
    <span className="degrau" aria-hidden="true">
      <i />
      <i />
      <i />
    </span>
  );
}

/** Sanfona. `grupo` faz abrir uma por vez; `tamanho` muda só a letra do título. */
export function Abre({ titulo, aberto, grupo, tamanho = "medio", children }: { titulo: ReactNode; aberto?: boolean; grupo?: string; tamanho?: "medio" | "grande"; children: ReactNode }) {
  return (
    <details className={`sanfona sanfona-${tamanho}`} name={grupo} open={aberto}>
      <summary>
        {titulo}
        <Degrau />
      </summary>
      <div className="sanfona-corpo">{children}</div>
    </details>
  );
}

/** Título de seção, com o texto de apoio ao lado no computador. */
export function Cabeca({ id, titulo, children }: { id: string; titulo: string; children?: ReactNode }) {
  return (
    <div className="cabeca">
      <h2 id={id}>{titulo}</h2>
      {children && <p>{children}</p>}
    </div>
  );
}

export function Pontos({ itens }: { itens: readonly string[] }) {
  return (
    <ul className="pontos">
      {itens.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

// Pedras acesas espalhadas pelo muro, sempre nas mesmas posições: 21 e 50 não têm divisor em comum, então nenhuma se repete.
const espalha = (total: number, acesas: number) => new Set(Array.from({ length: acesas }, (_, i) => (i * 21 + 4) % total));

// Das pedras acesas, a do canto da primeira fiada é a que chega pela rolagem (Viagem.tsx): a 10ª no computador, a 5ª no celular.
const FALTA: Record<number, string> = { 9: "falta-pc", 4: "falta-cel" };

/** Número que se conta: cada pedra do desenho vale uma unidade. O valor certo já vem escrito, sem contagem falsa. */
export function Conta({ valor, rotulo, pedras, acesas = pedras, nomes, grande }: { valor: string; rotulo: ReactNode; pedras: number; acesas?: number; nomes?: string[]; grande?: boolean }) {
  const luz = espalha(pedras, acesas);
  return (
    <div className={grande ? "conta conta-grande" : "conta"}>
      <p className="conta-valor">
        <strong>{valor}</strong> <span>{rotulo}</span>
      </p>
      <ul className={nomes ? "conta-pedras tem-nome" : "conta-pedras"} aria-hidden={nomes ? undefined : true}>
        {Array.from({ length: pedras }, (_, i) => (
          <li key={i} className={[!nomes && luz.has(i) && "is-acesa", grande && FALTA[i]].filter(Boolean).join(" ") || undefined} style={{ "--i": i } as CSSProperties}>
            {nomes?.[i]}
          </li>
        ))}
      </ul>
    </div>
  );
}

// Muralha em cima de uma seção: a fiada de baixo é inteira, a de cima vem quebrada, com ameias. As pedras têm sempre as
// mesmas medidas. `falta` diz quais podem ser a pedra verde que chega pela rolagem (Viagem.tsx): uma no computador e uma
// no celular, onde só cabem as primeiras de cada fiada. Sem JavaScript, a muralha aparece inteira.
const LARGURAS = [1.2, 0.8, 1.5, 1, 1.35, 0.9, 1.15];
const sorte = (n: number) => {
  const v = Math.sin(n * 91.7 + 13.1) * 43758.5453;
  return v - Math.floor(v);
};
export function Muralha({ falta }: { falta: { pc: number; cel: number } }) {
  return (
    <div className="muralha-topo-secao" aria-hidden="true">
      {[13, 12].map((quantas, k) => (
        <div key={quantas}>
          {Array.from({ length: quantas }, (_, i) => {
            const tipos = [`tom-${Math.floor(sorte(i + (1 - k) * 17) * 3)}`, !k && sorte(i * 3.3 + 2) < 0.52 && "vazio", k && i === falta.pc && "falta-pc", k && i === falta.cel && "falta-cel"];
            return <i key={i} className={tipos.filter(Boolean).join(" ")} style={{ "--l": LARGURAS[(i + (1 - k) * 3) % LARGURAS.length] } as CSSProperties} />;
          })}
        </div>
      ))}
    </div>
  );
}

// Uma fiada da muralha: pedras de larguras diferentes, com uma acesa quando pedirem. Só desenho.
export function Fiada({ pedras, acesa }: { pedras: number[]; acesa?: number }) {
  return (
    <div className="fiada" aria-hidden="true">
      {pedras.map((largura, k) => (
        <i key={k} className={k === acesa ? "is-acesa" : undefined} style={{ "--l": largura } as React.CSSProperties} />
      ))}
    </div>
  );
}
