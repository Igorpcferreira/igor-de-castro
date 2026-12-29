// Motor da abertura: WebGL2 puro, sem biblioteca. Desenha, de trás para a frente, os anéis de pontos, os rastros, as telas de trás, o Igor, o chão e as telas da frente.
// Unidade: 1 = altura da cena. Origem no centro, y para cima, z na direção de quem olha.
export const LONGE = 2.2; // distância da câmera

export interface Orbita3D {
  cx: number;
  cy: number;
  raio: number;
  /** Quanto a frente desce: a câmera olha um pouco de cima. */
  queda: number;
  /** Inclinação do plano da órbita, em radianos. */
  giro: number;
}
export interface Tela3D {
  x: number;
  y: number;
  z: number;
  largura: number;
  vira: number;
  tomba: number;
  curva: number;
  ang: number;
  brilho: number;
  alfa: number;
  aceso: number;
  video: number;
}
export interface Quadro {
  t: number;
  orbita: Orbita3D;
  giro: number;
  entra: number;
  b: number;
  cauda: number;
  telas: Tela3D[];
  igor: { x: number; y: number; l: number; a: number; luz: number };
}

export const lugar = (o: Orbita3D, a: number, f = 1): [number, number, number] => {
  const x = Math.sin(a) * o.raio * f;
  const z = Math.cos(a) * o.raio * f;
  const y = -z * o.queda;
  const c = Math.cos(o.giro), s = Math.sin(o.giro);
  return [o.cx + x * c - y * s, o.cy + x * s + y * c, z];
};

const COMUM = `#version 300 es
precision highp float;
uniform float uAsp;
const float D=${LONGE.toFixed(2)};
vec4 proj(vec3 p){float w=max((D-p.z)/D,.02);return vec4(p.x*2./uAsp,p.y*2.,0.,w);}
uniform vec4 uOrb; uniform float uRoll;
vec3 lugar(float a,float f){float x=sin(a)*uOrb.z*f,z=cos(a)*uOrb.z*f,y=-z*uOrb.w,c=cos(uRoll),s=sin(uRoll);return vec3(uOrb.x+x*c-y*s,uOrb.y+x*s+y*c,z);}
`;
const FRAG = `#version 300 es
precision highp float;
out vec4 cor;
`;
// Tela: painel de vidro curvo, com canto redondo, fio de luz na borda e um reflexo que corre quando ela vira.
const TELA_V = `${COMUM}
in vec2 aP; uniform vec3 uPos; uniform vec4 uForma; uniform float uTomba; out vec2 vUv; out float vZ;
void main(){
  float L=uForma.x,k=uForma.z+1e-4,th=(aP.x-.5)*k;
  vec3 p=vec3(sin(th)/k*L,(aP.y-.5)*uForma.y,(cos(th)-1.)/k*L);
  float c=cos(uForma.w),s=sin(uForma.w);p=vec3(p.x*c+p.z*s,p.y,-p.x*s+p.z*c);
  c=cos(uTomba);s=sin(uTomba);p=vec3(p.x*c-p.y*s,p.x*s+p.y*c,p.z);
  vUv=aP;p+=uPos;vZ=p.z;gl_Position=proj(p);
}`;
const TELA_F = `${FRAG}
in vec2 vUv; in float vZ; uniform sampler2D uImg,uVid; uniform float uMix,uAlfa,uBrilho,uAceso,uVira;
void main(){
  vec2 uv=vec2(vUv.x,1.-vUv.y);
  vec3 c=texture(uImg,uv,-.6).rgb;
  if(uMix>.001)c=mix(c,texture(uVid,uv).rgb,uMix);
  vec2 q=abs((vUv-.5)*vec2(1.6,1.))-vec2(.8,.5)+.062;
  float d=length(max(q,0.))+min(max(q.x,q.y),0.)-.062,px=fwidth(d);
  float dentro=1.-smoothstep(-px,0.,d);
  float fio=smoothstep(-px*2.6-.004,-px*.6,d);
  float r=vUv.x*.9+vUv.y*.35-.62-uVira*1.5;
  float reflexo=exp(-r*r*46.)*.16+exp(-(r-.13)*(r-.13)*420.)*.1;
  c=c*uBrilho+reflexo*(.35+uBrilho*.65);
  c=mix(c,mix(vec3(.95,.92,.86),vec3(.32,1.,.49),uAceso),fio*(.24+.5*uAceso)*(.35+uBrilho*.65));
  float a=dentro*uAlfa;cor=vec4(c*a,a);
}`;
// Igor: a foto entra inteira e sem distorção. Só a borda da silhueta recebe luz, na direção de cada tela que passa.
const IGOR_V = `${COMUM}
in vec2 aP; uniform vec4 uCaixa; out vec2 vUv,vP;
void main(){vUv=aP;vP=uCaixa.xy+(aP-.5)*uCaixa.zw;gl_Position=vec4(vP.x*2./uAsp,vP.y*2.,0.,1.);}`;
const igorF = (n: number) => `${FRAG}
in vec2 vUv,vP; uniform sampler2D uImg; uniform vec4 uCaixa; uniform vec4 uLuz[${n}]; uniform vec4 uSomb[${n}]; uniform float uForca,uAlfa,uT;
float A(vec2 u){return textureLod(uImg,u,4.6).a;}
void main(){
  vec2 uv=vec2(vUv.x,1.-vUv.y);vec4 f=texture(uImg,uv,-.5);
  vec2 e=vec2(.017*uCaixa.w/uCaixa.z,.017);float m=A(uv);
  vec2 g=vec2(A(uv-vec2(e.x,0.))-A(uv+vec2(e.x,0.)),A(uv+vec2(0.,e.y))-A(uv-vec2(0.,e.y)));
  float rim=clamp((1.-m)*1.9,0.,1.);rim*=rim*(3.-2.*rim);
  vec3 N=normalize(vec3(normalize(g+1e-5)*rim*1.7,1.05-rim));
  vec3 soma=vec3(0.);float sombra=1.;
  for(int i=0;i<${n};i++){
    vec3 l=uLuz[i].xyz-vec3(vP,0.);float d2=dot(l,l);
    vec3 tom=mix(vec3(.36,1.,.52),vec3(1.,.95,.86),smoothstep(-.1,.5,uLuz[i].z));
    soma+=tom*max(dot(N,l/sqrt(d2)),0.)*uLuz[i].w/(.1+d2);
    vec2 q=abs(vP-uSomb[i].xy)-uSomb[i].zw*.5;float dd=length(max(q,0.));
    sombra*=1.-.62*smoothstep(.11,0.,dd)*smoothstep(0.,.25,uLuz[i].z);
  }
  // Do queixo para cima a luz é marfim e fraca: o rosto e o cabelo ficam como na foto.
  float corpo=smoothstep(.2,.36,uv.y);soma=mix(vec3(1.,.95,.87)*dot(soma,vec3(.33))*.55,soma,corpo);
  vec3 base=f.rgb*sombra;
  vec3 c=base*(1.+soma*rim*.8*uForca)+soma*rim*.03*uForca*f.a;
  cor=vec4(c,f.a)*uAlfa;
}`;
const CHAO_F = `${FRAG}
in vec2 vUv; uniform vec2 uChao;
void main(){float y=1.-vUv.y,a=smoothstep(uChao.x,1.,y);a=mix(a*.9,smoothstep(uChao.x,uChao.x+.24,y)*.97,uChao.y);cor=vec4(vec3(.0275,.0353,.0314)*a,a);}`;
// Pontos: as muralhas do castro, com a onda que corre para fora.
const PONTO_V = `${COMUM}
in vec2 aP; uniform float uGiro,uT,uEsc,uLado,uForca; out float vA,vG;
void main(){
  int k=int(aP.x);float f=k==0?.64:k==1?1.:k==2?1.34:1.7;
  float a=aP.y+uGiro*(k%2==1?-.5:1.);vec3 p=lugar(a,f);p.y-=float(k)*.018;
  float perto=(cos(a)+1.)*.5,onda=max(0.,1.-abs(mod(uT*.45,3.)-f)*3.2);
  vA=clamp((mix(.08,.55,perto)*(k==1?1.:.5)+onda*.4)*uForca,0.,1.);vG=(k==1||onda>.45)?1.:0.;
  if(p.z*uLado<=0.||p.z>D-.5)vA=0.;
  gl_Position=proj(p);gl_PointSize=uEsc*mix(.0042,.0088,perto)*(k==1?1.15:.9)*(1.+onda*.5);
}`;
const PONTO_F = `${FRAG}
in float vA,vG;
void main(){float r=length(gl_PointCoord-.5)*2.,a=(smoothstep(.46,.28,r)*.9+smoothstep(1.,.3,r)*.14)*vA;cor=vec4(mix(vec3(.93,.9,.85),vec3(.32,1.,.49),vG)*a,a*.7);}`;
// Rastro: uma fita de luz presa na órbita, que afina até sumir atrás da tela.
const RASTRO_V = `${COMUM}
in vec2 aP; uniform float uAng,uCauda,uAlt; out vec2 vR; out float vZ;
void main(){float a=uAng-aP.x*uCauda;vec3 p=lugar(a,1.);vZ=p.z;p.y+=(aP.y-.5)*uAlt*(1.-aP.x*.55);vR=aP;gl_Position=proj(p);}`;
const RASTRO_F = `${FRAG}
in vec2 vR; in float vZ; uniform float uLado,uForca;
void main(){
  if(vZ*uLado<=0.)discard;float y=abs(vR.y-.5)*2.,c=pow(1.-vR.x,1.7);
  float a=(exp(-y*y*420.)*1.05+exp(-y*y*14.)*.3+exp(-pow(y-.66,2.)*1500.)*.4)*c*uForca*(vZ>0.?1.:.5);
  cor=vec4(mix(vec3(.32,1.,.49),vec3(.9,1.,.92),exp(-y*y*900.)*c)*a,a*.3);
}`;
export function monta(tela: HTMLCanvasElement, imagens: HTMLImageElement[], igor: HTMLImageElement) {
  const g = tela.getContext("webgl2", { alpha: true, antialias: true, premultipliedAlpha: true, powerPreference: "high-performance" });
  if (!g) return null;
  const n = imagens.length;
  const lixo: (() => void)[] = [];
  const programa = (v: string, f: string) => {
    const p = g.createProgram()!;
    for (const [tipo, fonte] of [[g.VERTEX_SHADER, v], [g.FRAGMENT_SHADER, f]] as const) {
      const s = g.createShader(tipo)!;
      g.shaderSource(s, fonte);
      g.compileShader(s);
      if (!g.getShaderParameter(s, g.COMPILE_STATUS)) throw new Error(`orbita: ${g.getShaderInfoLog(s)}`);
      g.attachShader(p, s);
      g.deleteShader(s);
    }
    g.linkProgram(p);
    if (!g.getProgramParameter(p, g.LINK_STATUS)) throw new Error(`orbita: ${g.getProgramInfoLog(p)}`);
    lixo.push(() => g.deleteProgram(p));
    const guarda: Record<string, WebGLUniformLocation | null> = {};
    return { p, u: (nome: string) => (guarda[nome] ??= g.getUniformLocation(p, nome)) };
  };
  const malha = (p: WebGLProgram, dados: number[]) => {
    const vao = g.createVertexArray()!, b = g.createBuffer()!;
    g.bindVertexArray(vao);
    g.bindBuffer(g.ARRAY_BUFFER, b);
    g.bufferData(g.ARRAY_BUFFER, new Float32Array(dados), g.STATIC_DRAW);
    const l = g.getAttribLocation(p, "aP");
    g.enableVertexAttribArray(l);
    g.vertexAttribPointer(l, 2, g.FLOAT, false, 0, 0);
    lixo.push(() => (g.deleteVertexArray(vao), g.deleteBuffer(b)));
    return { vao, n: dados.length / 2 };
  };
  const fita = (passos: number) => Array.from({ length: passos + 1 }, (_, i) => [i / passos, 0, i / passos, 1]).flat();

  const pTela = programa(TELA_V, TELA_F), pIgor = programa(IGOR_V, igorF(n)), pChao = programa(IGOR_V, CHAO_F);
  const pPonto = programa(PONTO_V, PONTO_F), pRastro = programa(RASTRO_V, RASTRO_F);
  const mTela = malha(pTela.p, fita(18)), mIgor = malha(pIgor.p, fita(1)), mChao = malha(pChao.p, fita(1)), mRastro = malha(pRastro.p, fita(56));
  const pontos = [0.64, 1, 1.34, 1.7].flatMap((f, k) => {
    const total = Math.round(92 * f);
    return Array.from({ length: total }, (_, i) => [k, (i / total) * Math.PI * 2]).flat();
  });
  const mPonto = malha(pPonto.p, pontos);

  const textura = (mip: boolean) => {
    const t = g.createTexture()!;
    g.bindTexture(g.TEXTURE_2D, t);
    g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, 1, 1, 0, g.RGBA, g.UNSIGNED_BYTE, new Uint8Array([19, 26, 21, mip ? 255 : 0]));
    g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE);
    g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE);
    g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MIN_FILTER, g.LINEAR);
    lixo.push(() => g.deleteTexture(t));
    return t;
  };
  let vivo = true;
  const carrega = async (t: WebGLTexture, img: HTMLImageElement) => {
    await img.decode().catch(() => {});
    if (!vivo || !img.naturalWidth) return false;
    g.bindTexture(g.TEXTURE_2D, t);
    g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
    g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, g.RGBA, g.UNSIGNED_BYTE, img);
    g.generateMipmap(g.TEXTURE_2D);
    g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MIN_FILTER, g.LINEAR_MIPMAP_LINEAR);
    return true;
  };
  const tImg = imagens.map(() => textura(true)), tVid = imagens.map(() => textura(true)), tIgor = textura(false);
  imagens.forEach((img, i) => void carrega(tImg[i], img));
  const pronto = carrega(tIgor, igor);

  let asp = 1;
  const usa = (x: ReturnType<typeof programa>, q: Quadro) => {
    g.useProgram(x.p);
    g.uniform1f(x.u("uAsp"), asp);
    g.uniform4f(x.u("uOrb"), q.orbita.cx, q.orbita.cy, q.orbita.raio, q.orbita.queda);
    g.uniform1f(x.u("uRoll"), q.orbita.giro);
  };
  const luz = new Float32Array(n * 4), somb = new Float32Array(n * 4);

  return {
    pronto,
    tamanho(w: number, h: number) {
      if (tela.width !== w || tela.height !== h) {
        tela.width = w;
        tela.height = h;
      }
      asp = w / h;
      g.viewport(0, 0, w, h);
    },
    video(i: number, v: HTMLVideoElement) {
      g.bindTexture(g.TEXTURE_2D, tVid[i]);
      g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, g.RGBA, g.UNSIGNED_BYTE, v);
    },
    desenha(q: Quadro, chao: [number, number]) {
      g.clearColor(0, 0, 0, 0);
      g.clear(g.COLOR_BUFFER_BIT);
      g.enable(g.BLEND);
      g.blendFunc(g.ONE, g.ONE_MINUS_SRC_ALPHA);

      const forca = q.entra * (1 - q.b * 0.55);
      const lado = (s: number) => {
        // Os anéis ficam um pouco abaixo das telas, como degraus.
        usa(pPonto, { ...q, orbita: { ...q.orbita, cy: q.orbita.cy - 0.105 } });
        g.uniform1f(pPonto.u("uGiro"), q.giro);
        g.uniform1f(pPonto.u("uT"), q.t);
        g.uniform1f(pPonto.u("uEsc"), tela.height);
        g.uniform1f(pPonto.u("uLado"), s);
        g.uniform1f(pPonto.u("uForca"), q.entra * (1 - q.b * 0.85));
        g.bindVertexArray(mPonto.vao);
        g.drawArrays(g.POINTS, 0, mPonto.n);
        usa(pRastro, q);
        g.uniform1f(pRastro.u("uLado"), s);
        g.uniform1f(pRastro.u("uCauda"), q.cauda);
        g.uniform1f(pRastro.u("uAlt"), 0.13);
        g.bindVertexArray(mRastro.vao);
        for (const c of q.telas) {
          g.uniform1f(pRastro.u("uAng"), c.ang);
          g.uniform1f(pRastro.u("uForca"), forca * c.alfa);
          g.drawArrays(g.TRIANGLE_STRIP, 0, mRastro.n);
        }
        usa(pTela, q);
        g.bindVertexArray(mTela.vao);
        g.uniform1i(pTela.u("uImg"), 0);
        g.uniform1i(pTela.u("uVid"), 1);
        q.telas
          .map((c, i) => ({ c, i }))
          .filter(({ c }) => c.z * s > 0 && c.alfa > 0.01)
          .sort((a, b) => a.c.z - b.c.z)
          .forEach(({ c, i }) => {
            g.activeTexture(g.TEXTURE1);
            g.bindTexture(g.TEXTURE_2D, tVid[i]);
            g.activeTexture(g.TEXTURE0);
            g.bindTexture(g.TEXTURE_2D, tImg[i]);
            g.uniform3f(pTela.u("uPos"), c.x, c.y, c.z);
            g.uniform4f(pTela.u("uForma"), c.largura, c.largura * 0.625, c.curva, c.vira);
            g.uniform1f(pTela.u("uTomba"), c.tomba);
            g.uniform1f(pTela.u("uVira"), c.vira);
            g.uniform1f(pTela.u("uMix"), c.video);
            g.uniform1f(pTela.u("uAlfa"), c.alfa);
            g.uniform1f(pTela.u("uBrilho"), c.brilho);
            g.uniform1f(pTela.u("uAceso"), c.aceso);
            g.drawArrays(g.TRIANGLE_STRIP, 0, mTela.n);
          });
      };
      lado(-1);

      q.telas.forEach((c, i) => {
        const p = LONGE / (LONGE - c.z);
        luz.set([c.x, c.y + 0.1, c.z, c.alfa * (c.z > 0 ? 0.16 : 0.3)], i * 4);
        somb.set([c.x * p, c.y * p, c.largura * p, c.largura * p * 0.625], i * 4);
      });
      usa(pIgor, q);
      g.bindTexture(g.TEXTURE_2D, tIgor);
      g.uniform1i(pIgor.u("uImg"), 0);
      g.uniform4f(pIgor.u("uCaixa"), q.igor.x, q.igor.y, q.igor.l, q.igor.a);
      g.uniform4fv(pIgor.u("uLuz"), luz);
      g.uniform4fv(pIgor.u("uSomb"), somb);
      g.uniform1f(pIgor.u("uForca"), q.igor.luz);
      g.uniform1f(pIgor.u("uAlfa"), 1);
      g.bindVertexArray(mIgor.vao);
      g.drawArrays(g.TRIANGLE_STRIP, 0, 4);

      usa(pChao, q);
      g.uniform4f(pChao.u("uCaixa"), 0, 0, asp, 1);
      g.uniform2f(pChao.u("uChao"), chao[0], chao[1]);
      g.bindVertexArray(mChao.vao);
      g.drawArrays(g.TRIANGLE_STRIP, 0, 4);
      lado(1);
    },
    fim() {
      vivo = false;
      lixo.forEach((f) => f());
    },
  };
}
