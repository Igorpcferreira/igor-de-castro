// /links: malha de pontos de luz no fundo, mosaico contínuo e inclinação dos cartões.
(function () {
  'use strict';

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const cards = Array.from(document.querySelectorAll('.card'));

  // Com a tela de carregamento na frente, a malha é montada numa folga do processador, sem disputar com ela.
  const field = () => window.mountField && window.mountField(document.querySelector('.field'));
  if (!document.documentElement.classList.contains('ab-espera')) field();
  else if (window.requestIdleCallback) requestIdleCallback(field, { timeout: 1200 });
  else setTimeout(field, 600);

  // Abertura: só começa quando as imagens da primeira tela já estão decodificadas (foto, cérebro e as
  // primeiras capas), para nada carregar no meio do movimento. Espera no máximo 1,2 s.
  const html = document.documentElement;
  const go = () => requestAnimationFrame(() => requestAnimationFrame(() => html.classList.remove('is-wait')));
  if (html.classList.contains('is-wait')) {
    const imgs = Array.from(document.querySelectorAll('.ia-person img, .ia-brain img, .mosaic-col .tile:nth-child(-n+3) img'));
    const ready = Promise.all(imgs.map(img => (img.decode ? img.decode() : Promise.resolve()).catch(() => {})));
    Promise.race([ready, new Promise(r => setTimeout(r, 1200))]).then(go);
  }

  // Depois da entrada, o cartão passa a obedecer à inclinação.
  cards.forEach(card => {
    card.addEventListener('animationend', e => { if (e.target === card) card.classList.add('is-in'); });
  });
  if (reduced) cards.forEach(card => card.classList.add('is-in'));

  // Mosaico: duplica cada coluna para o loop não ter emenda.
  const mosaic = document.querySelector('.mosaic');
  if (mosaic && !reduced) {
    mosaic.querySelectorAll('.mosaic-col').forEach(col => {
      Array.from(col.children).forEach(tile => col.appendChild(tile.cloneNode(true)));
    });
    mosaic.classList.add('is-live');

    // Primeiro quadro: a capa marcada em data-anchor de cada coluna começa no topo do cartão,
    // e cada coluna segue a partir dali. Mede com a animação desligada e converte a distância
    // num atraso negativo, que é onde o loop começa.
    const card = mosaic.closest('.card');
    const cols = Array.from(mosaic.querySelectorAll('.mosaic-col'));
    const place = () => {
      // A abertura mexe no cartão e no mosaico (giro, escala, deslize): mede como se já tivesse acabado.
      const intro = card.getAnimations().concat(mosaic.getAnimations());
      const saved = intro.map(a => a.currentTime);
      intro.forEach(a => { a.currentTime = a.effect.getComputedTiming().endTime; });
      cols.forEach(col => { col.style.animation = 'none'; col.style.animationDelay = ''; });
      const top = card.getBoundingClientRect().top + card.offsetHeight * .07;
      cols.forEach(col => {
        const tiles = col.children, n = tiles.length / 2;
        const anchor = tiles[Number(col.dataset.anchor) || 0];
        const cycle = tiles[n].offsetTop - tiles[0].offsetTop;
        const screenStep = tiles[1].getBoundingClientRect().top - tiles[0].getBoundingClientRect().top;
        const scale = screenStep ? (tiles[1].offsetTop - tiles[0].offsetTop) / screenStep : 1;
        const shift = (top - anchor.getBoundingClientRect().top) * scale; // positivo: descer a coluna
        const reverse = getComputedStyle(col).animationDirection === 'reverse' || col === cols[1];
        const dur = parseFloat(getComputedStyle(col).getPropertyValue('--d')) || (reverse ? 46 : 38);
        let p = reverse ? 1 + shift / cycle : -shift / cycle;
        p = ((p % 1) + 1) % 1;
        col.dataset.delay = (-p * dur).toFixed(2) + 's';
      });
      cols.forEach(col => { col.style.animation = ''; col.style.animationDelay = col.dataset.delay; });
      intro.forEach((a, k) => { a.currentTime = saved[k]; });
    };
    place();
    // No toque, só refaz quando a largura muda: a barra do navegador muda a altura e reiniciaria o mosaico.
    let largura = innerWidth;
    window.addEventListener('resize', () => {
      if (!finePointer && innerWidth === largura) return;
      largura = innerWidth;
      place();
    }, { passive: true });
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
