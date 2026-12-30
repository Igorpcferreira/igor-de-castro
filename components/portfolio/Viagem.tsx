"use client";

import { useEffect, useRef } from "react";
import type { Caminho, Pedra3D, Ponto } from "@/components/portfolio/viagem-motor";

// A pedra que falta: nasce no fim da abertura, desce com a rolagem deixando um rastro de luz e completa três paredes: o
// muro dos números, a muralha de mármore e a do contato. O HTML já traz as paredes inteiras; o buraco só existe quando
// há WebGL2 para trazer a pedra. Com movimento reduzido ela fica parada no caminho, sem rastro correndo nem queda.
// Um canvas só, do tamanho da tela, atrás do conteúdo. O desenho dorme quando não há nada para mostrar.
const suave = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const sorte = (n: number) => {
  const v = Math.sin(n * 91.7 + 13.1) * 43758.5453;
  return v - Math.floor(v);
};

interface Caixa {
  x: number;
  y: number;
  l: number;
  a: number;
  topo: number;
  base: number;
}
// A posição de repouso na página (offset, e não rect): as animações de rolagem não entram na conta.
const caixa = (el: HTMLElement): Caixa => {
  let x = 0, y = 0;
  for (let e: HTMLElement | null = el; e; e = e.offsetParent as HTMLElement | null) {
    x += e.offsetLeft;
    y += e.offsetTop;
  }
  return { x: x + el.offsetWidth / 2, y: y + el.offsetHeight / 2, l: el.offsetWidth, a: el.offsetHeight, topo: y, base: y + el.offsetHeight };
};

interface Bloco {
  el: HTMLElement;
  atraso: number;
  x: number;
  y: number;
  r: number;
}
interface Doca extends Caixa {
  el: HTMLElement;
  vizinhas: HTMLElement[];
  /** Quanto a pedra espera encaixada antes de seguir, em telas. */
  fica: number;
  canto: number;
  volta: number;
  cheia?: boolean;
  blocos: Bloco[];
  p: number;
}

function comeca(tela: HTMLCanvasElement, { monta, tracado }: typeof import("@/components/portfolio/viagem-motor")) {
  const html = document.documentElement;
  const q = (s: string) => document.querySelector<HTMLElement>(s)!;
  const parado = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const toque = matchMedia("(hover: none)");
  const motor = monta(tela, innerWidth < 900 ? 110 : 170);
  if (!motor) return () => {};
  html.classList.add("com-viagem");

  let W = 0, H = 0, cel = false, dpr = 1, medida = "", quadro = 0, vivo = true;
  let docas: Doca[] = [], caminho: Caminho, vaos: number[][] = [], nasce = 0, fim = 0, marmore = [0, 0], largo = 0;
  let linha: number | null = null, corre = 40, antes = 0, pressa = 0, lentos = 0, sujo = true;
  let batida: { x: number; y: number; quando: number; forca: number } | null = null;

  const doca = (el: HTMLElement, vizinhas: HTMLElement[], fica: number, muralha = false): Doca => {
    const c = caixa(el);
    const blocos = !muralha
      ? []
      : vizinhas.map((v, k) => ({
          el: v,
          atraso: 0.45 * Math.abs((v.offsetLeft + v.offsetWidth / 2 - c.x) / W) + (v.parentElement === el.parentElement ? 0 : 0.22) + 0.14 * sorte(k * 7),
          x: (sorte(k * 5) - 0.5) * 90,
          y: -90 - 170 * sorte(k * 2 + 4),
          r: (sorte(k * 11) - 0.5) * 34,
        }));
    return { ...c, el, vizinhas, fica, blocos, canto: parseFloat(getComputedStyle(el).borderTopRightRadius) || 8, volta: 0, p: NaN };
  };
  const nitido = (y: number) => Math.min(1, Math.max(...vaos.map(([v, r]) => Math.exp(-(((y - v) / r) ** 2)))));

  const mede = () => {
    const [num, ser, pro, mar, cod, com, con] = ["#numeros", "#servicos", "#projetos", "#experiencia", "#codigo", "#como-funciona", "#contato"].map((s) => caixa(q(s)));
    // No celular, a barra do navegador some e volta com a rolagem e muda a altura da janela. A medida da tela só muda com a
    // largura (aparelho girado): refazer o canvas a cada barra faria a pedra pular e, no iPhone, piscar.
    const largura = html.clientWidth, alto = toque.matches && largura === W ? H : tela.clientHeight;
    const outraTela = largura !== W || alto !== H;
    const nova = [largura, alto, ...[num, ser, pro, mar, cod, com, con].map((c) => c.base)].join();
    if (nova === medida) return;
    medida = nova;
    W = largura;
    H = alto;
    cel = W < 900;
    if (outraTela) {
      dpr = Math.min(devicePixelRatio || 1, cel ? 1.25 : 1.5);
      motor.tamanho(tela.clientWidth, H, dpr);
    }

    const falta = cel ? ".falta-cel" : ".falta-pc";
    const cheias = docas.map((d) => d.cheia);
    document.querySelectorAll(".is-falta").forEach((e) => e.classList.remove("is-falta", "is-cheia"));
    docas = ["#numeros .conta-grande", "#experiencia .muralha-topo-secao", "#contato .muralha-topo-secao"].map((s, k) => {
      const el = q(`${s} ${falta}`);
      el.classList.add("is-falta");
      el.classList.toggle("is-cheia", !!cheias[k]);
      const vizinhas = Array.from(document.querySelectorAll<HTMLElement>(k ? `${s} i:not(.vazio)` : `${s} li`)).filter((e) => e !== el && e.offsetWidth);
      return { ...doca(el, vizinhas, k < 2 ? 0.3 : 1e6, k > 0), cheia: cheias[k] };
    });

    marmore = [mar.topo, mar.base];
    const titulo = caixa(q("#t-numeros"));
    const margem = Math.max(20, (W - 1360) / 2 + Math.min(80, Math.max(20, W * 0.05)));
    largo = cel ? 58 : Math.min(118, W * 0.082);
    const fora = cel ? 4 : margem / 2; // centro da margem; no celular a pedra passa meio para fora da tela
    const fino = cel ? 26 : 50, aberto = cel ? 44 : 84;
    const pts: Ponto[] = [];
    const poe = (x: number, y: number, l = fino) => pts.push({ x, y: Math.max(y, (pts[pts.length - 1]?.y ?? -1) + 4), l });
    const desce = (de: number, ate: number, x: number) => {
      const n = Math.max(1, Math.round((ate - de) / (H * 0.8)));
      for (let j = 0; j < n; j++) poe(x + (j % 2 ? -1 : 1) * (cel ? 3 : 8), de + ((ate - de) * (j + 0.5)) / n, aberto);
    };
    // Cruza a tela no vão entre as seções e já encosta na margem, para não passar por trás do título.
    const cruza = (y: number, x: number) => {
      poe(W * 0.5, y);
      poe(x, y + H * (cel ? 0.17 : 0.28), aberto);
    };
    const chega = (d: Doca) => {
      desce(pts[pts.length - 1].y + H * 0.1, d.y - H * 0.62, fora);
      poe(mix(fora, d.x, 0.5), d.y - H * 0.3);
      poe(d.x, d.y - 96);
      poe(d.x, d.y, fino * 0.6);
    };
    const [d1, d2, d3] = docas;
    nasce = num.topo + (cel ? 18 : 26);
    poe(W * 0.5, nasce, fino * 0.5);
    if (cel) poe(W * 0.86, titulo.y - 6);
    else {
      poe(W * 0.76, titulo.y);
      poe(d1.x + d1.l * 1.5, d1.y - H * 0.2);
    }
    poe(d1.x, d1.y, fino * 0.6);
    poe(cel ? W - fora : W * 0.56, (d1.y + num.base) / 2, aberto);
    cruza(num.base, W - fora);
    desce(num.base + H * 0.4, ser.base - H * 0.2, W - fora);
    cruza(ser.base, fora);
    chega(d2);
    // Por baixo do mármore, onde ninguém vê, e de volta à luz do outro lado.
    poe(W * 0.6, mar.base - 260, fino * 0.6);
    poe(W * 0.6, mar.base + (cel ? 50 : 74));
    desce(cod.topo + H * 0.3, cod.base - H * 0.2, W - fora);
    cruza(cod.base, fora);
    chega(d3);
    fim = d3.y;
    vaos = [[nasce + (cel ? 60 : 130), cel ? 90 : 230], [num.base, cel ? 80 : 130], [ser.base, cel ? 80 : 130], [d2.y - 70, cel ? 120 : 150], [mar.base + 60, cel ? 80 : 130], [cod.base - 40, cel ? 70 : 100], [d3.y - 70, cel ? 110 : 150]];
    caminho = tracado(pts, nitido);
    motor.caminho(caminho);
    // Voltas inteiras entre uma parede e outra: a pedra sempre chega de frente.
    let volta = 0;
    docas.forEach((d, k) => {
      volta += Math.max(1, Math.round((d.y - (k ? docas[k - 1].y : nasce)) / (cel ? 1500 : 1250)));
      d.volta = volta;
    });
    acorda();
  };

  // Altura da pedra na página: acompanha a linha de leitura, para em cada parede e depois alcança de novo.
  const altura = (L: number) => {
    for (const d of docas) {
      const fica = d.fica * H, corrida = 0.55 * H;
      if (L < d.y) return L;
      if (L < d.y + fica) return d.y;
      const u = (L - d.y - fica) / corrida;
      if (u < 1) return d.y + (fica + corrida) * (u * u * (3 - 2 * u) + (corrida / (fica + corrida)) * (u * u * u - u * u));
    }
    return L;
  };
  const voltas = (y: number) => {
    let de = nasce, v0 = 0;
    for (const d of docas) {
      if (y <= d.y) return mix(v0, d.volta, (y - de) / (d.y - de));
      [de, v0] = [d.y, d.volta];
    }
    return v0;
  };
  // A pancada: faíscas e uma onda de luz pelas pedras de perto.
  const bate = (d: Doca) => {
    if (parado) return;
    batida = { x: d.x, y: d.y, quando: performance.now(), forca: cel ? 0.6 : 1 };
    d.vizinhas
      .map((v) => ({ v, longe: Math.hypot(v.offsetLeft + v.offsetWidth / 2 - d.el.offsetLeft - d.l / 2, v.offsetTop - d.el.offsetTop + (v.parentElement === d.el.parentElement ? 0 : 60)) }))
      .sort((a, b) => a.longe - b.longe)
      .slice(0, cel ? 12 : 36)
      .forEach(({ v, longe }) => v.animate([{ filter: "brightness(1)" }, { filter: "brightness(1.75)" }, { filter: "brightness(1)" }], { duration: 520, delay: longe * 0.95, easing: "ease-out" }));
  };
  // Cada pedra da muralha tem a sua hora de cair no lugar.
  const ergue = (d: Doca, L: number) => {
    const p = parado ? 2 : Math.min(1.4, Math.max(-0.2, (L - (d.y - H * 0.42)) / (H * 0.34)));
    if (d.p === p) return;
    d.p = p;
    d.blocos.forEach((b) => {
      const t = suave(b.atraso, b.atraso + 0.45, p), f = 1 - t;
      b.el.style.transform = f ? `translate(${b.x * f}px, ${b.y * f * f}px) rotate(${b.r * f}deg)` : "";
      b.el.style.opacity = f ? String(Math.min(1, t * 2.4)) : "";
    });
  };

  const pinta = (agora: number) => {
    quadro = 0;
    const dt = Math.min(0.05, (agora - antes) / 1000 || 0.016);
    // Aparelho que não acompanha desenha com menos pontos, até ficar liso.
    if (antes && agora - antes > 26) {
      if (++lentos > 24 && dpr > 0.7) {
        dpr *= 0.75;
        lentos = 0;
        motor.tamanho(tela.clientWidth, H, dpr);
      }
    } else lentos = Math.max(0, lentos - 0.5);
    antes = agora;
    const topo = scrollY, alvo = topo + H * 0.6;
    if (linha === null || parado || Math.abs(alvo - linha) > H * 1.6) linha = alvo;
    const passo = (alvo - linha) * (1 - Math.exp(-dt * 11));
    linha += passo;
    pressa += (Math.min(5, Math.abs(passo) / 12) - pressa) * 0.08;
    if (!parado) corre += dt * (1 + pressa);

    for (const d of docas) {
      if (d.blocos.length) ergue(d, linha);
      const cheia = linha >= d.y - 1.5;
      if (cheia === d.cheia) continue;
      d.el.classList.toggle("is-cheia", cheia);
      if (cheia && d.cheia === false && Math.abs(d.y - topo - H / 2) < H * 0.6) bate(d);
      d.cheia = cheia;
    }

    if (sujo) motor.limpa();
    // Antes de ela nascer, depois da última parede e debaixo do mármore não há o que mostrar: o desenho dorme.
    const vazio = topo + H < nasce || topo > fim + H * 0.4 || (topo > marmore[0] && topo + H < marmore[1]);
    sujo = !vazio;
    if (vazio ? Math.abs(alvo - linha) > 0.5 : !parado) quadro = requestAnimationFrame(pinta);
    if (vazio) return;

    const y = altura(linha), visivel = y - topo, cabeca = caminho.acha(y);
    if (linha >= nasce) motor.rastro({ topo, corre, cabeca, onda: cel ? 520 : 860, filamentos: cel ? 24 : 51 });
    if (batida) {
      const idade = (agora - batida.quando) / 1000;
      if (idade > 1.3) batida = null;
      else motor.faiscas(batida.x, batida.y - topo, idade, batida.forca);
    }
    if (linha < nasce || visivel < -160 || visivel > H + 160) return;
    let perto: Doca | null = null, lisa = 0;
    for (const d of docas) {
      const v = linha < d.y ? suave(d.y - H * 0.2, d.y - 4, linha) : 1 - suave(d.y, d.y + H * 0.22, y);
      if (v > lisa) [lisa, perto] = [v, d];
    }
    if (perto?.cheia && y <= perto.y + 0.5) return; // a parede já desenha esta pedra
    const nit = nitido(y), giro = voltas(y) * Math.PI * 2, solta = 1 - lisa;
    const cresce = parado ? 1 : suave(nasce, nasce + H * 0.16, linha);
    const tam = (largo / 2) * mix(0.62, 1, nit) * mix(0.15, 1, cresce);
    const bruto = [tam, tam * 0.7, tam * 0.66], alvoDoca = perto ? [perto.l / 2, perto.a / 2, perto.a / 2] : bruto;
    const ola = parado ? 0 : corre;
    motor.pedra({
      x: caminho.le(cabeca, 0),
      y: visivel + Math.sin(ola * 0.9) * 5 * solta,
      meio: bruto.map((v, i) => mix(v, alvoDoca[i], lisa)) as Pedra3D["meio"],
      canto: mix(tam * 0.1, perto?.canto ?? 8, lisa),
      gira: [giro + Math.sin(ola * 0.5) * 0.16 * solta, (Math.sin(giro * 0.5) * 0.7 + Math.sin(ola * 0.37) * 0.22) * solta, Math.sin(giro + 0.8) * 0.4 * solta],
      lisa,
      brilho: mix(cel ? 0.5 : 0.8, 1.05, Math.max(nit, lisa)),
      alfa: suave(nasce, nasce + H * 0.05, linha),
      t: corre,
    });
  };
  const acorda = () => {
    if (quadro || !vivo) return;
    antes = 0;
    quadro = requestAnimationFrame(pinta);
  };

  let espera = 0;
  const remede = () => {
    clearTimeout(espera);
    espera = window.setTimeout(mede, 120);
  };
  const perdeu = (ev: Event) => {
    ev.preventDefault();
    sai();
  };
  mede();
  const tamanho = new ResizeObserver(remede);
  tamanho.observe(q(".pf"));
  addEventListener("resize", remede, { passive: true });
  addEventListener("scroll", acorda, { passive: true });
  tela.addEventListener("webglcontextlost", perdeu);
  // Saindo, as paredes voltam a ficar inteiras.
  function sai() {
    vivo = false;
    cancelAnimationFrame(quadro);
    clearTimeout(espera);
    tamanho.disconnect();
    removeEventListener("resize", remede);
    removeEventListener("scroll", acorda);
    tela.removeEventListener("webglcontextlost", perdeu);
    html.classList.remove("com-viagem");
    docas.forEach((d) => {
      d.el.classList.remove("is-falta", "is-cheia");
      d.blocos.forEach((b) => (b.el.style.transform = b.el.style.opacity = ""));
    });
  }
  return sai;
}

export default function Viagem() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const tela = ref.current!;
    let sai = () => {}, montado = true;
    // O motor só baixa quando a abertura está no fim: a primeira tela não paga por ele.
    const olho = new IntersectionObserver(
      ([x]) => {
        if (!x.isIntersecting) return;
        olho.disconnect();
        import("@/components/portfolio/viagem-motor")
          .then((m) => {
            if (montado) sai = comeca(tela, m);
          })
          .catch((erro) => console.warn(erro));
      },
      { rootMargin: "160% 0px" },
    );
    olho.observe(tela.parentElement!);
    return () => {
      montado = false;
      olho.disconnect();
      sai();
    };
  }, []);

  return <canvas ref={ref} className="viagem" aria-hidden="true" />;
}
