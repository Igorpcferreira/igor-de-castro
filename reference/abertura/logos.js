// Opções de logotipo do Igor de Castro (protótipo, 09/12/2026). Branco e verde, as cores do site.
// Cada opção tem um símbolo (SVG 64 x 64, serve de favicon) e a assinatura (símbolo + nome).
// As classes .b (branco) e .v (verde) vêm do CSS de quem usa: --lg-b e --lg-v.
// Quando o Igor escolher, o símbolo vira SVG fixo no HTML e o nome vira contorno (sem depender da fonte).
(function () {
  'use strict';

  // 2. Fortaleza: um C de pixels com ameias no alto. "Castro" é fortaleza no alto do morro;
  // os pixels são o código; o ponto branco lá dentro é o Igor.
  const forte = (() => {
    const cel = [
      [1, 0], [3, 0], [5, 0],
      [1, 1], [2, 1], [3, 1], [4, 1], [5, 1], [6, 1],
      [0, 2], [1, 2], [0, 3], [1, 3], [0, 4], [1, 4],
      [1, 5], [2, 5], [3, 5], [4, 5], [5, 5], [6, 5],
    ];
    const px = (c, r, k) => `<rect class="${k}" x="${4 + c * 8}" y="${8 + r * 8}" width="7" height="7" rx="1.6"/>`;
    return cel.map(([c, r]) => px(c, r, 'v')).join('') + px(4, 3, 'b');
  })();

  window.LOGOS = [
    {
      id: 1,
      nome: 'Monograma',
      ideia: 'O I e o C do favicon de hoje, mais firmes. Reto e técnico, lê bem pequeno.',
      simbolo: '<rect class="b" x="11" y="13" width="9" height="38" rx="2"/><path class="v-traco" d="M53 17.5H37.5l-6 6v17l6 6H53" stroke-width="9" stroke-linejoin="round"/>',
      palavra: 'Igor de Castro',
      estilo: 'sans',
    },
    {
      id: 2,
      nome: 'Fortaleza',
      ideia: 'Castro quer dizer fortaleza. Um C de pixels com ameias, e o ponto branco dentro é você.',
      simbolo: forte,
      palavra: 'IGOR DE CASTRO',
      estilo: 'caixa',
    },
    {
      id: 3,
      nome: 'Cursor',
      ideia: '"ic" em minúsculas com o cursor verde piscando. Cara de quem escreve código.',
      simbolo: '<rect class="b" x="7" y="27" width="8.5" height="25" rx="4.25"/><circle class="b" cx="11.25" cy="16.5" r="5"/><path class="b-traco" d="M41 31.2a11.5 11.5 0 1 0 0 15.6" stroke-width="8.5" stroke-linecap="round"/><rect class="v cursor" x="46" y="46" width="13" height="6.5" rx="2.2"/>',
      palavra: 'igor de castro',
      estilo: 'mono',
    },
    {
      id: 4,
      nome: 'Sinal',
      ideia: 'O I e um C redondo em volta de um ponto de luz, o mesmo do fundo em rede do site.',
      simbolo: '<rect class="b" x="8" y="12" width="9" height="40" rx="4.5"/><path class="v-traco" d="M51.5 19.3A16.5 16.5 0 1 0 51.5 44.7" stroke-width="8.5" stroke-linecap="round"/><circle class="v pulso" cx="41" cy="32" r="4.6"/>',
      palavra: 'Igor <i>de</i> Castro',
      estilo: 'sans-de',
    },
    {
      id: 5,
      nome: 'Pingo',
      ideia: 'Só o nome em minúsculas, e o pingo do i é verde. O mais discreto e o mais fácil de lembrar.',
      simbolo: '<rect class="b" x="22" y="27" width="20" height="31" rx="10"/><circle class="v" cx="32" cy="13.5" r="10"/>',
      palavra: 'gor de castro',
      estilo: 'pingo',
      // No nome, o i tem o traço da fonte (o símbolo cheio de cima é o do ícone).
      simboloNome: '<rect class="b" x="28.7" y="31" width="6.6" height="27.5" rx="3.3"/><circle class="v" cx="32" cy="20.5" r="5.2"/>',
      caixaNome: '26 14 12 45',
    },
  ];

  const svg = (l, vb, sim) => `<svg class="lg-sim" viewBox="${vb || '0 0 64 64'}" aria-hidden="true">${sim || l.simbolo}</svg>`;

  // Assinatura: símbolo + nome, em em (o tamanho vem do font-size de quem usa).
  window.logoHTML = function (id, soSimbolo) {
    const l = window.LOGOS.find((x) => x.id === Number(id)) || window.LOGOS[0];
    if (soSimbolo) return svg(l);
    return `<span class="lg lg-${l.estilo}" data-logo="${l.id}">${svg(l, l.caixaNome, l.simboloNome)}<span class="lg-nome">${l.palavra}</span></span>`;
  };

  // CSS comum das assinaturas (as duas páginas do protótipo usam).
  const css = `
  .lg { --lg-b: #f3f7f1; --lg-v: #52ff7d; display: inline-flex; align-items: center; gap: .34em; line-height: 1; white-space: nowrap; color: var(--lg-b); }
  .lg-sim { width: 1.42em; height: 1.42em; flex: none; overflow: visible; }
  .lg-sim .b, .lg .lg-sim .b { fill: var(--lg-b, #f3f7f1); }
  .lg-sim .v { fill: var(--lg-v, #52ff7d); }
  .lg-sim .v-traco { fill: none; stroke: var(--lg-v, #52ff7d); }
  .lg-sim .b-traco { fill: none; stroke: var(--lg-b, #f3f7f1); }
  .lg-nome { font-family: "Space Grotesk", system-ui, sans-serif; font-weight: 700; letter-spacing: -.02em; }
  .lg-caixa { gap: .42em; }
  .lg-caixa .lg-nome { font-size: .78em; letter-spacing: .14em; font-weight: 700; }
  .lg-mono .lg-nome { font-family: "JetBrains Mono", ui-monospace, monospace; font-weight: 700; font-size: .86em; letter-spacing: -.03em; }
  .lg-sans-de .lg-nome { font-weight: 600; }
  .lg-sans-de .lg-nome i { font-style: normal; font-weight: 400; color: var(--lg-v); }
  .lg-pingo { gap: 0; align-items: baseline; }
  .lg-pingo .lg-sim { width: .218em; height: .818em; translate: 0 .02em; margin: 0 .05em 0 .02em; }
  .lg-pingo .lg-nome { letter-spacing: -.035em; }
  .lg .cursor { animation: lg-pisca 1.1s steps(1) infinite; }
  @keyframes lg-pisca { 50% { opacity: 0; } }
  @media (prefers-reduced-motion: reduce) { .lg .cursor { animation: none; } }`;
  const st = document.createElement('style');
  st.textContent = css;
  document.head.appendChild(st);
})();
