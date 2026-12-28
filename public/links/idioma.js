// Idioma da página inicial. O português é o que está escrito no HTML; o inglês mora nos atributos data-en (texto),
// data-en-href e data-en-label de cada elemento. A escolha fica guardada e vale também para o /portfolio.
// O <head> já pôs o lang certo antes de desenhar; aqui os textos trocam. /?lang=en abre direto em inglês.
(function () {
  'use strict';
  const html = document.documentElement;
  const botao = document.querySelector('.idioma');
  const cabeca = [
    [document.querySelector('title'), 'textContent', 'Igor de Castro · Software and AI'],
    [document.querySelector('meta[name="description"]'), 'content', 'Igor de Castro, developer and co-founder of Kyber. Professional websites for companies, the Método Um Prompt course and videos for brands. Talk to me directly on WhatsApp.'],
  ].map(([el, campo, en]) => ({ el, campo, pt: el[campo], en }));
  const itens = [...cabeca];
  document.querySelectorAll('[data-en], [data-en-href], [data-en-label]').forEach((el) => {
    const d = el.dataset;
    if (d.en) {
      const no = Array.from(el.childNodes).find((n) => n.nodeType === 3 && n.data.trim());
      itens.push({ el: no, campo: 'data', pt: no.data, en: d.en });
    }
    if (d.enHref) itens.push({ el, campo: 'href', pt: el.href, en: d.enHref });
    if (d.enLabel) itens.push({ el, campo: 'ariaLabel', pt: el.ariaLabel, en: d.enLabel });
  });

  const aplica = (sigla) => {
    html.lang = sigla === 'en' ? 'en' : 'pt-BR';
    itens.forEach((i) => { i.el[i.campo] = i[sigla]; });
    const [lang, rotulo] = sigla === 'en' ? ['pt-BR', 'Mudar para português'] : ['en', 'Switch to English'];
    botao.lang = botao.hreflang = lang;
    botao.href = sigla === 'en' ? '/?lang=pt' : '/?lang=en';
    botao.title = botao.ariaLabel = rotulo;
  };
  if (html.lang === 'en') aplica('en');

  botao.addEventListener('click', (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    const sigla = html.lang === 'en' ? 'pt' : 'en';
    try { localStorage.setItem('idioma', sigla); } catch (x) { /* sem armazenamento */ }
    history.replaceState(null, '', '/');
    const anima = document.startViewTransition && !matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (anima) document.startViewTransition(() => aplica(sigla)); else aplica(sigla);
  });
})();
