import { readFileSync } from "node:fs";
import { join } from "node:path";
import type { Metadata } from "next";
import Galeria from "@/components/portfolio/Galeria";
import Pedra from "@/components/portfolio/Pedra";
import { Abre, Cabeca, Conta, Pontos } from "@/components/portfolio/pecas";
import { conteudo } from "@/data/conteudo";
import "@/components/portfolio/portfolio.css";
import "./sistema.css";

// Folha de estilo viva: as peças de verdade do portfólio, nos três temas. Mudou a peça, muda aqui sozinha.
// Os valores são lidos de estilo/tokens.css na hora do build. Fora do Google (noindex) e sem link no site.
export const metadata: Metadata = { title: "Sistema de design · Igor de Castro", robots: { index: false, follow: false } };

const css = readFileSync(join(process.cwd(), "components/portfolio/estilo/tokens.css"), "utf8");
const token = (nome: string) => css.match(new RegExp(`--${nome}:\\s*([^;]+);`))?.[1] ?? "";

const CORES = [
  { nome: "Verde da marca", itens: ["neon-bright", "neon", "neon-2", "neon-3", "neon-lado", "mata-1", "mata", "mata-3", "mata-4"] },
  { nome: "Noite", itens: ["noite-0", "noite", "noite-1", "noite-2", "noite-3", "noite-4"] },
  { nome: "Mármore", itens: ["marmore-0", "marmore-1", "marmore", "marmore-3", "pedra", "marmore-4", "marmore-5", "marmore-6", "marmore-7"] },
];
const LETRAS = [
  { t: "d5", uso: "Um número por página", texto: "+50" },
  { t: "d4", uso: "Título de seção", texto: "Me conta o que você quer fazer." },
  { t: "d3", uso: "Título de cartão", texto: "Da conversa ao site" },
  { t: "d2", uso: "Pergunta e nome de projeto", texto: "Quanto tempo leva?" },
  { t: "f4", uso: "Texto de destaque", texto: "Uma página, um objetivo." },
  { t: "f3", uso: "Texto de leitura", texto: "Você vê funcionando no seu celular e pede os ajustes." },
  { t: "f1", uso: "O menor tamanho permitido", texto: "Conceito não oficial · Cinema" },
];
const CANTOS = ["r1", "r2", "r3", "r4", "r5", "r6"];
const TEMAS = [
  { id: "noite", nome: "Noite", uso: "Abertura, números, serviços, projetos e código." },
  { id: "marmore", nome: "Mármore", uso: "Experiência: a parte de ler com calma." },
  { id: "neon", nome: "Neon", uso: "Contato. Uma vez por página, no fim." },
];

export default function Sistema() {
  const { numeros, vitrine } = conteudo("pt");
  return (
    <main className="pf sis">
      <section className="bloco">
        <h1>Sistema do castro</h1>
        <p className="sis-lead">Pedra, junta e luz. Cada peça aqui é a mesma que está no portfólio: se ela mudar, esta página muda junto.</p>

        <h2>Cor</h2>
        {CORES.map((familia) => (
          <div key={familia.nome} className="sis-cores">
            <h3>{familia.nome}</h3>
            <ul>
              {familia.itens.map((nome) => (
                <li key={nome}>
                  <i style={{ background: `var(--${nome})` }} />
                  <code>--{nome}</code>
                </li>
              ))}
            </ul>
          </div>
        ))}

        <h2>Letra</h2>
        <ul className="sis-letras">
          {LETRAS.map((l) => (
            <li key={l.t}>
              <span>
                <code>--{l.t}</code> {l.uso}
              </span>
              <p className={l.t[0] === "d" ? "is-titulo" : undefined} style={{ fontSize: `var(--${l.t})` }}>
                {l.texto}
              </p>
            </li>
          ))}
        </ul>

        <h2>Canto</h2>
        <ul className="sis-cantos">
          {CANTOS.map((r) => (
            <li key={r}>
              <i style={{ borderRadius: `var(--${r})` }} />
              <code>
                --{r} {token(r)}
              </code>
            </li>
          ))}
        </ul>
      </section>

      {TEMAS.map((tema) => (
        <section key={tema.id} className={`sis-tema tema-${tema.id}`} aria-labelledby={`tema-${tema.id}`}>
          <div className="bloco">
            <Cabeca id={`tema-${tema.id}`} titulo={tema.nome}>
              {tema.uso}
            </Cabeca>
            <div className="sis-pecas">
              <div>
                <h3>Pedra</h3>
                <div className="sis-linha">
                  <Pedra peso="forte" ponta="zap">
                    Forte
                  </Pedra>
                  <Pedra peso="leve">Leve</Pedra>
                  {tema.id === "noite" && (
                    <Pedra peso="claro" ponta="fora">
                      Claro
                    </Pedra>
                  )}
                </div>
              </div>
              <div>
                <h3>Parede</h3>
                <div className="parede">
                  <button type="button" aria-pressed="true">
                    Escolhida
                  </button>
                  <button type="button" aria-pressed="false">
                    Outra
                  </button>
                  <button type="button" aria-pressed="false">
                    Mais uma
                  </button>
                </div>
              </div>
              <div>
                <h3>Sanfona</h3>
                <Abre titulo="Aberta" aberto>
                  <Pontos itens={["O degrau vira de ponta cabeça.", "A altura acompanha o conteúdo."]} />
                </Abre>
                <Abre titulo="Fechada">
                  <p>Conteúdo que só aparece quando a pessoa pede.</p>
                </Abre>
              </div>
              <div>
                <h3>Conta</h3>
                <Conta valor={`+${numeros.anos.length}`} rotulo="anos de tecnologia, um por pedra" pedras={numeros.anos.length} nomes={numeros.anos} />
              </div>
            </div>
          </div>
        </section>
      ))}

      <section className="bloco">
        <h2>Muro</h2>
        <Conta grande valor={`+${numeros.projetos}`} rotulo="projetos. Cada pedra vale um." pedras={numeros.projetos} acesas={vitrine.length} />
        <h2>Obra</h2>
        <Galeria idioma="pt" works={vitrine.slice(0, 3)} groups={[]} />
      </section>
    </main>
  );
}
