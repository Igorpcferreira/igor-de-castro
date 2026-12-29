// Tela de carregamento da página inicial e do /portfolio, versão "o castro" (16/12/2026). Antes era uma imagem parada.
// Castro quer dizer fortaleza no alto do morro: a malha de pontos do site vira um terreno em 3D e, conforme
// a página carrega, pontos sobem do chão e constroem o IC de baixo para cima.
// 1. Tudo num canvas só, em WebGL puro (sem biblioteca): céu, terreno, sinais e os pontos do símbolo.
// 2. A porcentagem é real (imagens da primeira tela e fontes) e aparece escrita nos pontos do chão.
//    Nunca anda mais rápido que `min`, para a cena ser vista; toque, clique ou tecla pula a espera.
//    Quem volta na mesma visita vê a versão curta.
// 3. No 100% o símbolo fica sólido, uma onda corre o terreno, a câmera sobe e olha para baixo (o chão vira a
//    malha de frente do field.js) e o símbolo e o nome voam, cada um para o seu lugar, na pílula do topo.
// Sem WebGL: a imagem antiga (abertura-pc/celular.webp) com contagem e barra.
// Celular fraco: a cena começa na nitidez que o aparelho deve aguentar, mede os quadros e baixa sozinha se precisar
// (NITIDEZ); os shaders compilam em paralelo e a contagem só começa com a cena pronta.
// Para conferir um quadro: /?abertura=62 congela em 62%.
(function () {
  'use strict';

  const html = document.documentElement;
  const BASE = '/links/assets/';
  const reduzido = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduzido || !html.classList.contains('ab-espera')) { html.classList.remove('ab-espera'); return; }
  html.classList.add('ab-com');

  const ab = document.querySelector('.ab');
  const tela = ab.querySelector('.ab-tela');
  const marca = ab.querySelector('.ab-marca');
  const nome = ab.querySelector('.ab-nome');
  const valor = ab.querySelector('.ab-num b');
  const congela = parseFloat(new URLSearchParams(location.search).get('abertura'));

  let jaViu = false;
  try { jaViu = sessionStorage.getItem('ab-viu') === '1'; sessionStorage.setItem('ab-viu', '1'); } catch (e) { /* sem armazenamento */ }

  const trava = (v, a, b) => Math.max(a, Math.min(b, v));
  const suave = (t) => t * t * (3 - 2 * t);

  // Estado que a cena lê a cada quadro: porcentagem e a hora em que cada momento começou.
  const estado = { p: 0, onda: -1, saida: -1, abre: -1 };
  const toque = matchMedia('(pointer: coarse)').matches;
  let min = jaViu ? 600 : 1500, inicio = 0, antes = 0, mostrado = 0;
  let cena = montaCena(tela, comeca, () => { cena = null; semWebGL(); comeca(); });
  if (!cena) semWebGL();

  // ---------- Contagem real ----------
  const itens = Array.from(document.querySelectorAll('.ia-person img, .ia-brain img, .mosaic-col .tile:nth-child(-n+3) img, [data-ab]'));
  const promessas = itens.map((img) => (img.decode ? img.decode() : Promise.resolve()).catch(() => {}));
  if (document.fonts) promessas.push(document.fonts.ready);
  let prontos = 0;
  const total = promessas.length;
  promessas.forEach((p) => p.then(() => { prontos++; }));
  setTimeout(() => { prontos = total; }, 3500); // internet lenta: abre com o que já chegou, o resto entra depois

  const pula = () => { min = 1; };
  ['pointerdown', 'keydown'].forEach((e) => addEventListener(e, pula, { passive: true }));

  if (!cena) comeca();
  setTimeout(comeca, 1500); // shader que demora demais não segura a página

  function comeca() {
    if (inicio) return;
    inicio = antes = performance.now();
    if (isNaN(congela)) { requestAnimationFrame(conta); return; }
    setInterval(() => html.classList.add('ab-espera'), 200); // segura a trava de 7 s do <head>
    mostrado = trava(congela, 0, 100);
    pinta();
  }
  function pinta() {
    estado.p = mostrado / 100;
    if (cena) return; // com a cena, número e barra estão no canvas: nada de mexer no DOM a cada quadro
    valor.textContent = String(Math.round(mostrado));
    ab.style.setProperty('--p', mostrado.toFixed(1));
  }
  function conta(agora) {
    // Aba aberta em segundo plano: a trava do <head> já mostrou a página; a abertura não volta por cima dela.
    if (!html.classList.contains('ab-espera')) { encerra(); return; }
    const dt = trava((agora - antes) / 1000, 0, .1); antes = agora;
    const teto = trava((agora - inicio) / min, 0, 1) * 100;
    const alvo = Math.min((prontos / total) * 100, teto);
    mostrado += (alvo - mostrado) * (1 - Math.exp(-dt * 11));
    if (alvo >= 100 && mostrado > 99.2) mostrado = 100;
    pinta();
    if (mostrado < 100) { requestAnimationFrame(conta); return; }
    estado.onda = performance.now();
    ab.classList.add('ab-cheio');
    setTimeout(sair, jaViu || min === 1 ? 180 : 420);
  }

  // ---------- Passagem ----------
  function sair() {
    ['pointerdown', 'keydown'].forEach((e) => removeEventListener(e, pula));
    // Onde o símbolo e o nome ficam dentro da logo da pílula (coordenadas do viewBox 1076 1002 2668 396).
    const pilula = document.querySelector('.badge-logo .lg').getBoundingClientRect();
    const u = pilula.width / 2668;
    const voa = (el, [x, y, w, h], atraso) => {
      const a = el.getBoundingClientRect();
      const dx = pilula.left + (x + w / 2 - 1076) * u - (a.left + a.width / 2);
      const dy = pilula.top + (y + h / 2 - 1002) * u - (a.top + a.height / 2);
      const o = { duration: 950, delay: atraso, easing: 'cubic-bezier(.65, 0, .18, 1)', fill: 'forwards' };
      // De lado vai antes: o selo sai de cima do nome e só depois desce ao lado dele, sem esbarrar.
      el.animate([{ translate: '0 0' }, { translate: `${dx}px 0` }], { ...o, duration: 640 });
      return el.animate([{ transform: 'none' }, { transform: `translateY(${dy}px) scale(${w * u / a.width})` }], o).finished;
    };
    const some = (el, d) => el.animate([{ opacity: 1 }, { opacity: 0 }], { duration: d, fill: 'forwards', easing: 'ease-out' }).finished;

    estado.saida = performance.now();
    html.classList.add('ab-saindo');
    // Daqui a página anima por baixo e a malha de verdade (field.js) abre do centro; a cena abre junto, no mesmo raio.
    setTimeout(() => { estado.abre = performance.now(); html.classList.remove('ab-espera'); }, 320);

    const passos = [
      voa(marca, [1085, 1011, 378, 378], 20),
      voa(nome, [1597, 1050, 2140, 300], 110),
      some(ab.querySelector('.ab-user'), 260),
      some(ab.querySelector('.ab-conta'), 260),
      cena ? new Promise((r) => setTimeout(r, 1470)) : some(ab.querySelector('.ab-fundo'), 900),
    ];
    Promise.all(passos).then(encerra, encerra);
    setTimeout(encerra, 3000);
  }

  let acabou = false;
  function encerra() {
    if (acabou) return;
    acabou = true;
    html.classList.remove('ab-espera', 'ab-saindo');
    html.classList.add('ab-pousou');
    if (cena) cena.desmonta();
    // No /portfolio (React) o elemento fica, vazio: tirar do lugar antes da hidratação quebraria a página.
    if (ab.hasAttribute('data-fica')) ab.replaceChildren(); else ab.remove();
  }

  function semWebGL() {
    ab.classList.add('ab-sem-gl');
    const img = new Image();
    img.src = BASE + (matchMedia('(max-aspect-ratio: 4/5)').matches ? 'abertura-celular.webp' : 'abertura-pc.webp');
    img.decode().then(() => ab.style.setProperty('--ab-img', `url(${img.src})`)).catch(() => {});
  }

  // ---------- A cena ----------
  function montaCena(cv, pronta, falhou) {
    let gl = null;
    try { gl = cv.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: false }); } catch (e) { gl = null; }
    if (!gl || gl.getParameter(gl.MAX_VERTEX_TEXTURE_IMAGE_UNITS) < 1) return null;

    const PASSO = .09;      // distância entre os pontos do terreno
    const FUNDO = 19;       // até onde o terreno vai
    const FOCO = 1.6;       // lente
    const N_SINAIS = 9;
    // Pontos de tela por ponto de CSS. Começa pelo tipo de aparelho e desce um degrau quando os quadros atrasam.
    const NITIDEZ = [2, 1.5, 1.15, .85];
    const fraco = (navigator.deviceMemory || 8) <= 3 || (navigator.hardwareConcurrency || 8) <= 4;
    let nivel = toque ? (fraco ? 2 : 1) : 0;
    const paralelo = gl.getExtension('KHR_parallel_shader_compile');
    const COLUNAS = 72;     // pontos na largura do número

    // Comum aos três desenhos: a abertura circular que sai do centro, no mesmo raio da onda do field.js.
    const ABRE = `
      uniform vec2 uCentro; uniform float uRaio; uniform float uSome;
      float abre(vec2 px){ return uSome * (uRaio < 0.0 ? 1.0 : smoothstep(uRaio - 150.0, uRaio + 10.0, distance(px, uCentro))); }`;
    const CHAO = `
      uniform float uTempo, uSaida, uAltura, uGiro, uHoriz, uAspecto, uCamX, uOnda;
      // Vale plano no meio (onde fica o número) e morros dos lados.
      float morro(vec2 w){
        float lado = smoothstep(.9, 4.2, abs(w.x));
        float h = sin(w.x * .9 + sin(w.y * .42) * 1.4) * .34 + sin(w.y * .8 + w.x * .5) * .26 + sin(w.x * 2.1 - w.y * 1.3) * .09;
        return (h + .22) * lado * 1.25 + sin(w.y * 1.7 + w.x * 1.1 + uTempo * .8) * .025;
      }
      // A câmera vai de "olhando o horizonte" (0) a "olhando para baixo" (90 graus).
      vec3 projeta(vec3 q){
        float Y = q.y - uAltura, c = cos(uGiro), s = sin(uGiro);
        float yy = Y * c + q.z * s, zz = q.z * c - Y * s;
        return vec3((q.x - uCamX) * ${FOCO.toFixed(2)} / (zz * uAspecto), uHoriz + yy * ${FOCO.toFixed(2)} / zz, zz);
      }`;

    // Um ponto de luz: macio quando fora de foco (vM = 0), definido quando em foco.
    const LUZ = `
      uniform float uDpr; varying float vA; varying float vQ; varying float vM;
      ${ABRE}
      void main(){
        float t = length(gl_PointCoord - .5) * 2.0;
        if (t >= 1.0 || vA <= 0.0) discard;
        float g = mix(pow(1.0 - t, 1.2), 1.0 - smoothstep(.35, .95, t), vM);
        vec3 cor = mix(vec3(82., 255., 125.), vec3(206., 255., 219.), vQ) / 255.;
        float a = min(vA, 1.0) * g * abre(gl_FragCoord.xy / uDpr);
        gl_FragColor = vec4(cor * a, a * .6);
      }`;

    const ceu = programa(`attribute vec2 a; void main(){ gl_Position = vec4(a, 0.0, 1.0); }`, `
      uniform vec2 uTela; uniform float uDpr, uP, uHoriz, uSaida, uFlash, uTempo;
      ${ABRE}
      float acaso(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
      void main(){
        vec2 px = gl_FragCoord.xy / uDpr;
        vec2 n = px / uTela * 2.0 - 1.0;
        float asp = uTela.x / uTela.y;
        float y = n.y - uHoriz;
        float x = n.x * asp;
        vec3 verde = vec3(82., 255., 125.) / 255., claro = vec3(165., 255., 190.) / 255.;
        vec3 noite = vec3(7., 9., 8.) / 255., cor = noite;
        // O amanhecer: o brilho atrás do morro cresce com a porcentagem.
        float forca = .10 + .26 * uP + .42 * uFlash;
        float larg = mix(.55, 1.15, uP) * min(1.0, asp * .8 + .25);
        float alto = y > 0.0 ? mix(.22, .62, uP) : .16;
        cor += verde * .62 * forca * exp(-(x * x) / (larg * larg) - (y * y) / (alto * alto));
        if (y > 0.0) {
          // Feixes muito leves, na inclinação do I da logo, só no céu.
          float f = x - y * .466;
          float feixe = pow(.5 + .5 * sin(f * 5.0 + uTempo * .22), 10.0) + .6 * pow(.5 + .5 * sin(f * 8.3 - uTempo * .31 + 2.0), 14.0);
          cor += verde * feixe * .055 * uP * smoothstep(0.0, .06, y) * exp(-max(y, 0.0) * 1.9) * exp(-x * x * .9);
          // Estrelas: uma em cada poucas casas de uma grade, piscando devagar.
          vec2 casa = floor(px / 46.0), dc = px - (casa + .2 + .6 * vec2(acaso(casa), acaso(casa + 7.3))) * 46.0;
          float st = step(.62, acaso(casa + 3.1)) * exp(-dot(dc, dc) * 1.5) * (.35 + .65 * acaso(casa + 1.7));
          cor += claro * st * .6 * (.6 + .4 * sin(uTempo * 1.6 + acaso(casa) * 40.0)) * smoothstep(.08, .5, y);
        }
        // A linha do horizonte é a barra de progresso: abre do centro para os lados.
        float meia = uP * asp * 1.02;
        float dentro = 1.0 - smoothstep(meia - .25 * uP - .001, meia, abs(x));
        float dpx = abs(y) * uTela.y * .5;
        cor += mix(verde, claro, .5) * dentro * (exp(-dpx * dpx * .9) * .85 + exp(-dpx * .16) * .16) * (.65 + uFlash);
        float ponta = length(vec2((abs(x) - meia) * uTela.y * .06, dpx));
        cor += claro * exp(-ponta * .7) * (1.0 - smoothstep(.97, 1.0, uP)) * step(.004, uP) * .9;
        cor = mix(cor, noite, uSaida);
        // Granulado de meio tom: tira as faixas que o degradê escuro deixava na imagem antiga.
        cor += (acaso(gl_FragCoord.xy) - .5) / 170.0;
        float a = abre(px);
        gl_FragColor = vec4(cor * a, a);
      }`);

    const chao = programa(`
      attribute vec3 a;                         // x, linha, peso
      uniform float uAnda, uDpr, uP, uFlash, uNumero, uLargo; uniform vec2 uTela;
      uniform vec4 uSinais[${N_SINAIS}];        // linha em que corre, cabeça, comprimento, sentido (2 ou -2: de lado)
      varying float vA; varying float vQ; varying float vM;
      ${CHAO}
      void main(){
        float z = a.y * ${PASSO} - mod(uAnda, ${PASSO});
        vec2 w = vec2(a.x, z + uAnda);
        float h = morro(w) * (1.0 - uSaida);
        // Onda do 100%: nasce no horizonte e vem na direção de quem olha.
        float d = (length(vec2(a.x * .8, z - 15.0)) - uOnda) / .75;
        float crista = uOnda < 0.0 ? 0.0 : exp(-d * d);
        h += crista * .34 * (1.0 - uSaida);
        float q = 0.0;
        for (int i = 0; i < ${N_SINAIS}; i++) {
          vec4 s = uSinais[i];
          bool lado = abs(s.w) > 1.5;
          float fora = lado ? abs(w.y - s.x) : abs(w.x - s.x);
          float r = (lado ? s.y - w.x : s.y - w.y) * sign(s.w);
          if (fora < ${(PASSO * .5).toFixed(4)} && r > 0.0 && r < s.z) { float k = 1.0 - r / s.z; q = max(q, k * k); }
        }
        vec3 t = projeta(vec3(a.x, h, z));
        vA = 0.0; vQ = 0.0; vM = 1.0;
        if (t.z < .35) { gl_Position = vec4(3.0, 3.0, 0.0, 1.0); gl_PointSize = 1.0; return; }
        gl_Position = vec4(t.xy, 0.0, 1.0);
        float px = uTela.y * .5 * ${FOCO.toFixed(2)} / t.z * .021 * (1.0 + q * .9 + crista * .7);
        px = mix(px, 2.6, uSaida);
        float nitido = smoothstep(1.2, 3.2, t.z);          // perto da câmera sai de foco
        float quer = max(px * mix(2.6, 1.6, nitido), 1.5);
        gl_PointSize = quer * uDpr * 1.25;
        float nevoa = mix(exp(-t.z * .115), .55, uSaida);
        float luz = .42 + .9 * smoothstep(-.1, .75, h) + .35 * uP;
        vA = nevoa * luz * a.z * mix(.42, 1.0, nitido) * min(1.0, px * 2.6 / quer + .25);
        // Em volta do número o chão apaga um pouco, para ele ler.
        float lx = a.x / (uLargo * .62); lx *= lx;
        float perto = exp(-lx * lx) * smoothstep(1.7, 2.6, z) * (1.0 - smoothstep(4.9, 6.2, z)) * uNumero;
        vA *= 1.0 - perto * .8;
        vA = max(vA, q * .95 * exp(-t.z * .05)) + crista * .55 + uFlash * .12 * nevoa;
        vQ = clamp(q + crista * .6, 0.0, 1.0);
        vM = nitido;
      }`, LUZ);

    // O número: uma malha mais fina deitada no chão, parada em relação à câmera. A textura diz que pontos acendem.
    const numero = programa(`
      attribute vec4 a;                         // x, z, e o lugar na textura
      uniform float uDpr, uNumero, uLargo, uFlash; uniform vec2 uTela; uniform sampler2D uTex;
      varying float vA; varying float vQ; varying float vM;
      ${CHAO}
      void main(){
        float n = smoothstep(.35, .65, texture2D(uTex, a.zw).r) * uNumero;
        vec3 t = projeta(vec3(a.x * uLargo, .05 + .03 * sin(uTempo * 3.0 + a.y * 2.0), a.y));
        gl_Position = vec4(t.xy, 0.0, 1.0);
        gl_PointSize = uTela.y * .5 * ${FOCO.toFixed(2)} / t.z * uLargo / ${COLUNAS}.0 * uDpr * .98;
        vA = n; vQ = .55 + .45 * max(a.w, uFlash); vM = 1.0;
        if (n < .02) gl_Position = vec4(3.0, 3.0, 0.0, 1.0);
      }`, LUZ);

    const simbolo = programa(`
      attribute vec4 a;                         // lugar no selo (0 a 1, de baixo para cima), acaso, é branco?
      attribute vec3 o;                         // de onde sai no terreno: x, z; e o giro do voo
      uniform vec4 uSelo; uniform vec2 uTela; uniform float uDpr, uP, uAnda, uPonto, uSolido;
      varying float vA; varying float vB; varying float vQ;
      ${CHAO}
      void main(){
        // Constrói de baixo para cima, pedra por pedra.
        float ordem = a.y * .82 + a.z * .18;
        float e = clamp((uP * 1.42 - ordem) / .42, 0.0, 1.0);
        float k = e * e * (3.0 - 2.0 * e);
        vec3 c = projeta(vec3(o.x, morro(vec2(o.x, o.y + uAnda)), o.y));
        vec2 fim = vec2(uSelo.x + a.x * uSelo.z, uSelo.y + (1.0 - a.y) * uSelo.w) / uTela * vec2(2.0, -2.0) + vec2(-1.0, 1.0);
        float arco = sin(3.14159 * k);
        vec2 pos = mix(c.xy, fim, k) + vec2(cos(o.z + k * 5.0) / uAspecto, sin(o.z + k * 5.0) * .6) * arco * .16;
        gl_Position = vec4(pos, 0.0, 1.0);
        float pousou = smoothstep(.86, 1.0, e);
        gl_PointSize = uDpr * mix(2.2 + arco * 1.8, uPonto, pousou);
        vA = smoothstep(0.0, .12, e) * (1.0 - uSolido);
        vQ = max(arco, pousou * (1.0 - smoothstep(0.0, .2, uP * 1.42 - ordem - .42)));
        vB = a.w;
      }`, `
      uniform float uDpr; varying float vA; varying float vB; varying float vQ;
      ${ABRE}
      void main(){
        float t = length(gl_PointCoord - .5) * 2.0;
        if (t >= 1.0) discard;
        vec3 cor = mix(mix(vec3(82., 255., 125.), vec3(243., 247., 241.), vB), vec3(206., 255., 219.), vQ * .8) / 255.;
        float a = vA * (1.0 - smoothstep(.6, 1.0, t)) * abre(gl_FragCoord.xy / uDpr);
        gl_FragColor = vec4(cor * a, a);
      }`);

    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

    // O número, desenhado numa textura pequena que o terreno lê.
    const tn = document.createElement('canvas'); tn.width = 256; tn.height = 128;
    const t2 = tn.getContext('2d');
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
    [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]
      .forEach(([k, v]) => gl.texParameteri(gl.TEXTURE_2D, k, v));
    let escrito = '';
    function escreve(txt) {
      if (txt === escrito) return; escrito = txt;
      t2.fillStyle = '#000'; t2.fillRect(0, 0, 256, 128);
      t2.fillStyle = '#fff'; t2.textAlign = 'center';
      t2.font = '800 124px "JetBrains Mono", Menlo, Consolas, monospace';
      t2.fillText(txt, 128, 110, 250);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, tn);
    }

    const bQuad = buffer(new Float32Array([-1, -1, 3, -1, -1, 3]));
    const dadosSim = pontosDoSimbolo(), bSim = buffer(dadosSim), nSim = dadosSim.length / 7;
    // Linhas do número espaçadas com a distância, para os pontos ficarem redondos e regulares na tela.
    const malhaNum = largo => {
      const v = [], Z0 = 2.5, Z1 = 5;
      for (let z = Z0; z < Z1; z *= 1 + largo / COLUNAS) for (let i = 0; i < COLUNAS; i++) {
        const x = (i + .5) / COLUNAS; v.push(x - .5, z, x, (z - Z0) / (Z1 - Z0));
      }
      return new Float32Array(v);
    };
    const bChao = gl.createBuffer(), bNum = gl.createBuffer();
    let largo = 2.6, nNum = 0, nChao = 0, w = 0, h = 0, dpr = 1, horiz = 0, selo = [0, 0, 1, 1];

    function tamanho() {
      dpr = Math.min(devicePixelRatio || 1, NITIDEZ[nivel]);
      cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr);
      gl.viewport(0, 0, cv.width, cv.height);
    }
    function mede() {
      w = innerWidth; h = innerHeight;
      tamanho();
      horiz = 1 - 2 * (parseFloat(getComputedStyle(ab).getPropertyValue('--horizonte')) || .62);
      const r = marca.getBoundingClientRect();
      selo = [r.left, r.top, r.width, r.height];
      // Só os pontos que a câmera enxerga, com folga para a subida da saída.
      const asp = w / h, v = [];
      for (let j = -40; j * PASSO < FUNDO; j++) {
        const z = j * PASSO, longe = z > 9, pulo = longe ? 2 : 1;
        const meia = Math.max(Math.abs(z) * asp / FOCO + .8, asp * 4.6 / FOCO);
        const m = Math.ceil(meia / PASSO / pulo);
        for (let i = -m; i <= m; i++) v.push(i * pulo * PASSO, j, longe ? 1.35 : 1);
      }
      largo = Math.min(2.6, asp * 2.75);
      const vn = malhaNum(largo); nNum = vn.length / 4;
      gl.bindBuffer(gl.ARRAY_BUFFER, bNum); gl.bufferData(gl.ARRAY_BUFFER, vn, gl.STATIC_DRAW);
      nChao = v.length / 3;
      gl.bindBuffer(gl.ARRAY_BUFFER, bChao);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(v), gl.STATIC_DRAW);
    }

    // Sinais: correm para o horizonte pelas colunas ou de lado pelas linhas, sempre em cima da malha.
    const sinais = Array.from({ length: N_SINAIS }, () => ({ vida: 0, vel: 0, u: [0, 0, 0, 1] }));
    const naMalha = (v) => Math.round(v / PASSO) * PASSO;
    function novoSinal(s, anda) {
      const lado = Math.random() < .4, sent = Math.random() < .5 ? -1 : 1;
      s.vel = lado ? 3 + Math.random() * 3 : 5 + Math.random() * 5;
      s.vida = lado ? 1.6 : 2;
      s.u = lado
        ? [naMalha(anda + 2.2 + Math.random() * 6), -sent * (1 + Math.random() * 5), .8 + Math.random() * 1.2, sent * 2]
        : [naMalha((Math.random() - .5) * 11), anda + (sent > 0 ? 1.2 : 14), 1 + Math.random() * 2, sent];
    }

    const rato = { x: 0, vx: 0 };
    const mexe = (e) => { rato.x = (e.clientX / w - .5) * 2; };
    addEventListener('pointermove', mexe, { passive: true });
    addEventListener('resize', mede, { passive: true });
    mede();

    const uSin = new Float32Array(N_SINAIS * 4);
    // Governador: mede blocos de 10 quadros. Abaixo de 45 por segundo, baixa a nitidez; se nem no último degrau
    // der, encurta a abertura em vez de arrastar.
    let soma = 0, n = -4;
    function governa(ms) {
      if (ms > 250 || estado.saida >= 0) return;
      if (++n <= 0) return;
      soma += ms;
      if (n < 10) return;
      const media = soma / n; soma = 0; n = 0;
      if (media < 22) return;
      if (nivel < NITIDEZ.length - 1) { nivel += media > 40 && nivel < NITIDEZ.length - 2 ? 2 : 1; tamanho(); n = -3; }
      else if (media > 50) min = Math.min(min, 900);
    }

    let nasceu = 0, raf = 0, ult = 0, tempo = 0, anda = 0, vel = 1.1;
    const programas = [ceu, chao, numero, simbolo];
    function quadro(agora) {
      raf = requestAnimationFrame(quadro);
      if (!nasceu) {
        // Perguntar o resultado antes da hora trava a página: com a extensão dá para saber se já acabou.
        if (paralelo && !programas.every((x) => gl.getProgramParameter(x.p, paralelo.COMPLETION_STATUS_KHR))) return;
        if (!programas.every(lugares)) { cancelAnimationFrame(raf); falhou(); return; }
        nasceu = ult = agora; pronta();
      }
      if (toque && agora - ult < 12) return; // tela de 90 ou 120 Hz: 60 quadros bastam
      if (agora > ult) governa(agora - ult);
      const dt = trava((agora - ult) / 1000, 0, .05); ult = agora; tempo += dt;
      const s = estado.saida < 0 ? 0 : suave(trava((agora - estado.saida) / 1050, 0, 1));
      const on = estado.onda < 0 ? -1 : Math.max(0, agora - estado.onda) / 1000;
      const flash = on < 0 ? 0 : Math.min(on / .08, 1) * Math.exp(-Math.max(0, on - .08) * 3.4);
      // Quanto mais perto de abrir, mais rápido se voa sobre o terreno.
      vel += (.9 + estado.p * 1.5 + (estado.saida < 0 ? 0 : 2.5) - vel) * Math.min(1, dt * 4);
      anda += vel * dt;
      rato.vx += (rato.x - rato.vx) * Math.min(1, dt * 3);
      sinais.forEach((x, i) => {
        x.vida -= dt;
        if (x.vida <= 0) { novoSinal(x, anda); if (tempo < .5) x.vida *= Math.random(); }
        x.u[1] += x.vel * dt * Math.sign(x.u[3]);
        uSin.set(x.u, i * 4);
      });

      // Mesma conta da onda de abertura do field.js (centro em 46% da altura).
      const cy = h * .46, longe = Math.hypot(w / 2, Math.max(cy, h - cy));
      const ta = estado.abre < 0 ? -1 : Math.max(0, agora - estado.abre) / 1000;
      const vals = {
        uCentro: [w / 2, h - cy],
        uRaio: ta < 0 ? -1 : Math.min(ta / 1.9, 1.2) * longe * 1.08 + ta * 260,
        uSome: suave(trava((agora - nasceu) / 600, 0, 1)) * (ta < 0 ? 1 : 1 - suave(trava((ta - .35) / .75, 0, 1))),
        uTela: [w, h], uDpr: dpr, uP: estado.p, uFlash: flash, uTempo: tempo, uSaida: s, uAnda: anda,
        uAltura: 1 + s * 3.2, uGiro: s * Math.PI / 2, uHoriz: horiz * (1 - s) + s * .08, uAspecto: w / h,
        uCamX: rato.vx * .22 * (1 - s), uOnda: on < 0 ? -1 : on * 17,
        uNumero: suave(trava(tempo / .5, 0, 1)) * (1 - trava(s * 5, 0, 1)),
        uLargo: largo, uSelo: selo, uPonto: selo[2] / 54 * 1.22, uSolido: on < 0 ? 0 : trava(on / .22, 0, 1),
      };

      gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
      // O brilho e a linha do céu sobem junto com o horizonte quando a câmera gira.
      usa(ceu, { ...vals, uHoriz: horiz + Math.min(6, FOCO * Math.tan(Math.min(s, .95) * Math.PI / 2)) }); liga(ceu.a.a, bQuad, 2, 0, 0); gl.drawArrays(gl.TRIANGLES, 0, 3);
      escreve(String(Math.round(estado.p * 100)));
      usa(chao, vals); gl.uniform4fv(chao.u.uSinais, uSin); liga(chao.a.a, bChao, 3, 0, 0);
      gl.drawArrays(gl.POINTS, 0, nChao);
      if (vals.uNumero > 0) { usa(numero, vals); liga(numero.a.a, bNum, 4, 0, 0); gl.drawArrays(gl.POINTS, 0, nNum); }
      if (vals.uSolido < 1) {
        usa(simbolo, vals); liga(simbolo.a.a, bSim, 4, 28, 0); liga(simbolo.a.o, bSim, 3, 28, 16);
        gl.drawArrays(gl.POINTS, 0, nSim);
        gl.disableVertexAttribArray(simbolo.a.a); gl.disableVertexAttribArray(simbolo.a.o);
      }
    }
    raf = requestAnimationFrame(quadro);

    // O símbolo oficial amostrado numa grade de 54 x 54: verde no selo, vazio no I e no C, branco no filete do I.
    function pontosDoSimbolo() {
      const N = 54, CANTO = 23.125, v = [];
      const c = document.createElement('canvas').getContext('2d');
      const [escuro, branco] = Array.from(marca.querySelectorAll('path')).map((p) => new Path2D(p.getAttribute('d')));
      for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
        const u = (i + .5) / N, t = (j + .5) / N, x = 10 + u * 108, y = 10 + t * 108;
        const qx = Math.max(Math.abs(x - 64) - (54 - CANTO), 0), qy = Math.max(Math.abs(y - 64) - (54 - CANTO), 0);
        if (Math.hypot(qx, qy) > CANTO) continue;
        const b = c.isPointInPath(branco, x, y);
        if (!b && c.isPointInPath(escuro, x, y)) continue;
        v.push(u, 1 - t, Math.random(), b ? 1 : 0, (Math.random() + Math.random() - 1) * 5.5, 2.6 + Math.random() * 8, Math.random() * 6.283);
      }
      return new Float32Array(v);
    }

    function buffer(dados) {
      const b = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, dados, gl.STATIC_DRAW);
      return b;
    }
    function programa(vs, fs) {
      const p = gl.createProgram();
      const partes = [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]].map(([tipo, src]) => {
        const x = gl.createShader(tipo);
        gl.shaderSource(x, 'precision highp float;' + src); gl.compileShader(x); gl.attachShader(p, x);
        return x;
      });
      gl.linkProgram(p);
      return { p, partes, u: {}, a: {} };
    }
    // Depois de compilado: confere e guarda o lugar de cada variável.
    function lugares(r) {
      const p = r.p;
      if (!gl.getProgramParameter(p, gl.LINK_STATUS)) {
        console.warn('abertura:', gl.getProgramInfoLog(p), ...r.partes.map((x) => gl.getShaderInfoLog(x)));
        return false;
      }
      for (let i = 0; i < gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i++) {
        const nome = gl.getActiveUniform(p, i).name.replace('[0]', ''); r.u[nome] = gl.getUniformLocation(p, nome);
      }
      for (let i = 0; i < gl.getProgramParameter(p, gl.ACTIVE_ATTRIBUTES); i++) {
        const nome = gl.getActiveAttrib(p, i).name; r.a[nome] = gl.getAttribLocation(p, nome);
      }
      return true;
    }
    function usa(prog, vals) {
      gl.useProgram(prog.p);
      for (const n in prog.u) {
        const v = vals[n];
        if (v === undefined) continue;
        if (typeof v === 'number') gl.uniform1f(prog.u[n], v);
        else gl['uniform' + v.length + 'fv'](prog.u[n], v);
      }
    }
    function liga(lugar, b, tam, pulo, ini) {
      gl.bindBuffer(gl.ARRAY_BUFFER, b);
      gl.enableVertexAttribArray(lugar);
      gl.vertexAttribPointer(lugar, tam, gl.FLOAT, false, pulo, ini);
    }

    return {
      desmonta() {
        cancelAnimationFrame(raf);
        removeEventListener('pointermove', mexe); removeEventListener('resize', mede);
        const x = gl.getExtension('WEBGL_lose_context'); if (x) x.loseContext();
      },
    };
  }
})();
