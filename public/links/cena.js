// Cópia de curso-sites-com-ia/docs/provas/p/cena.js (a abertura do umprompt.com.br). Única diferença: aqui o cérebro já nasce crescido, porque a foto dele está na tela desde o primeiro quadro.
// A cena da hero: um teclado apagado, o Enter aceso, e dele cresce um cérebro de metal líquido. O reflexo escorre sem parar; de tempos em tempos a tecla se aperta e a luz sobe.
// WebGL puro, um triângulo só. Texturas: 0 teclado, 1 árvore, 2 mapa (caminho da luz desde a raiz), 3 relevo (vermelho e verde = para onde a superfície aponta), 4 contorno (distância até a borda, cinza médio = a borda: nítido em qualquer tamanho, como um vetor), 5 fios (vermelho = o fio de luz, verde = a vez de cada um, azul = o halo).
window.cena = (tela, { fundo, arvore, mapa, relevo, contorno, fios, tecla, lugar, calmo = false }) => {
  // As cores da luz (Igor, 30/12/2026: "tem que ser cores que combinam"). O verde da casa é o dono e nasce na tecla; petróleo e água são vizinhos dele e só dão sombra e profundidade;
  // a cor oposta é pouca e mora só na ponta dos fios: um marfim dourado, parente do marfim do título. Nada de azul-royal, rosa ou roxo: não existem em outro lugar da página.
  const PETROLEO = [.03, .46, .60], AGUA = [.06, .80, .60], OURO = [1., .74, .40]
  const g = tela.getContext('webgl', { alpha: false, antialias: false, depth: false, powerPreference: 'high-performance' }); if (!g) return null
  const FS = `#ifdef GL_OES_standard_derivatives
  #extension GL_OES_standard_derivatives : enable
  #endif
  precision highp float;
  uniform vec2 R, M, MP; uniform float T, S, N, P, K, ML; uniform vec3 L, X, Y, Z; uniform vec4 B, C;   // X: a segunda cor. Y: a passagem dela para o verde. Z: a cor oposta, só na ponta dos fios. O verde é a luz da tecla (vem de baixo); X é a luz do alto
  uniform sampler2D A0, A1, A2, A3, A4, A5;
  const vec2 CP = vec2(.497, .375);                                                         // o meio da copa dentro da foto da árvore
  const float METAL = .9, FOTO = 1.25;                                                         // quanto vem do reflexo vivo e quanto vem da foto
  float h(float n){ return fract(sin(n * 12.9898) * 43758.5453); }
  float dentro(vec2 q){ vec2 a = step(vec2(.004), q) * step(q, vec2(.996)); return a.x * a.y; }
  vec3 telhado(vec3 a, vec3 b){ return 1. - (1. - a) * (1. - min(b, 1.)); }
  // o estúdio que o metal reflete: quase todo preto, com faixas de luz que andam devagar. r é a direção do reflexo; de frente para nós só há escuro, a luz mora dos lados
  float borda(vec2 v){ return (texture2D(A4, v).r - .5) * .0625; }                            // distância até a borda, em fração da foto (positiva por dentro)
  // lê o relevo em curva (B-spline cúbica, 4 leituras): entre um ponto e outro a superfície dobra macia, sem degrau no reflexo
  vec2 lado(vec2 v){ vec2 q = v * 512. - .5, f = fract(q), i = q - f + .5, f2 = f * f, f3 = f2 * f;
    vec2 a = (1. - 3. * f + 3. * f2 - f3) / 6., b = (4. - 6. * f2 + 3. * f3) / 6., d = f3 / 6., c = 1. - a - b - d, s = a + b, z = c + d; vec2 o = (i - 1. + b / s) / 512., k = (i + 1. + d / z) / 512.;
    return ((texture2D(A3, o).rg * s.x + texture2D(A3, vec2(k.x, o.y)).rg * z.x) * s.y + (texture2D(A3, vec2(o.x, k.y)).rg * s.x + texture2D(A3, k).rg * z.x) * z.y - .5) * 2.; }
  float passo(float x){
  #ifdef GL_OES_standard_derivatives
    return fwidth(x);
  #else
    return .02;
  #endif
  }
  vec2 gira(float a){ return vec2(cos(a), sin(a)); }
  vec3 estudio(vec3 r, float t){
    float larga = dot(r.xy, gira(t + 1.9)), fina = dot(r.xy, gira(-t * .8 - .6)), verde = dot(r.xy, gira(t * .7 + 4.4)), azul = dot(r.xy, gira(t * .5 - .9));
    // nenhuma faixa fica mais fina que um pixel: onde a dobra é fechada ela alarga e enfraquece, em vez de virar pontilhado
    float gl = .085 + passo(larga) * .8, gf = .030 + passo(fina) * .8;
    vec3 c = vec3(.93, 1., .95) * exp(-pow((larga - .70) / gl, 2.)) * .085 / gl * .95;
    c += vec3(.80, 1., .87) * exp(-pow((fina - .50) / gf, 2.)) * .030 / gf * .60;
    c += vec3(.10, .82, .36) * smoothstep(.35, .98, verde) * .24;                       // verde da casa
    c += X * smoothstep(.30, .95, azul) * .20 + Y * smoothstep(.50, .98, -verde) * .10;    // a segunda cor andando pelo vidro, o furta-cor
    c += X * smoothstep(.30, .92, r.y) * .34;                                           // a luz do alto, vista por cima
    c += vec3(.18, 1., .42) * smoothstep(-.55, -.99, r.y) * .26;                        // a tecla acesa, vista por baixo
    return c + vec3(.004, .010, .007); }
  vec3 teclado(vec2 p){
    vec2 kc = vec2((C.x + C.z) * .5, (C.y + C.w) * .5), k = B.xy + kc * B.zw; p -= M * vec2(7., 3.);
    vec2 b = (p - B.xy) / B.zw; float cima = smoothstep(-.02, .05, b.y);
    vec2 d = abs(b - kc) - (C.zw - C.xy) * .5; float na = smoothstep(.012, -.012, max(d.x, d.y));     // 1 em cima da tecla acesa
    b.y -= na * K * .017; cima *= mix(1., smoothstep(0., min(.3, C.x * .9), b.x), clamp(B.x / R.x * 8., 0., 1.)) * mix(1., smoothstep(1., max(.8, 1. - (1. - C.z) * .9), b.x), clamp((R.x - B.x - B.z) / R.x * 8., 0., 1.)) * smoothstep(1., .88, b.y);  // a tecla afunda; em tela muito larga o teclado some no escuro
    vec3 c = texture2D(A0, clamp(b, .002, .998)).rgb; float l = max(c.r, max(c.g, c.b));
    float r = length((b - kc) * vec2(1., 1.9)), onda = exp(-pow((r - P * 1.05) / .085, 2.)) * step(0., P) * exp(-P * 1.1);
    vec2 m = p - MP; float luz = exp(-dot(m, m) / 34000.) * ML;
    c += vec3(.16, 0., .30) * max(c.g - max(c.r, c.b), 0.);                                       // o verde da foto é puro; aqui ele vira o mesmo verde do vidro, do título e do botão
    c *= .86 + na * (.12 + .05 * sin(T * 1.3) + .30 * K);
    c += l * (vec3(.32, 1., .5) * onda * 1.9 + vec3(.55, 1., .68) * luz * 2.1 * (1. - na * .8));
    c += vec3(.03, .22, .09) * exp(-r * r * 9.) * (K * .8 + .12) * smoothstep(.0, .3, b.y);
    return c * cima;
  }
  float h2(vec2 c){ return fract(sin(dot(c, vec2(127.1, 311.7))) * 43758.5453); }
  // poeira de luz: no máximo um ponto por casa, cada um piscando no seu tempo. raio em pixels
  float poeira(vec2 p, float casa, float chance, float raio){ vec2 q = p / casa, i = floor(q), f = fract(q) - .5; float s = h2(i); vec2 j = vec2(h2(i + 7.3), h2(i + 3.1)) - .5; float d = length(f - j * .7) * casa; return step(s, chance) * exp(-d * d / (raio * raio)) * (.35 + .65 * pow(.5 + .5 * sin(T * (.5 + s * 9.) + s * 90.), 2.)); }
  // o fundo: a luz do Enter se abre em véus de seda atrás de tudo, bem escuros, para o texto continuar limpo
  vec3 veus(vec2 p){
    vec2 u = (p - L.xy - vec2(.487, .80) * L.z) / max(R.x, R.y * .8); float d = length(u), a = atan(u.x, -u.y), t = T * .10;
    float dobra = a * 2.3 + .55 * sin(d * 5.2 - t * 1.7 + a) + .30 * sin(a * 5. + d * 8. + t * 1.3);
    float seda = pow(.5 + .5 * sin(dobra * 2.6 + t), 3.), fina = pow(.5 + .5 * sin(dobra * 7.4 - d * 3. - t * 1.9), 7.);
    float longe = smoothstep(.03, .30, d) * exp(-d * 1.15), ceu = smoothstep(.10, -.16, u.y + .05 * sin(u.x * 5. + t));
    float vira = smoothstep(.10, .62, d + .12 * sin(a * 3. - t)); vec3 c = mix(mix(vec3(.020, .165, .085), Y * .15, smoothstep(0., .5, vira)), X * .25, smoothstep(.35, 1., vira));
    c *= (.28 + .98 * seda + .46 * fina) * longe * (.22 + .78 * ceu);
    vec2 v = vec2(T * 2.2, -T * 3.4); float po = poeira(p + v, 74., .42, .95) + .6 * poeira(p * 1.0 + v * .5 + 31., 46., .30, .7);
    return (c + mix(vec3(.45, 1., .62), X + .25, vira) * po * .34 * (.35 + .65 * ceu)) * smoothstep(1., .86, p.y / R.y);
  }
  void main(){
    vec2 p = vec2(gl_FragCoord.x / S, R.y - gl_FragCoord.y / S);
    vec3 cor = telhado(teclado(p), veus(p) * smoothstep(0., .9, N));
    vec2 q = (p - L.xy) / L.z;
    // o mesmo ar para os dois: a luz da tecla sobe em névoa por trás do cérebro e recorta a silhueta
    vec2 ch = q - vec2(.487, .85); float sobe = max(-ch.y, 0.), fumo = .5 + .25 * sin(ch.x * 7. + T * .31 + sin(ch.y * 6. - T * .42) * 1.4) + .25 * sin(ch.x * 13. - T * .23 + ch.y * 9. + T * .5);
    float nevoa = exp(-pow(ch.x / (.34 + sobe * .22), 2.)) * exp(-sobe * 2.1) * smoothstep(.16, -.05, ch.y) * (.62 + .38 * fumo), acesa = 1. + .9 * K;
    cor += vec3(.030, .230, .095) * nevoa * acesa * smoothstep(.0, .9, N);
    vec2 ha = (q - CP - vec2(0., -.10)) / vec2(.62, .46); cor += X * .13 * exp(-dot(ha, ha) * 1.5) * (.8 + .2 * sin(T * .6)) * smoothstep(.2, 1.2, N);   // a luz do alto acende o ar atrás da copa
    // as raízes pesam na tecla: sombra de contato em volta delas e o tronco refletido na face lisa
    if (dentro(q) > .5) { float perto = smoothstep(.76, .84, q.y) * smoothstep(.1, .8, N), fora = max(-borda(q - vec2(0., .006)), 0.); cor *= 1. - .62 * perto * exp(-fora * 95.); }
    vec2 es = vec2(q.x, 1.744 - q.y); if (q.y > .872 && dentro(es) > .5) cor += texture2D(A1, es, 3.5).rgb * vec3(.5, 1., .65) * .5 * exp(-(q.y - .872) * 11.) * smoothstep(.1, .8, N);
    // a árvore balança de leve, vira para o mouse e cede quando a tecla afunda
    float alto = clamp((.86 - q.y) / .82, 0., 1.), solto = smoothstep(.86, .7, q.y);
    vec2 e = (q - CP) / vec2(.47, .35); float fundo = sqrt(max(0., 1. - dot(e, e)));
    vec2 v = vec2(.478, .86) + (q - vec2(.478, .86)) / mix(1., 1. + .012 * exp(-pow((P - .85) / .3, 2.)), solto);
    v.x += alto * alto * (.0055 * sin(T * .75) + .0025 * sin(T * 1.7 + v.y * 9.)) + M.x * .016 * fundo * solto; v.y += M.y * .009 * fundo * solto - K * .012;
    if (dentro(v) > .5) {
      vec3 a = texture2D(A1, v).rgb; float rota = texture2D(A2, v).r, fio = borda(v) * L.z, corpo = smoothstep(-.5, .5, fio);   // fio: distância até a borda em pixels
      float nasce = smoothstep(N + .02, N - .14, rota), ponta = exp(-pow((rota - N) / .06, 2.)) * step(N, 1.15);
      float onda = exp(-pow((rota - P) / .085, 2.)) + .3 * smoothstep(-.09, .05, P - rota) * exp(-max(P - rota, 0.) / .3); onda *= step(0., P);
      // para onde a superfície aponta, com uma ondulação lenta por cima: é ela que faz o metal parecer líquido
      vec2 n2 = lado(v); n2 += .035 * vec2(sin(v.y * 13. + T * .9 + n2.x * 2.), cos(v.x * 11. - T * .7 + n2.y * 2.)); n2 += onda * .12 * normalize(v - vec2(.478, .86) + .001); n2 += M * .06;
      n2 /= 1. + .3 * dot(n2, n2); vec3 n = normalize(vec3(n2, .92)), r = 2. * n.z * n - vec3(0., 0., 1.); r.y = -r.y;
      float quina = pow(1. - n.z, 2.), topo = smoothstep(.22, .92, alto), longe = smoothstep(.28, .85, rota); float fim = smoothstep(.62, .86, rota); vec3 fogo = mix(mix(vec3(.36, 1., .50), mix(Y, X, longe), longe), Z, fim);
      vec3 metal = estudio(r, T * .5);
      metal = telhado(metal * METAL, a * FOTO * (.85 + .15 * sin(T * .8 + v.x * 6.)) + mix(vec3(.08, .60, .32), X, topo) * quina * .20);
      // vidro líquido: perto da borda o fundo aparece dobrado, como numa lente, e um fio de luz corre o contorno, mais forte em dois lados opostos
      vec2 u = vec2(1.5 / 512., 0.), be = vec2(borda(v + u.xy) - borda(v - u.xy), borda(v + u.yx) - borda(v - u.yx)); be /= max(length(be), 1e-5);
      float larg = clamp(L.z * .022, 4., 12.), lente = smoothstep(larg, 0., fio), brilho = pow(abs(dot(be, gira(T * .5 + .9))), 3.);
      metal = telhado(metal * (1. - .35 * lente), teclado(p + be * lente * lente * larg * 3.) * lente * .8);
      metal = telhado(metal, vec3(.84, 1., .90) * exp(-pow((fio - 1.1) / .75, 2.)) * (.20 + .80 * brilho) + mix(vec3(.50, 1., .68), X * 1.15, topo) * exp(-fio / (larg * .45)) * (.05 + .22 * brilho + .22 * topo));
      // a luz da tecla entra pela raiz, enche o tronco e morre subindo; o que olha para baixo recebe o verde dela, e uma seiva de luz corre sem parar
      float baixo = max(n.y, 0.), seiva = pow(.5 + .5 * sin(rota * 34. - T * 2.1 + sin(v.x * 40.) * .6), 6.) * exp(-rota * 3.2);
      metal = telhado(metal, vec3(.06, .62, .26) * acesa * (exp(-alto * 7.5) * (.34 + .5 * a.g) + pow(baixo, 1.4) * exp(-alto * 2.3) * .62 + seiva * .30));
      // por dentro do vidro: fios de luz que sobem do Enter e se abrem em galhos, cada um na sua vez, e uma poeira fina de pontos. O vidro entorta os dois
      vec2 vf = v + n2 * .007 + vec2(.0022 * sin(T * .9 + v.y * 21.), 0.), fr = vec2(.0011, .0004); vec3 fi = texture2D(A5, vf).rgb; float pe = smoothstep(.855, .70, v.y);
      float corre = pow(.5 + .5 * sin(6.2832 * (rota * 1.25 - T * .17 + fi.g * 1.7)), 7.), vivo = (.24 + 1.45 * corre + .55 * fim + 2.2 * onda * (.30 + .70 * smoothstep(.10, .42, rota))) * pe;
      metal = telhado(metal, vec3(texture2D(A5, vf + fr).r * .52, fi.r, texture2D(A5, vf - fr).r * .86) * mix(vec3(1.), fogo + .30, longe) * vivo + fogo * .42 * fi.b * (.12 + .55 * corre + .50 * fim + .7 * onda) * pe);
      float pt = poeira(vf * L.z, max(L.z * .017, 5.), .55, .62) + poeira(vf * L.z + 17., max(L.z * .028, 7.), .35, .85);
      metal = telhado(metal, mix(mix(vec3(.60, 1., .74), X + .35, longe), Z + .15, fim) * pt * (.16 + .30 * smoothstep(.15, .6, length(n2)) + .9 * onda) * smoothstep(1., 5., fio));
      metal += (metal * 1.3 + .10 * smoothstep(.1, .7, length(r.xy)) + .015) * fogo * (onda * (.55 + .60 * smoothstep(.10, .42, rota)) + ponta * 1.6);
      cor = mix(cor, metal, corpo * nasce);
    }
    // um fio de névoa também passa pela frente do pé: é o que costura as duas fotos
    cor = telhado(cor, vec3(.045, .30, .125) * acesa * exp(-pow((ch.y + .015) / .075, 2.)) * exp(-pow(ch.x / .40, 2.)) * (.35 + .65 * fumo) * smoothstep(.1, .8, N));
    // sementes de luz que se soltam da copa
    float sm = 0.; for (int i = 0; i < 6; i++) { float n = float(i), t = T * .07 + h(n + 3.), kk = floor(t), f = fract(t), an = 3.1416 * (.08 + .84 * h(n * 7. + kk)); vec2 o = CP + vec2(cos(an) * .48 + sin(T * .5 + n * 2.) * .022, -sin(an) * .34 - f * .15) - q; sm += sin(3.1416 * f) * (.5 + .5 * h(n + 9.)) * (exp(-dot(o, o) * 90000.) + .14 * exp(-dot(o, o) * 7000.)); }
    cor += Z * 1.1 * sm * smoothstep(1., 1.5, N);
    cor += (h(dot(gl_FragCoord.xy, vec2(.13, .71)) + fract(T)) - .5) / 210.;
    gl_FragColor = vec4(cor, 1.);
  }`
  const faz = (tipo, src) => { const o = g.createShader(tipo); g.shaderSource(o, src); g.compileShader(o); if (!g.getShaderParameter(o, g.COMPILE_STATUS)) throw new Error(g.getShaderInfoLog(o)); return o }
  g.getExtension('OES_standard_derivatives')
  const pr = g.createProgram(); g.attachShader(pr, faz(g.VERTEX_SHADER, 'attribute vec2 a; void main(){ gl_Position = vec4(a, 0., 1.); }')); g.attachShader(pr, faz(g.FRAGMENT_SHADER, FS)); g.linkProgram(pr); g.useProgram(pr)
  g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer()); g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), g.STATIC_DRAW); const onde = g.getAttribLocation(pr, 'a'); g.enableVertexAttribArray(onde); g.vertexAttribPointer(onde, 2, g.FLOAT, false, 0, 0)
  const tex = [0, 1, 2, 3, 4, 5].map((i) => { const t = g.createTexture(); g.activeTexture(g.TEXTURE0 + i); g.bindTexture(g.TEXTURE_2D, t); for (const [k, v] of [[g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE], [g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE], [g.TEXTURE_MIN_FILTER, g.LINEAR], [g.TEXTURE_MAG_FILTER, g.LINEAR]]) g.texParameteri(g.TEXTURE_2D, k, v); g.texImage2D(g.TEXTURE_2D, 0, g.RGB, 1, 1, 0, g.RGB, g.UNSIGNED_BYTE, new Uint8Array([4, 8, 6])); g.uniform1i(g.getUniformLocation(pr, 'A' + i), i); return t })
  const sobe = (i, im) => { g.activeTexture(g.TEXTURE0 + i); g.texImage2D(g.TEXTURE_2D, 0, g.RGB, g.RGB, g.UNSIGNED_BYTE, im); if (i === 1) { g.generateMipmap(g.TEXTURE_2D); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MIN_FILTER, g.LINEAR_MIPMAP_LINEAR) } }  // com miniaturas, a linha fina não serrilha (por isso o lado é 512 ou 1024)
  sobe(0, fundo); sobe(1, arvore); sobe(2, mapa); sobe(3, relevo); sobe(4, contorno); sobe(5, fios)
  const U = Object.fromEntries(['R', 'M', 'MP', 'T', 'S', 'N', 'P', 'K', 'ML', 'L', 'X', 'Y', 'Z', 'B', 'C'].map((k) => [k, g.getUniformLocation(pr, k)]))
  // desenha no dobro da tela, para a borda sair lisa; se o aparelho não acompanhar, baixa sozinho
  let fino = 2, lentos = 0, contados = 0, ligada = false, m = [0, 0], alvo = null, mp = [-999, -999], mpa = [-999, -999], ml = 0, mla = 0, toque = -9, nasce = 9, antes = 0, tempo = 0, S = 1, L = { arvore: [0, 0, 1], fundo: [0, 0, 1, 1] }
  const pinta = () => { const d = tempo - toque, viva = d >= 0 && d < 3
    g.uniform2f(U.R, V[0] / S, V[1] / S); g.uniform1f(U.S, S); g.uniform2f(U.M, ...m); g.uniform2f(U.MP, ...mp); g.uniform1f(U.ML, ml); g.uniform1f(U.T, tempo + 20); g.uniform1f(U.N, nasce); g.uniform3f(U.L, ...L.arvore); g.uniform3f(U.X, ...PETROLEO); g.uniform3f(U.Y, ...AGUA); g.uniform3f(U.Z, ...OURO); g.uniform4f(U.B, ...L.fundo); g.uniform4f(U.C, ...tecla)
    g.uniform1f(U.P, viva ? d * .78 : -9); g.uniform1f(U.K, d < 0 ? 0 : d < .09 ? d / .09 : Math.max(0, 1 - (d - .09) / .5)); g.drawArrays(g.TRIANGLES, 0, 3) }
  const quadro = (t) => { if (!ligada) return; const real = (t - antes) / 1000 || 0, dt = Math.min(.05, real); antes = t; if (real < .5 && ++contados > 20) { lentos += real > .024 ? 1 : 0; if (contados === 80) { if (lentos > 30 && fino > 1) { fino = fino > 1.5 ? 1.5 : 1; medir() } contados = 20; lentos = 0 } } tempo += dt; if (nasce < 3) nasce += dt * .62
    const giro = alvo || [Math.sin(tempo * .5) * .55, Math.sin(tempo * .37) * .3], f = 1 - Math.pow(.06, dt * 2.2); m = m.map((v, i) => v + (giro[i] - v) * f); mp = mp.map((v, i) => v + (mpa[i] - v) * f * 2); ml += (mla - ml) * f
    pinta(); requestAnimationFrame(quadro) }
  // baixar a nitidez não muda o tamanho do canvas: no motor do iPhone, mudar com o desenho andando apaga a imagem sem dar erro (30/12/2026). Pinta num pedaço menor, e o CSS amplia
  let feito = '', V = [2, 2]; const CHEIO = 2; tela.style.transformOrigin = '0 100%'
  const medir = () => { S = fino; const w = tela.clientWidth, h = tela.clientHeight, eu = w + ',' + h; L = lugar(); if (eu !== feito) { feito = eu; tela.width = Math.max(2, w * CHEIO | 0); tela.height = Math.max(2, h * CHEIO | 0) }
    V = [Math.min(tela.width, Math.max(2, w * S | 0)), Math.min(tela.height, Math.max(2, h * S | 0))]; g.viewport(0, 0, ...V); tela.style.transform = S < CHEIO ? `scale(${tela.width / V[0]}, ${tela.height / V[1]})` : ''; pinta() }
  medir()
  return { fim: () => { ligada = false; g.getExtension('WEBGL_lose_context')?.loseContext() },
    olha: (x, y, px, py) => { if (x === undefined) { alvo = null; mla = 0; return } alvo = [x, y]; if (mla === 0) mp = [px, py]; mpa = [px, py]; mla = 1 },
    aperta: () => { toque = tempo },
    anda: (v) => { if (calmo) return; if (v && !ligada) { ligada = true; antes = performance.now(); requestAnimationFrame(quadro) } else if (!v) ligada = false } }
}
