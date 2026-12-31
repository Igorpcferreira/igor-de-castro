// Números do Instagram num arquivo só, com data. Lidos na aba Reels do perfil em 27/12/2026: reler antes de publicar.
// Vídeo novo que for bem: acrescente em "videos" e ponha a chave em "grade". Nada mais muda na página.
window.NUMEROS = { data: '27/12/2026', grade: ['vila', 'guarana', 'cinemark', 'adidas', 'riachuelo'], videos: {
  vila: { nome: 'Vila Nova', de: 'do Vila Nova', views: '5.492', capa: 'gesto-camisa', site: 'https://vila-nova-conceito.pages.dev' },
  cinemark: { nome: 'Cinemark', de: 'da Cinemark', views: '3.405', capa: 'reel-cinemark', site: 'https://cinemark-conceito.pages.dev' },
  adidas: { nome: 'adidas', de: 'da adidas', views: '2.566', capa: 'gesto-bone', site: 'https://adidas-conceito.pages.dev' },
  guarana: { nome: 'Guaraná Antarctica', de: 'do Guaraná', views: '1.455', capa: 'gesto-lata', site: 'https://guarana-conceito.pages.dev' },
  riachuelo: { nome: 'Riachuelo', de: 'da Riachuelo', views: '1.101', capa: 'capa-riachuelo', site: 'https://riachuelo-conceito.pages.dev', foco: '50% 32%' },
} };

document.querySelector('.grade').innerHTML = '<button class="vazio" type="button" aria-label="Escrever o nome da sua marca"><b data-nome data-vazio="Sua marca"></b></button>' + NUMEROS.grade.map((k) => { const v = NUMEROS.videos[k]; return `<a href="${v.site}" target="_blank" rel="noopener" aria-label="Abrir o site ${v.de}. O vídeo teve ${v.views} visualizações"><img src="/midia-kit/assets/${v.capa}.webp" alt="" loading="lazy" width="432" height="768" style="--p:${v.foco || '50% 60%'}"><span class="v"><i data-i="play"></i>${v.views}</span></a>`; }).join('');
document.querySelector('.data').textContent = `Visualizações no Instagram em ${NUMEROS.data}.`;
document.querySelector('.vazio').onclick = () => { scrollTo(0, 0); document.getElementById('marca').focus({ preventScroll: true }); };

/* Rolagem. No celular, a barra de endereço some e volta, e a altura da tela muda no meio da rolagem: o topo encolhia e a
   página pulava. Aqui a altura é medida uma vez e só muda quando a largura muda (aparelho girado).
   No mouse, o Lenis amortece a roda. O laço dorme com a página parada. */
const rolagem = (() => {
  const calmo = matchMedia('(prefers-reduced-motion: reduce)').matches, raiz = document.documentElement;
  if (matchMedia('(pointer: coarse)').matches) {
    const regua = document.createElement('div'); regua.style.cssText = 'position:absolute;visibility:hidden;width:0;height:100svh';
    let largura = 0;
    const medir = () => {
      if (innerWidth === largura) return;
      largura = innerWidth; raiz.append(regua); raiz.style.setProperty('--tela', `${regua.offsetHeight}px`); regua.remove();
    };
    medir(); addEventListener('resize', medir);
  }
  let lenis = null, acordado = false;
  const laco = (t) => { lenis.raf(t); if (lenis.isScrolling === 'smooth') requestAnimationFrame(laco); else acordado = false; };
  // ao acordar, o relógio do Lenis volta para agora: sem isto ele conta o tempo dormido e pula o caminho inteiro num quadro
  const acorda = () => { if (!acordado) { acordado = true; requestAnimationFrame((t) => { lenis.time = t - 8; laco(t); }); } };
  if (!calmo && matchMedia('(hover: hover) and (pointer: fine)').matches) {
    const s = document.createElement('script'); s.src = '/midia-kit/lenis.min.js';
    s.onload = () => { lenis = new window.Lenis({ lerp: .11, autoRaf: false, allowNestedScroll: true }); lenis.on('virtual-scroll', acorda); };
    document.head.append(s);
  }
  const ir = (alvo) => {
    if (!lenis) { alvo.scrollIntoView({ behavior: calmo ? 'auto' : 'smooth' }); return; }
    lenis.resize(); lenis.scrollTo(alvo.getBoundingClientRect().top + scrollY - (parseFloat(getComputedStyle(alvo).scrollMarginTop) || 0), { force: true }); acorda();
  };
  return { ir };
})();

/* Botão e mensagem do WhatsApp. Nada é guardado nem enviado: o nome da marca vive só nesta página. */
(() => {
  const WHATSAPP = '5562983008852'; // o mesmo de data/portfolio.ts
  const LIMITE = 24;
  const calmo = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const seta = '<svg viewBox="0 0 24 24"><path d="M3.2 14.8 4.9 9.2H12.4L13.9 4.2 21.4 11.8 10.5 19.8 12 14.8Z"/></svg>';
  // O ícone diz para onde o toque leva: WhatsApp quando abre a conversa, seta quando abre outra coisa.
  const zap = '<svg class="zap" viewBox="0 0 24 24" aria-hidden="true"><path fill-rule="evenodd" d="M18.403 5.633A8.92 8.92 0 0 0 12.053 3c-4.948 0-8.976 4.027-8.978 8.977 0 1.582.413 3.126 1.198 4.488L3 21.116l4.759-1.249a9 9 0 0 0 4.29 1.093h.004c4.947 0 8.975-4.027 8.977-8.977a8.93 8.93 0 0 0-2.627-6.35m-6.35 13.812h-.003a7.45 7.45 0 0 1-3.798-1.041l-.272-.162-2.824.741.753-2.753-.177-.282a7.45 7.45 0 0 1-1.141-3.971c.002-4.114 3.349-7.461 7.465-7.461a7.41 7.41 0 0 1 5.275 2.188 7.42 7.42 0 0 1 2.183 5.279c-.002 4.114-3.349 7.462-7.461 7.462m4.093-5.589c-.225-.113-1.327-.655-1.533-.73s-.354-.112-.504.112-.58.729-.711.879-.262.168-.486.056-.947-.349-1.804-1.113c-.667-.595-1.117-1.329-1.248-1.554s-.014-.346.099-.458c.101-.1.224-.262.336-.393s.149-.224.224-.374.038-.281-.019-.393c-.056-.113-.505-1.217-.692-1.666-.181-.435-.366-.377-.504-.383a10 10 0 0 0-.429-.008.83.83 0 0 0-.599.28c-.206.225-.785.767-.785 1.871s.804 2.171.916 2.321 1.582 2.415 3.832 3.387c.536.231.954.369 1.279.473.537.171 1.026.146 1.413.089.431-.064 1.327-.542 1.514-1.066s.187-.973.131-1.067-.207-.151-.43-.263"/></svg>';

  // Corta por letra inteira (acento e emoji contam como uma), tira quebra de linha e caractere invisível.
  const limpar = (texto) => {
    const puro = String(texto || '').normalize('NFC').replace(/[\p{Cc}\u200b\u202a-\u202e\u2066-\u2069]/gu, ' ').replace(/\s+/g, ' ').replace(/^ /, '');
    const letras = Intl.Segmenter ? [...new Intl.Segmenter('pt', { granularity: 'grapheme' }).segment(puro)].map((s) => s.segment) : Array.from(puro);
    return letras.slice(0, LIMITE).join('');
  };
  const daUrl = () => limpar(new URLSearchParams(location.search).get('marca')).trim();
  let atual = '', escolhido = '';
  const mensagem = (marca, assunto = escolhido) => `Oi, Igor! Quero um vídeo da série para a minha marca.\nMarca: ${marca}\nProduto: ${assunto && `\nPacote: ${assunto}`}`;
  const pacote = (nome) => { escolhido = nome; ligar(atual); };
  const ligar = (marca) => (atual = marca, document.querySelectorAll('[data-zap]').forEach((a) => {
    a.href = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(mensagem(marca, a.dataset.assunto))}`;
  }));

  document.querySelectorAll('.pedra').forEach((b) => {
    const icone = 'zap' in b.dataset ? zap : seta;
    if (icone === zap) b.setAttribute('aria-label', `${b.textContent}, abrir o WhatsApp`);
    b.innerHTML = `<span class="pedra-texto">${b.textContent}</span><span class="pedra-ponta" aria-hidden="true"><span>${icone}${icone}</span></span>`;
  });
  ligar(daUrl());
  window.kit = { limpar, daUrl, ligar, pacote, calmo, LIMITE };
})();

/* Ícones, Reel e o nome da marca aparecendo em todo lugar ao mesmo tempo. */
(() => {
  const I = {
    curtir: '<svg viewBox="0 0 24 24"><path d="M12 20.4S3 15.2 3 8.9A4.9 4.9 0 0 1 7.900 4 5 5 0 0 1 12 6.300 5 5 0 0 1 16.100 4 4.900 4.900 0 0 1 21 8.900c0 6.300-9 11.500-9 11.500z"/></svg>',
    comentar: '<svg viewBox="0 0 24 24"><path d="M20.300 16.600A9.300 9.300 0 1 0 16.600 20.300L20 21a.8.8 0 0 0 1-1z"/></svg>',
    enviar: '<svg viewBox="0 0 24 24"><path d="M4.300 3.800h15.400a1.700 1.700 0 0 1 1.500 2.500l-7.300 13.400a1.700 1.700 0 0 1-3.100-.300L8.700 12.300 3.200 6.800a1.750 1.750 0 0 1 1.100-3zM8.700 12.300l6-3.500"/></svg>',
    selo: '<svg viewBox="0 0 24 24"><path d="M12 1.500l2.600 2.200 3.400-.4 1.200 3.200 3.100 1.400-.6 3.400 1.800 2.900-2.500 2.300-.2 3.400-3.400.6-2 2.800-3.400-1.200-3.400 1.200-2-2.800-3.400-.6-.2-3.400L.5 14.200l1.800-2.900-.6-3.400 3.100-1.400L6 3.300l3.400.4z"/><path d="M7 12.300l3.400 3.300L17 9" style="fill:none;stroke:#fff;stroke-width:2.200"/></svg>',
    repostar: '<svg viewBox="0 0 24 24"><path d="M4 13V9.500a4 4 0 0 1 4-4h9.500M14.300 2.200l3.300 3.300-3.300 3.300M20 11v3.500a4 4 0 0 1-4 4H6.500M9.700 15.200l-3.300 3.300 3.300 3.300"/></svg>',
    mais: '<svg viewBox="0 0 24 24"><path d="M3.500 9h17M3.500 15.500h10.500"/></svg>',
    salvar: '<svg viewBox="0 0 24 24"><path d="M6.500 3h11A1.500 1.500 0 0 1 19 4.500V21l-7-5.500L5 21V4.500A1.500 1.500 0 0 1 6.500 3z"/></svg>',
    voltar: '<svg viewBox="0 0 24 24"><path d="M15 4.500 7.500 12l7.500 7.500"/></svg>',
    criar: '<svg viewBox="0 0 24 24"><path d="M12 3.500v17M3.500 12h17"/></svg>',
    casa: '<svg viewBox="0 0 24 24"><path d="M3.500 10.500 12 3l8.500 7.500V21H15v-5.500a3 3 0 0 0-6 0V21H3.500z"/></svg>',
    reels: '<svg viewBox="0 0 24 24" style="fill:currentColor;stroke:none"><path fill-rule="evenodd" d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zm2.700 6.200v7.600a.6.6 0 0 0 .9.500l6.400-3.800a.6.6 0 0 0 0-1l-6.400-3.800a.6.6 0 0 0-.9.500z"/></svg>',
    busca: '<svg viewBox="0 0 24 24"><circle cx="10.800" cy="10.800" r="7.300"/><path d="m16.200 16.200 5 5"/></svg>',
    sinal: '<svg viewBox="0 0 54 12" style="fill:currentColor;stroke:none;width:54px;height:12px"><path d="M0 8h3v4H0zM4.500 5.500h3V12h-3zM9 3h3v9H9zM13.500 0h3v12h-3z"/><path d="M27 1.200c-2.400 0-4.500.9-6.100 2.500l1.300 1.400A6.700 6.700 0 0 1 27 3.200c1.900 0 3.600.7 4.800 1.900l1.300-1.400A8.600 8.600 0 0 0 27 1.200zm0 4a4.700 4.700 0 0 0-3.300 1.400L25 8a2.900 2.900 0 0 1 4 0l1.300-1.400A4.700 4.700 0 0 0 27 5.200zm0 3.700L25.400 10.400 27 12l1.600-1.600z"/><path fill-rule="evenodd" d="M39.500.5h9a3 3 0 0 1 3 3v5a3 3 0 0 1-3 3h-9a3 3 0 0 1-3-3v-5a3 3 0 0 1 3-3zm0 1.200a1.800 1.800 0 0 0-1.800 1.800v5a1.800 1.800 0 0 0 1.800 1.800h9a1.800 1.800 0 0 0 1.800-1.800v-5a1.800 1.800 0 0 0-1.800-1.800zM39.700 2.700h8.600a1 1 0 0 1 1 1v4.600a1 1 0 0 1-1 1h-8.600a1 1 0 0 1-1-1V3.700a1 1 0 0 1 1-1zM52.500 4.300c.9.300 1.400 1 1.400 1.700s-.5 1.400-1.400 1.700z"/></svg>',
    play: '<svg viewBox="0 0 24 24" style="fill:currentColor;stroke:none"><path d="M7 4.500v15l12-7.500z"/></svg>',
  };
  const conta = `igor_cferreira<i class="selo">${I.selo}</i>`;
  document.querySelectorAll('[data-reel]').forEach((r) => {
    r.classList.add('reel', 'ig');
    // Sem contagem ao lado dos ícones: é uma simulação, então nenhum número inventado.
    r.innerHTML = `<div class="reel-tela">
      <img class="reel-eu" src="/midia-kit/assets/igor-claro-900.webp" srcset="/midia-kit/assets/igor-claro-900.webp 900w, /midia-kit/assets/igor-claro-1500.webp 1500w" sizes="(min-width: 900px) 460px, 118vw" width="1500" height="1494" alt="Igor de Castro sorrindo e apontando para o nome da marca">
      <div class="reel-som"></div>
      <div class="reel-status" aria-hidden="true"><span>9:41</span>${I.sinal}</div>
      <div class="reel-topo"><i aria-hidden="true">${I.voltar}</i><span class="simula">Simulação</span><i aria-hidden="true">${I.criar}</i></div>
      <div class="reel-lado"><button class="curtir" type="button" aria-label="Curtir a simulação" aria-pressed="false">${I.curtir}</button><i aria-hidden="true">${I.comentar}</i><i class="some" aria-hidden="true">${I.repostar}</i><i aria-hidden="true">${I.enviar}</i><i class="some" aria-hidden="true">${I.salvar}</i><i class="some" aria-hidden="true">${I.mais}</i></div>
      <div class="reel-pe"><div class="quem"><img class="foto" src="/midia-kit/assets/avatar.webp" width="36" height="36" alt=""><div class="dados"><b>${conta}<a class="seguir" href="https://www.instagram.com/igor_cferreira/" target="_blank" rel="noopener">Seguir</a></b><span class="par">Parceria paga com <span data-nome></span></span></div></div>
        <p class="legenda some">Um site feito só para <span data-nome></span>.</p></div>
      <div class="reel-barra" aria-hidden="true"><i></i></div></div>
      <div class="reel-nav" aria-hidden="true">${I.casa}${I.reels}${I.enviar}${I.busca}<img class="foto" src="/midia-kit/assets/avatar.webp" width="26" height="26" alt=""></div>`;
    const curtir = r.querySelector('.curtir'), marcar = (v) => curtir.setAttribute('aria-pressed', v);
    curtir.onclick = () => marcar(curtir.getAttribute('aria-pressed') !== 'true');
    r.querySelector('.reel-eu').parentNode.addEventListener('dblclick', (e) => { if (!e.target.closest('button, a')) marcar(true); });
  });
  document.querySelectorAll('[data-conta]').forEach((e) => { e.innerHTML = conta; });
  document.querySelectorAll('[data-i]').forEach((e) => { e.innerHTML = I[e.dataset.i]; });

  const campo = document.getElementById('marca'), lapis = document.createElement('canvas').getContext('2d');
  const caber = () => {
    const e = getComputedStyle(campo), texto = campo.value || campo.placeholder, teto = parseFloat(e.getPropertyValue('--teto')) || 40;
    lapis.font = `${e.fontWeight} 100px "Space Grotesk"`;
    campo.style.fontSize = `${Math.max(16, Math.min(teto, campo.clientWidth * .95 / (lapis.measureText(texto).width / 100)))}px`;
  };
  const mudar = () => {
    const limpo = kit.limpar(campo.value);
    if (limpo !== campo.value) campo.value = limpo;
    document.querySelectorAll('[data-nome]').forEach((e) => { e.textContent = limpo.trim() || e.dataset.vazio || 'sua marca'; });
    document.querySelectorAll('.com > span').forEach((e) => { if (limpo.trim()) e.textContent = limpo.trim(); }); document.querySelector('.cabeca')?.classList.toggle('tem-dupla', !!limpo.trim());
    document.querySelectorAll('.fim-nome').forEach((e) => { e.textContent = limpo.trim() ? `${limpo.trim()}?` : '?'; e.parentNode.classList.toggle('com-nome', !!limpo.trim()); e.previousElementSibling.hidden = !limpo.trim(); });
    document.body.classList.toggle('tem-nome', !!limpo.trim());
    caber(); kit.ligar(limpo.trim());
  };
  let compondo = false;
  campo.addEventListener('compositionstart', () => { compondo = true; });
  campo.addEventListener('compositionend', () => { compondo = false; mudar(); });
  campo.addEventListener('input', () => (compondo ? caber() : mudar()));
  campo.addEventListener('keydown', (e) => { if (e.key === 'Enter') campo.blur(); });
  addEventListener('resize', caber);
  campo.value = kit.daUrl(); mudar();
  document.fonts.load('700 40px "Space Grotesk"').then(caber);
})();

/* Da grade para baixo. Os vídeos tocam uma vez quando aparecem e param no último quadro. */
(() => {
  // No celular entra a gravação do site no celular, não um corte da outra.
  const cinema = document.querySelector('.janela video');
  if (matchMedia('(max-width: 899px)').matches) { cinema.poster = '/midia-kit/assets/site-cinemark-cel.webp'; cinema.src = '/midia-kit/assets/site-cinemark-cel.mp4'; }
  if (!kit.calmo) {
    const olho = new IntersectionObserver((v) => v.forEach(({ target: t, isIntersecting: vendo }) => { if (vendo) { t.currentTime = 0; t.play().catch(() => {}); } else t.pause(); }), { threshold: .55 });
    document.querySelectorAll('video[data-toca]').forEach((v) => olho.observe(v));
  }
  // No computador o site abre ali mesmo. No celular, em outra aba: dentro da página ele prenderia o dedo.
  const janela = document.querySelector('.janela'), abrir = document.querySelector('.mexer');
  abrir.addEventListener('click', (e) => {
    if (!matchMedia('(min-width: 900px)').matches) return;
    e.preventDefault();
    const f = document.createElement('iframe'); f.src = abrir.href; f.title = 'Site conceito da Cinemark, no ar'; f.allow = 'autoplay; fullscreen';
    janela.append(f); janela.classList.add('no-ar'); f.focus();
  });
  const leva = document.querySelector('.leva'), botoes = leva.querySelectorAll('.fiada button');
  const escolher = (b) => {
    botoes.forEach((x) => x.setAttribute('aria-pressed', x === b));
    leva.classList.toggle('com-site', b.dataset.pacote === 'Vídeo e site no ar');
    kit.pacote(b.dataset.pacote);
  };
  botoes.forEach((b) => { b.onclick = () => escolher(b); });
})();

/* Topo: tom conforme o que passa por trás, assinatura em dupla e menu em fiadas. */
(() => {
  const topo = document.querySelector('.cabeca'), lamina = topo.querySelector('.lamina'), abre = topo.querySelector('.abre');
  const ids = ['videos', 'site', 'como', 'leva', 'perguntas'], partes = ids.map((id) => document.getElementById(id));
  const links = [...topo.querySelectorAll('a[href^="#"]')];
  const escuro = document.querySelector('.janela'), verde = document.querySelector('.fim'), convite = document.querySelector('.hero .pedra');
  let pedido = 0, antes = '';
  const medir = () => {
    pedido = 0;
    const meio = topo.offsetTop + topo.offsetHeight / 2, linha = innerHeight * .42;
    const em = (e) => { const r = e.getBoundingClientRect(); return r.top < meio && r.bottom > meio; };
    topo.classList.toggle('no-escuro', em(escuro)); topo.classList.toggle('no-verde', em(verde));
    topo.classList.toggle('chama', convite.getBoundingClientRect().bottom < meio + 40);
    let atual = '';
    partes.forEach((e, i) => {
      const r = e.getBoundingClientRect(), p = Math.min(1, Math.max(0, (linha - r.top) / r.height));
      if (p > 0 && p < 1) atual = ids[i];
    });
    if (atual !== antes) { antes = atual; links.forEach((a) => (a.hash === `#${atual}` ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'))); }
  };
  const avisar = () => { pedido ||= requestAnimationFrame(medir); };
  addEventListener('scroll', avisar, { passive: true }); addEventListener('resize', avisar); new ResizeObserver(avisar).observe(document.body); medir();

  const abrir = (sim) => { topo.classList.toggle('aberto', sim); abre.setAttribute('aria-expanded', sim); abre.setAttribute('aria-label', sim ? 'Fechar menu' : 'Abrir menu'); };
  abre.onclick = () => abrir(!topo.classList.contains('aberto'));
  document.addEventListener('pointerdown', (e) => { if (!topo.contains(e.target)) abrir(false); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && topo.classList.contains('aberto')) { abrir(false); abre.focus(); } });
  topo.querySelector('.fiadas').addEventListener('click', (e) => { if (e.target.closest('a')) abrir(false); });
  links.forEach((a) => a.addEventListener('click', (e) => {
    e.preventDefault(); const alvo = document.querySelector(a.hash);
    alvo.tabIndex = -1; alvo.focus({ preventScroll: true }); rolagem.ir(alvo);
  }));

  // Brilho que acompanha o mouse no vidro.
  const vidro = topo.querySelector('.vidro');
  lamina.addEventListener('pointermove', (e) => { const r = lamina.getBoundingClientRect(); vidro.style.setProperty('--x', `${e.clientX - r.left}px`); vidro.style.setProperty('--y', `${e.clientY - r.top}px`); });
})();
