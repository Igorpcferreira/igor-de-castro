// Motor da pedra que falta (Viagem.tsx): WebGL2 puro, sem biblioteca. Desenha o rastro de luz e, por cima, a pedra em 3D.
// A pedra é um volume calculado ponto a ponto (SDF): um bloco com lascas, grão e veios acesos, que alisa quando encaixa.
const RASTRO_V = `#version 300 es
precision highp float;
precision highp sampler2D;
in vec2 aP;
uniform sampler2D uCaminho;
uniform vec2 uTela,uTrecho;
uniform float uTotal,uPasso,uTopo,uCorre,uCabeca,uOnda,uLonge;
out float vD,vA,vClaro,vNit;
float h(float n){return fract(sin(n*127.1+3.7)*43758.5453);}
vec4 le(float s){s=clamp(s,0.,uTotal-1.001);float i=floor(s);return mix(texelFetch(uCaminho,ivec2(int(i),0),0),texelFetch(uCaminho,ivec2(int(i)+1,0),0),s-i);}
void main(){
  float i=float(gl_InstanceID),k=mod(i,3.),r=h(i),r2=h(i+41.),r3=h(i+97.);
  float s=mix(uTrecho.x,uTrecho.y,aP.x),S=s*uPasso,atras=(uCabeca-s)*uPasso;
  vec4 c=le(s);
  vec2 T=normalize(le(s+4.).xy-le(s-4.).xy+vec2(0.,1e-4)),N=vec2(-T.y,T.x);
  // Trança de três cordões, que nasce fechada na pedra e abre para trás.
  float a=S/uOnda*6.2832+k*2.0944,lado=sin(a),fundo=sin(a*2.);
  float b=r*6.2832+S*(.0022+.0016*r2)+uCorre*.12;
  lado+=(.1+.34*r2)*cos(b);fundo+=.4*sin(b);
  lado+=(r3-.5)*.7*sin(S*.0017+r*9.+uCorre*.07);
  float abre=mix(.3,1.,smoothstep(0.,420.,atras));
  vec2 p=c.xy+N*lado*c.z*abre;
  float nit=c.w,frente=fundo*.5+.5;
  float meia=mix(24.+c.z*.3,3.4+3.2*frente,nit);
  vD=aP.y;
  float some=.3+.7*pow(.5+.5*sin(S*(.003+.004*r3)+r*40.),1.6);
  float pulso=pow(fract(r2-S/(900.+900.*r)+uCorre*(.1+.09*r3)),18.);
  // Só existe atrás da pedra, e vai apagando com a distância.
  float aceso=smoothstep(-2.,30.,atras)*mix(.22,1.,exp(-max(atras,0.)/uLonge))*mix(.5,1.,smoothstep(0.,300.,atras));
  float ponta=smoothstep(0.,26.,s);
  vA=mix(.045,.3+.5*frente,nit)*some*aceso*ponta*(1.+pulso*mix(.8,2.6,nit));
  vClaro=clamp(pulso*.9+step(.82,r3)*.55*nit+exp(-max(atras,0.)/90.)*.35*nit,0.,1.);vNit=nit;
  p+=N*aP.y*meia;p.y-=uTopo;
  gl_Position=vec4(p.x/uTela.x*2.-1.,1.-p.y/uTela.y*2.,0.,1.);
}`;
const RASTRO_F = `#version 300 es
precision highp float;
in float vD,vA,vClaro,vNit;
out vec4 cor;
void main(){
  float d=vD*vD,borda=1.-d;
  float nucleo=exp(-d*34.)+exp(-d*5.)*.2,nevoa=exp(-d*3.6);
  float f=mix(nevoa,nucleo,vNit)*borda*vA;
  vec3 tom=mix(mix(vec3(.1,.62,.3),vec3(.32,1.,.49),vNit),vec3(.93,1.,.9),vClaro*exp(-d*20.));
  float r=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)-.5;
  cor=vec4(max(tom*f+r/255.*step(.0005,f),0.),0.);
}`;
const PEDRA_V = `#version 300 es
precision highp float;
in vec2 aP; uniform vec2 uTela,uPos; uniform float uRaio; out vec2 vP;
void main(){vP=aP*uRaio;vec2 p=uPos+vec2(vP.x,-vP.y);gl_Position=vec4(p.x/uTela.x*2.-1.,1.-p.y/uTela.y*2.,0.,1.);}`;
const PEDRA_F = `#version 300 es
precision highp float;
in vec2 vP; out vec4 cor;
uniform vec3 uMeio; uniform mat3 uGira; uniform float uCanto,uLisa,uBrilho,uAlfa,uRaio,uT,uPx;
float h(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);
  return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fbm(vec3 p){return n3(p)*.55+n3(p*2.1+3.)*.28+n3(p*4.3+7.)*.17;}
float smax(float a,float b,float k){float q=max(k-abs(a-b),0.)/k;return max(a,b)+q*q*k*.25;}
const vec3 LASCA[8]=vec3[8](vec3(.72,.58,.38),vec3(-.63,.66,.41),vec3(.58,-.7,.42),vec3(-.7,-.52,.49),vec3(.66,.5,-.56),vec3(-.6,.62,-.5),vec3(.5,-.66,-.56),vec3(-.74,-.44,-.51));
// Tudo em "tamanhos de pedra": 1 = meia altura.
float forma(vec3 p){
  vec3 q=abs(p)-uMeio+uCanto;
  float d=length(max(q,0.))+min(max(q.x,max(q.y,q.z)),0.)-uCanto;
  float solta=uLisa*1.6;
  for(int i=0;i<8;i++){vec3 n=normalize(LASCA[i]);float o=dot(abs(n),uMeio)*(.76+.13*fract(float(i)*.618))+solta;d=smax(d,dot(p,n)-o,.05);}
  return d;
}
float mapa(vec3 p){return forma(p)+(fbm(p*2.3)-.5)*.13*(1.-uLisa);}
void main(){
  vec3 dir=uGira*vec3(0.,0.,-1.);
  float lim=length(uMeio)+.12;
  vec3 ro=uGira*vec3(vP/uPx,lim);
  float t=0.,d=1.,perto=1e3;
  for(int i=0;i<44;i++){d=mapa(ro+dir*t);perto=min(perto,d);if(d<.004||t>lim*2.)break;t+=d*.86;}
  float fora=length(vP)/uRaio;
  // Halo: a pedra ilumina o ar em volta.
  float halo=exp(-max(perto,0.)*3.4)*smoothstep(1.,.55,fora)*.34*(1.-uLisa)*uBrilho*uAlfa;
  float a=smoothstep(.03,.004,perto)*uAlfa;
  vec3 c=vec3(0.);
  if(a>0.){
    vec3 p=ro+dir*t;vec2 e=vec2(.012,0.);
    vec3 n=normalize(vec3(mapa(p+e.xyy)-mapa(p-e.xyy),mapa(p+e.yxy)-mapa(p-e.yxy),mapa(p+e.yyx)-mapa(p-e.yyx)));
    float grao=fbm(p*9.);
    vec3 g=vec3(n3(p*24.),n3(p*24.+9.),n3(p*24.+18.))-.5;
    n=normalize(n+g*.22*(1.-uLisa));
    vec3 v=n*uGira; // de volta para a tela: a luz fica parada e a pedra gira
    float chave=max(dot(v,normalize(vec3(-.5,.72,.52))),0.),baixo=max(dot(v,normalize(vec3(.62,-.5,.3))),0.);
    float brilho=pow(max(dot(v,normalize(vec3(-.32,.5,.95))),0.),26.);
    float beira=pow(1.-max(v.z,0.),2.2)*smoothstep(0.,.22,v.z);
    vec3 base=mix(vec3(.07,.44,.19),vec3(.2,.8,.37),smoothstep(.3,.75,grao));
    c=base*(.13+chave*1.3)+vec3(.03,.42,.17)*baixo+vec3(.85,1.,.86)*brilho*.3+vec3(.32,1.,.49)*beira*.34;
    // Veios: rachaduras por onde a luz de dentro escapa.
    float veio=abs(n3(p*.95+vec3(4.,1.,7.))-.5)+.045*n3(p*7.);
    float olha=smoothstep(.1,.45,v.z),luz=smoothstep(.05,.02,veio)*olha,bafo=smoothstep(.14,.02,veio);
    c+=vec3(.75,1.,.8)*luz*(1.05+.25*sin(uT*1.7))+vec3(.12,.7,.28)*bafo*.35;
    c*=uBrilho;
    c=mix(c,vec3(82.,255.,125.)/255.,smoothstep(.45,1.,uLisa));
  }
  cor=vec4(c*a+vec3(.16,.9,.38)*halo*(1.-a),a);
}`;
// Faíscas de quando a pedra bate na parede.
const FAISCA_V = `#version 300 es
precision highp float;
in vec2 aP; uniform vec2 uTela,uPos; uniform float uIdade,uEsc,uForca; out float vA;
void main(){float i=aP.x,a=aP.y*6.2832,v=40.+190.*fract(i*.754),t=uIdade;
  vec2 p=uPos+vec2(cos(a),sin(a)*.72)*v*uForca*(1.-exp(-t*3.2))+vec2(0.,150.*t*t);
  vA=max(0.,1.-t*(.9+fract(i*.31)));gl_Position=vec4(p.x/uTela.x*2.-1.,1.-p.y/uTela.y*2.,0.,1.);gl_PointSize=(2.+4.*fract(i*.47))*uEsc;}`;
const FAISCA_F = `#version 300 es
precision highp float;
in float vA; out vec4 cor;
void main(){float r=length(gl_PointCoord-.5)*2.,f=smoothstep(1.,.1,r)*vA;cor=vec4(vec3(.5,1.,.62)*f,0.);}`;

const MAX = 4096, FAISCAS = 46;

export interface Ponto {
  x: number;
  y: number;
  /** Meia largura do rastro ali. */
  l: number;
}
export type Caminho = ReturnType<typeof tracado>;
type Trio = [number, number, number];
export interface Pedra3D {
  x: number;
  y: number;
  /** Meia largura, meia altura e meia profundidade, em pixels. */
  meio: Trio;
  canto: number;
  gira: Trio;
  /** 0 = pedra bruta, 1 = encaixada na parede. */
  lisa: number;
  brilho: number;
  alfa: number;
  t: number;
}

/** Curva suave pelos pontos, em passos iguais. Cada amostra guarda x, y, largura e nitidez. */
export function tracado(pontos: Ponto[], nitidez: (y: number) => number) {
  // O lado (x) é função da altura (y): a pedra só desce, e a curva nunca faz gancho nem passa do ponto.
  const curva: Trio[] = [], n = pontos.length;
  const rampa = (i: number) => (pontos[i + 1].x - pontos[i].x) / (pontos[i + 1].y - pontos[i].y);
  const incl = pontos.map((_, i) => {
    if (!i || i === n - 1) return 0;
    const a = rampa(i - 1), b = rampa(i);
    return a * b <= 0 ? 0 : (2 * a * b) / (a + b);
  });
  for (let i = 0; i < n - 1; i++) {
    const p = pontos[i], q = pontos[i + 1], h = q.y - p.y;
    for (let j = 0; j < 60; j++) {
      const t = j / 60, u = 1 - t;
      const x = p.x * (1 + 2 * t) * u * u + incl[i] * h * t * u * u + q.x * t * t * (3 - 2 * t) - incl[i + 1] * h * t * t * u;
      curva.push([x, p.y + h * t, p.l + (q.l - p.l) * t]);
    }
  }
  curva.push([pontos[n - 1].x, pontos[n - 1].y, pontos[n - 1].l]);
  const soma = [0];
  for (let i = 1; i < curva.length; i++) soma.push(soma[i - 1] + Math.hypot(curva[i][0] - curva[i - 1][0], curva[i][1] - curva[i - 1][1]));
  const tudo = soma[soma.length - 1], passo = Math.max(8, tudo / (MAX - 1)), total = Math.floor(tudo / passo) + 1;
  const dados = new Float32Array(total * 4);
  for (let k = 0, i = 0; k < total; k++) {
    const s = k * passo;
    while (i < soma.length - 2 && soma[i + 1] < s) i++;
    const f = (s - soma[i]) / (soma[i + 1] - soma[i] || 1);
    for (let e = 0; e < 3; e++) dados[k * 4 + e] = curva[i][e] + (curva[i + 1][e] - curva[i][e]) * f;
    dados[k * 4 + 3] = nitidez(dados[k * 4 + 1]);
  }
  /** Posição (em amostras) do ponto do caminho que está na altura y. */
  const acha = (y: number) => {
    let a = 0, b = total - 1;
    while (b - a > 1) {
      const m = (a + b) >> 1;
      if (dados[m * 4 + 1] <= y) a = m;
      else b = m;
    }
    const y0 = dados[a * 4 + 1], y1 = dados[b * 4 + 1];
    return a + Math.min(1, Math.max(0, (y - y0) / (y1 - y0 || 1)));
  };
  const le = (s: number, e: number) => {
    const i = Math.min(total - 2, Math.floor(s));
    return dados[i * 4 + e] + (dados[i * 4 + 4 + e] - dados[i * 4 + e]) * (s - i);
  };
  return { dados, total, passo, acha, le };
}

/** `trechos`: em quantos pedaços cada fio é dobrado. */
export function monta(tela: HTMLCanvasElement, trechos: number) {
  const g = tela.getContext("webgl2", { alpha: true, antialias: false, premultipliedAlpha: true, depth: false });
  if (!g) return null;
  const programa = (v: string, f: string) => {
    const p = g.createProgram();
    for (const [tipo, fonte] of [[g.VERTEX_SHADER, v], [g.FRAGMENT_SHADER, f]] as const) {
      const s = g.createShader(tipo)!;
      g.shaderSource(s, fonte);
      g.compileShader(s);
      if (!g.getShaderParameter(s, g.COMPILE_STATUS)) throw new Error(`pedra: ${g.getShaderInfoLog(s)}`);
      g.attachShader(p, s);
    }
    g.linkProgram(p);
    if (!g.getProgramParameter(p, g.LINK_STATUS)) throw new Error(`pedra: ${g.getProgramInfoLog(p)}`);
    const guarda: Record<string, WebGLUniformLocation | null> = {};
    return { p, u: (nome: string) => (guarda[nome] ??= g.getUniformLocation(p, nome)) };
  };
  const malha = (p: WebGLProgram, dados: number[]) => {
    const vao = g.createVertexArray();
    g.bindVertexArray(vao);
    g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer());
    g.bufferData(g.ARRAY_BUFFER, new Float32Array(dados), g.STATIC_DRAW);
    const l = g.getAttribLocation(p, "aP");
    g.enableVertexAttribArray(l);
    g.vertexAttribPointer(l, 2, g.FLOAT, false, 0, 0);
    return vao;
  };
  const pR = programa(RASTRO_V, RASTRO_F), pP = programa(PEDRA_V, PEDRA_F), pF = programa(FAISCA_V, FAISCA_F);
  const mR = malha(pR.p, Array.from({ length: trechos + 1 }, (_, i) => [i / trechos, -1, i / trechos, 1]).flat());
  const mP = malha(pP.p, [-1, -1, 1, -1, -1, 1, 1, 1]);
  const mF = malha(pF.p, Array.from({ length: FAISCAS }, (_, i) => [i + 1, (i * 0.618) % 1]).flat());
  g.bindTexture(g.TEXTURE_2D, g.createTexture());
  g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MIN_FILTER, g.NEAREST);
  g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MAG_FILTER, g.NEAREST);
  g.enable(g.BLEND);
  let W = 1, H = 1, dpr = 1, c: Caminho;
  return {
    tamanho(w: number, h: number, d: number) {
      [W, H, dpr] = [w, h, d];
      tela.width = Math.round(w * d);
      tela.height = Math.round(h * d);
      g.viewport(0, 0, tela.width, tela.height);
    },
    caminho(novo: Caminho) {
      c = novo;
      g.texImage2D(g.TEXTURE_2D, 0, g.RGBA32F, c.total, 1, 0, g.RGBA, g.FLOAT, c.dados);
    },
    limpa() {
      g.clear(g.COLOR_BUFFER_BIT);
    },
    rastro({ topo, corre, cabeca, onda, filamentos }: { topo: number; corre: number; cabeca: number; onda: number; filamentos: number }) {
      const de = Math.floor(c.acha(topo - 160)), ate = Math.min(Math.ceil(c.acha(topo + H + 160)), Math.ceil(cabeca) + 1);
      if (ate - de < 2) return;
      g.useProgram(pR.p);
      g.blendFunc(g.ONE, g.ONE);
      g.uniform2f(pR.u("uTela"), W, H);
      g.uniform2f(pR.u("uTrecho"), de, ate);
      g.uniform1f(pR.u("uTotal"), c.total);
      g.uniform1f(pR.u("uPasso"), c.passo);
      g.uniform1f(pR.u("uTopo"), topo);
      g.uniform1f(pR.u("uCorre"), corre);
      g.uniform1f(pR.u("uCabeca"), cabeca);
      g.uniform1f(pR.u("uOnda"), onda);
      g.uniform1f(pR.u("uLonge"), H * 0.8);
      g.bindVertexArray(mR);
      g.drawArraysInstanced(g.TRIANGLE_STRIP, 0, (trechos + 1) * 2, filamentos);
    },
    pedra({ x, y, meio, canto, gira, lisa, brilho, alfa, t }: Pedra3D) {
      const px = meio[1], m = meio.map((v) => v / px) as Trio;
      const raio = (Math.hypot(...m) + 0.12) * px * (1.75 - 0.6 * lisa);
      g.useProgram(pP.p);
      g.blendFunc(g.ONE, g.ONE_MINUS_SRC_ALPHA);
      g.uniform2f(pP.u("uTela"), W, H);
      g.uniform2f(pP.u("uPos"), x, y);
      g.uniform1f(pP.u("uRaio"), raio);
      g.uniform1f(pP.u("uPx"), px);
      g.uniform3f(pP.u("uMeio"), ...m);
      g.uniform1f(pP.u("uCanto"), Math.min(canto / px, 0.95));
      const [cx, sx, cy, sy, cz, sz] = gira.flatMap((a) => [Math.cos(a), Math.sin(a)]);
      // Rz * Ry * Rx, transposta: leva o raio da tela para dentro da pedra.
      g.uniformMatrix3fv(pP.u("uGira"), false, [cz * cy, cz * sy * sx - sz * cx, cz * sy * cx + sz * sx, sz * cy, sz * sy * sx + cz * cx, sz * sy * cx - cz * sx, -sy, cy * sx, cy * cx]);
      g.uniform1f(pP.u("uLisa"), lisa);
      g.uniform1f(pP.u("uBrilho"), brilho);
      g.uniform1f(pP.u("uAlfa"), alfa);
      g.uniform1f(pP.u("uT"), t);
      g.bindVertexArray(mP);
      g.drawArrays(g.TRIANGLE_STRIP, 0, 4);
    },
    faiscas(x: number, y: number, idade: number, forca: number) {
      g.useProgram(pF.p);
      g.blendFunc(g.ONE, g.ONE);
      g.uniform2f(pF.u("uTela"), W, H);
      g.uniform2f(pF.u("uPos"), x, y);
      g.uniform1f(pF.u("uIdade"), idade);
      g.uniform1f(pF.u("uForca"), forca);
      g.uniform1f(pF.u("uEsc"), dpr);
      g.bindVertexArray(mF);
      g.drawArrays(g.POINTS, 0, FAISCAS);
    },
  };
}
