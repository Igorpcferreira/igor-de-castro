// Abertura (protótipo, rodada 2, 09/12/2026).
// 1. Fundo: imagem parada "o mirante" (CODEX.md, rodada 2). abertura-celular.webp em tela em pé,
//    abertura-pc.webp nas outras. Só entra depois de carregada; antes disso, o horizonte em CSS.
// 2. A porcentagem é real: conta a imagem do fundo, as imagens da primeira tela e as fontes.
//    Nunca anda mais rápido que 1,1 s (para a abertura ser vista) e tem trava de 6 s.
// 3. No 100%, a logo voa até a pílula do topo e a câmera mergulha na imagem (CSS: .ab-saindo).
// ?parar=1 congela em 62%, para olhar a tela com calma.
(function () {
  'use strict';

  const html = document.documentElement;
  const PARAR = new URLSearchParams(location.search).has('parar');
  const BASE = '../../public/links/assets/';
  const reduzido = matchMedia('(prefers-reduced-motion: reduce)').matches;

  botoes();
  if (reduzido || !html.classList.contains('ab-espera')) { html.classList.remove('ab-espera'); return; }
  html.classList.add('ab-com');

  const ab = document.querySelector('.ab');
  const valor = ab.querySelector('.ab-num b');

  // ---------- Imagem do fundo ----------
  const fundo = new Image();
  fundo.decoding = 'async';
  fundo.src = BASE + (matchMedia('(max-aspect-ratio: 4/5)').matches ? 'abertura-celular.webp' : 'abertura-pc.webp');
  const fundoPronto = fundo.decode()
    .then(() => ab.style.setProperty('--ab-img', `url(${fundo.src})`))
    .catch(() => {}); // ainda não gerada: fica o horizonte em CSS

  // ---------- Contagem real ----------
  const itens = Array.from(document.querySelectorAll('.ia-person img, .mosaic-col .tile:nth-child(-n+3) img'));
  const fundoIa = new Image(); fundoIa.src = BASE + 'cards/ia-fundo-cerebro-lado.webp'; itens.push(fundoIa);
  const promessas = itens.map((img) => (img.decode ? img.decode() : Promise.resolve()).catch(() => {}));
  promessas.push(fundoPronto);
  if (document.fonts) promessas.push(document.fonts.ready);
  let prontos = 0;
  const total = promessas.length;
  promessas.forEach((p) => p.then(() => { prontos++; }));
  setTimeout(() => { prontos = total; }, 6000);

  const MIN = 1100, inicio = performance.now();
  let mostrado = 0, saiu = false;
  (function conta() {
    if (saiu) return;
    const teto = Math.min(100, ((performance.now() - inicio) / MIN) * 100);
    const alvo = Math.min((prontos / total) * 100, teto, PARAR ? 62 : 100);
    mostrado += (alvo - mostrado) * 0.24;
    if (alvo >= 100 && mostrado > 99.4) mostrado = 100;
    valor.textContent = String(Math.round(mostrado));
    ab.style.setProperty('--p', mostrado.toFixed(1));
    if (mostrado === 100) { saiu = true; setTimeout(sair, 180); return; }
    requestAnimationFrame(conta);
  })();

  // ---------- Passagem ----------
  // Feita com animações em JS (e não troca de classe com tempo marcado): cada uma avisa quando acaba,
  // e no fim a tela de carregamento sai da página. Trava de 2,5 s se algo não terminar.
  function sair() {
    const logo = ab.querySelector('.ab-logo');
    const naPilula = document.querySelector('.badge-logo .lg');
    const a = logo.getBoundingClientRect(), b = naPilula.getBoundingClientRect();
    const fx = (b.left + b.width / 2) - (a.left + a.width / 2);
    const fy = (b.top + b.height / 2) - (a.top + a.height / 2);
    const fs = b.width / a.width;
    const curva = 'cubic-bezier(.65, 0, .18, 1)';
    ab.getAnimations({ subtree: true }).forEach((x) => x.cancel());
    html.classList.add('ab-saindo');
    setTimeout(() => html.classList.remove('ab-espera'), 350);
    const so = (el, k, o) => el ? el.animate(k, { fill: 'forwards', ...o }).finished : Promise.resolve();
    ab.querySelector('.ab-fundo').style.background = 'transparent';
    const fim = Promise.all([
      so(ab.querySelector('.ab-conta'), [{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'translateY(10px) scale(.9)' }], { duration: 250, easing: 'ease-out' }),
      so(ab.querySelector('.ab-veu'), [{ opacity: 1 }, { opacity: 0 }], { duration: 350 }),
      so(ab.querySelector('.ab-imagem'), [
        { transform: 'scale(1.03)', filter: 'blur(0) brightness(1)', opacity: 1 },
        { transform: 'scale(1.4)', filter: 'blur(5px) brightness(1.15)', opacity: 1, offset: 0.45 },
        { transform: 'scale(1.9)', filter: 'blur(14px) brightness(1.25)', opacity: 0 },
      ], { duration: 1000, easing: 'cubic-bezier(.6, 0, .2, 1)' }),
      so(logo, [{ transform: 'none' }, { transform: `translate(${fx}px, ${fy}px) scale(${fs})` }], { duration: 950, delay: 60, easing: curva }),
    ]);
    let feito = false;
    const pousa = () => {
      if (feito) return; feito = true;
      html.classList.remove('ab-espera', 'ab-saindo');
      html.classList.add('ab-pousou');
      ab.remove();
    };
    fim.then(pousa, pousa);
    setTimeout(pousa, 2500);
  }

  // ---------- Botões do protótipo ----------
  function botoes() {
    const p = document.createElement('nav');
    p.className = 'pp';
    p.innerHTML = `<button type="button">ver de novo</button><a href="?${PARAR ? '' : 'parar=1'}">${PARAR ? 'soltar' : 'parar em 62%'}</a>`;
    p.querySelector('button').onclick = () => location.reload();
    document.body.appendChild(p);
  }
})();
