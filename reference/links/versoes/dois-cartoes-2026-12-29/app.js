// /links: malha de pontos de luz no fundo, mosaico contínuo e inclinação dos cartões.
(function () {
  'use strict';

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const cards = Array.from(document.querySelectorAll('.card'));

  // Os links vêm primeiro: a malha do fundo é montada numa folga do processador.
  const field = () => window.mountField && window.mountField(document.querySelector('.field'));
  if (window.requestIdleCallback) requestIdleCallback(field, { timeout: 1200 });
  else setTimeout(field, 200);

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
