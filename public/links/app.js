// /links: malha de pontos de luz no fundo, mural de sites, cérebro vivo e inclinação dos cartões.
(function () {
  'use strict';

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const cards = Array.from(document.querySelectorAll('.card'));

  // Os links vêm primeiro: a malha do fundo é montada numa folga do processador.
  const field = () => window.mountField && window.mountField(document.querySelector('.field'));
  if (window.requestIdleCallback) requestIdleCallback(field, { timeout: 1200 });
  else setTimeout(field, 200);

  // O mural: dobra cada fileira para o laço não ter emenda. O movimento é todo do CSS, na placa de vídeo.
  if (!reduced) document.querySelectorAll('.fila').forEach((fila) => {
    Array.from(fila.children).forEach((capa) => fila.appendChild(capa.cloneNode()));
    fila.classList.add('anda');
  });

  // O cérebro vivo: a mesma cena da abertura do umprompt.com.br. Entra por cima da foto quando a página já está pronta;
  // se faltar WebGL ou alguma imagem, a foto fica.
  const cardCurso = document.querySelector('.card-curso');
  const montaCerebro = async () => {
    const caixa = cardCurso.querySelector('.cerebro'), alto = matchMedia('(min-width: 900px) and (min-height: 600px)');
    let tela = cardCurso.querySelector('.cena-viva'), cena = null, vez = 0, medida = '', relogio = 0;
    const carrega = (nome) => new Promise((ok, ruim) => { const i = new Image(); i.onload = () => ok(i); i.onerror = ruim; i.src = '/links/assets/cerebro/' + nome + '.webp'; });
    const monta = async () => {
      const eu = ++vez; medida = cardCurso.clientWidth + ',' + cardCurso.clientHeight;
      // Tamanho novo pede canvas novo: no motor do iPhone, mudar o tamanho de um canvas em uso apaga o desenho.
      if (cena) { cena.fim(); cena = null; const nova = tela.cloneNode(); nova.removeAttribute('style'); nova.classList.remove('viva'); tela.replaceWith(nova); tela = nova; }
      const c = alto.matches ? '' : '-cel';
      let q; try { q = await Promise.all(['teclado-cel', 'arvore' + c, 'mapa', 'relevo', 'contorno' + c, 'fios' + c].map(carrega)); } catch (e) { return; }
      if (eu !== vez) return;
      const TECLA = [.15, .307, .85, .613], PROP = 606 / 900, FACE = .357; // onde o Enter aceso mora na foto do teclado
      const lugar = () => {
        const lado = caixa.offsetWidth, x = caixa.offsetLeft, ky = caixa.offsetTop + .868 * lado, bw = 1.17 * .93 * lado / (TECLA[2] - TECLA[0]);
        const by = ky - FACE * bw * PROP, bx = x + .478 * lado - bw / 2;
        return { fundo: [bx, by, bw, bw * PROP], arvore: [x, caixa.offsetTop, lado] };
      };
      const minha = tela;
      minha.addEventListener('webglcontextlost', (e) => { e.preventDefault(); if (minha === tela) { cena = null; minha.classList.remove('viva'); } });
      try { cena = window.cena(tela, { fundo: q[0], arvore: q[1], mapa: q[2], relevo: q[3], contorno: q[4], fios: q[5], tecla: TECLA, lugar, calmo: reduced }); } catch (e) { cena = null; }
      if (!cena) return;
      tela.classList.add('viva'); cena.anda(!document.hidden);
    };
    await monta();
    document.addEventListener('visibilitychange', () => cena && cena.anda(!document.hidden));
    window.addEventListener('resize', () => { clearTimeout(relogio); relogio = setTimeout(() => { if (medida !== cardCurso.clientWidth + ',' + cardCurso.clientHeight) monta(); }, 160); }, { passive: true });
    if (reduced) return;
    setInterval(() => { if (cena && !document.hidden) cena.aperta(); }, 5200); // o Enter se aperta sozinho e a luz sobe
    if (finePointer) {
      cardCurso.addEventListener('pointermove', (e) => { const r = cardCurso.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top; cena && cena.olha((x / r.width - .5) * 2, (y / r.height - .5) * 2, x, y); });
      cardCurso.addEventListener('pointerleave', () => cena && cena.olha());
    }
  };
  if (cardCurso && window.cena) {
    const depois = () => (window.requestIdleCallback ? requestIdleCallback(montaCerebro, { timeout: 1500 }) : setTimeout(montaCerebro, 400));
    if (document.readyState === 'complete') depois(); else addEventListener('load', depois, { once: true });
  }

  // Inclinação 3D e luz que segue o cursor (o cartão inteiro; o conteúdo dele fica parado).
  if (finePointer && !reduced) {
    cards.forEach(card => {
      let frame = 0;
      card.addEventListener('pointermove', e => {
        cancelAnimationFrame(frame);
        frame = requestAnimationFrame(() => {
          const r = card.getBoundingClientRect();
          const x = (e.clientX - r.left) / r.width;
          const y = (e.clientY - r.top) / r.height;
          // Até 11 graus para cada lado (antes eram 3,5): o cartão segue o cursor de verdade.
          card.style.setProperty('--ry', ((x - .5) * 22).toFixed(2) + 'deg');
          card.style.setProperty('--rx', ((.5 - y) * 22).toFixed(2) + 'deg');
          card.style.setProperty('--px', (x - .5).toFixed(3));
          card.style.setProperty('--py', (y - .5).toFixed(3));
          card.classList.add('is-tilting');
          card.style.setProperty('--mx', (x * 100).toFixed(1) + '%');
          card.style.setProperty('--my', (y * 100).toFixed(1) + '%');
        });
      });
      card.addEventListener('pointerleave', () => {
        cancelAnimationFrame(frame);
        card.classList.remove('is-tilting');
        ['--rx', '--ry', '--mx', '--my', '--px', '--py'].forEach(p => card.style.removeProperty(p));
      });
    });
  }

  // No celular não existe hover: um brilho passa por um cartão de cada vez, para chamar o toque.
  if (!finePointer && !reduced) {
    let turn = 0;
    const ping = () => {
      if (document.hidden) return;
      const card = cards[turn % cards.length];
      card.classList.remove('is-pinged');
      void card.offsetWidth;
      card.classList.add('is-pinged');
      turn++;
    };
    setTimeout(ping, 1600);
    setInterval(ping, 3600);
  }
})();
