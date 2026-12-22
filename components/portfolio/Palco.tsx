"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import Pedra from "@/components/portfolio/Pedra";
import type { Work } from "@/data/portfolio";
import { textos, type Idioma } from "@/data/textos";

// Abertura do /portfolio: o Igor de corpo inteiro e as telas dos projetos em órbita, passando de verdade na frente e
// atrás dele (z-index muda com a profundidade). Uma cena só, presa na tela, em dois tempos guiados pela rolagem:
// 1. órbita livre, com o nome atrás dele; dá para girar com o dedo ou o mouse;
// 2. o nome abre, a câmera chega perto e a órbita para em cada projeto, com o trecho em vídeo e a ficha ao lado.
// Tudo em transform e opacity, sem biblioteca. Com movimento reduzido a cena fica parada e não prende a rolagem.
const VOLTA = Math.PI * 2;
const ENTRADA = 0.7; // rolagem (em telas) entre o tempo 1 e o primeiro projeto
const PASSO = 0.5; // rolagem (em telas) de cada projeto

const trava = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const suave = (t: number) => t * t * (3 - 2 * t);

function Seta({ volta = false }: { volta?: boolean }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M3.2 14.8 4.9 9.2H12.4L13.9 4.2 21.4 11.8 10.5 19.8 12 14.8Z" transform={volta ? "rotate(180 12 12)" : undefined} />
    </svg>
  );
}

export default function Palco({ idioma, telas, children }: { idioma: Idioma; telas: Work[]; children: ReactNode }) {
  const secao = useRef<HTMLElement>(null);
  const cena = useRef<HTMLDivElement>(null);
  const vai = useRef<(i: number) => void>(() => {});
  const [atual, setAtual] = useState(0);
  const n = telas.length;

  useEffect(() => {
    const sec = secao.current!;
    const palco = cena.current!;
    const html = document.documentElement;
    const parado = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const economia = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData ?? false;
    const cartoes = Array.from(palco.querySelectorAll<HTMLElement>(".tela"));
    const sombras = cartoes.map((c) => c.querySelector<HTMLElement>(".tela-sombra")!);
    const videos = cartoes.map((c) => c.querySelector("video"));
    const igor = palco.querySelector<HTMLElement>(".igor")!;
    const ficha = palco.querySelector<HTMLElement>(".ficha")!;
    const aneis = Array.from(palco.querySelectorAll<HTMLCanvasElement>(".aneis"));
    const ctx = aneis.map((c) => c.getContext("2d"));

    let W = 0, H = 0, cel = false, dpr = 1, quadro = 0, antes = 0, visivel = true, par = 0;
    let giro = 0.35, impulso = 0, entra = parado ? 1 : 0, base: number | null = null;
    let fichaFim = 0; // borda direita da ficha no computador
    let teto = 0, tetoAgora = 0; // topo da ficha no celular: a tela da frente para logo acima dela
    let mostrado = -1, tocando = -1, candidato = -1, desde = 0;

    // Ponto de luz pronto: desenhar a imagem é bem mais leve que desenhar o brilho ponto a ponto.
    const ponto = (cor: string) => {
      const c = document.createElement("canvas");
      c.width = c.height = 24;
      const g = c.getContext("2d")!;
      const r = g.createRadialGradient(12, 12, 0, 12, 12, 12);
      r.addColorStop(0, `rgb(${cor} / 1)`);
      r.addColorStop(0.28, `rgb(${cor} / .9)`);
      r.addColorStop(0.45, `rgb(${cor} / .2)`);
      r.addColorStop(1, `rgb(${cor} / 0)`);
      g.fillStyle = r;
      g.fillRect(0, 0, 24, 24);
      return c;
    };
    const verde = ponto("82 255 125");
    const marfim = ponto("236 230 216");

    const mede = () => {
      W = palco.clientWidth;
      H = palco.clientHeight;
      cel = W < 900 && H > 520;
      dpr = Math.min(window.devicePixelRatio || 1, cel ? 1.5 : 1.75);
      teto = ficha.offsetTop;
      fichaFim = ficha.offsetLeft + ficha.offsetWidth;
      if (!tetoAgora) tetoAgora = teto;
      const largura = Math.round(W * dpr);
      if (aneis[0].width === largura && aneis[0].height === Math.round(H * dpr)) return;
      aneis.forEach((c) => {
        c.width = Math.round(W * dpr);
        c.height = Math.round(H * dpr);
      });
    };

    // As muralhas do castro: anéis de pontos em volta dele, cada um um degrau abaixo, girando em sentidos alternados.
    const desenhaAneis = (cx: number, cy: number, rx: number, ry: number, t: number, forca: number) => {
      ctx.forEach((g, lado) => {
        if (!g) return;
        g.setTransform(dpr, 0, 0, dpr, 0, 0);
        g.clearRect(0, 0, W, H);
        [0.64, 1, 1.34, 1.7].forEach((f, k) => {
          const total = Math.round((cel ? 54 : 92) * f);
          const sentido = k % 2 ? -0.5 : 1;
          const onda = Math.max(0, 1 - Math.abs(((t * 0.45) % 3) - f) * 3.2);
          for (let i = 0; i < total; i++) {
            const a = (i / total) * VOLTA + giro * sentido;
            const z = Math.cos(a);
            if (lado === 1 ? z <= 0 : z > 0) continue;
            const perto = (z + 1) / 2;
            const x = cx + Math.sin(a) * rx * f;
            if (x < -10 || x > W + 10) continue;
            const y = cy + z * ry * f + k * H * 0.018;
            const s = mix(3, 8.5, perto) * (k === 1 ? 1.15 : 0.9) * (1 + onda * 0.5);
            g.globalAlpha = trava((mix(0.1, 0.6, perto) * (k === 1 ? 1 : 0.55) + onda * 0.4) * forca);
            g.drawImage(k === 1 || onda > 0.45 ? verde : marfim, x - s / 2, y - s / 2, s, s);
          }
        });
        g.globalAlpha = 1;
      });
    };

    const desenha = (agora: number) => {
      const dt = trava((agora - antes) / 1000, 0, 0.05);
      antes = agora;
      const y = parado ? 0 : -sec.getBoundingClientRect().top;
      const a = trava(y / (H * ENTRADA));
      const b = suave(a);
      const u = trava((y - H * ENTRADA) / (H * PASSO), 0, n - 0.001);
      const i = Math.floor(u);
      const pos = i < n - 1 ? i + suave(trava((u - i - 0.6) / 0.4)) : i;

      if (!html.classList.contains("ab-espera")) entra = Math.min(1, entra + dt / 1.5);
      const e = 1 - Math.pow(1 - entra, 3);

      // Tempo 1: gira sozinho (mais o impulso de quem arrastou). Tempo 2: a rolagem manda, pelo caminho mais curto.
      const alvo = (-pos * VOLTA) / n;
      if (b < 0.02) {
        base = null;
        if (!parado) giro += (0.16 + impulso) * dt;
        impulso *= Math.exp(-dt * 1.8);
      } else {
        if (base === null) base = Math.round((giro - alvo) / VOLTA) * VOLTA;
        giro += (base + alvo - giro) * trava(b * b * (1 - Math.exp(-dt * 14)) * 1.4);
      }

      tetoAgora += (teto - tetoAgora) * Math.min(1, dt * 8);
      const larg = cel ? Math.min(W * 0.42, 220) : trava(W * 0.175, 180, 290);
      // No celular a tela da frente cresce até 24% da altura, para a ficha caber embaixo também nos aparelhos curtos.
      const cresce = cel ? Math.min(1.82, (H * 0.24) / (larg * 0.625)) : 1.85;
      const meia = larg * 0.3125 * cresce;
      const ryFim = H * (cel ? 0.06 : 0.1);
      const cyFim = cel ? tetoAgora - 14 - meia - ryFim : H * 0.6;
      const cx = mix(W * 0.5, W * (cel ? 0.5 : 0.63), b);
      const cy = mix(H * (cel ? 0.55 : 0.63), cyFim, b);
      const rx = mix(cel ? W * 0.56 : Math.min(W * 0.43, 700), cel ? W * 0.74 : Math.min(W * 0.32, 560), b) * mix(0.15, 1, e);
      const ry = mix(H * (cel ? 0.05 : 0.085), ryFim, b) * mix(0.3, 1, e);
      // Ele sobe até o queixo (26% da foto) ficar acima da tela.
      const alto = igor.offsetHeight;
      const sobe = cel ? Math.min(0, cyFim + ryFim - meia + 4 - (H * 1.05 - alto * 0.74)) : 0;

      let frente = 0, maior = -2;
      cartoes.forEach((c, k) => {
        const ang = (k / n) * VOLTA + giro;
        const s = Math.sin(ang), z = Math.cos(ang);
        if (z > maior) {
          maior = z;
          frente = k;
        }
        const perto = (z + 1) / 2;
        const foco = Math.pow(Math.max(0, z), 8) * b;
        const esc = mix(0.46, 1, perto) * mix(1, cresce, foco) * mix(0.4, 1, e);
        const px = cx + s * rx, py = cy + z * ry;
        c.style.width = `${larg}px`;
        c.style.transform = `translate3d(${(px - larg / 2).toFixed(1)}px, ${(py - larg * 0.3125).toFixed(1)}px, 0) perspective(900px) rotateY(${(s * -34).toFixed(1)}deg) scale(${esc.toFixed(3)})`;
        c.style.zIndex = String(z > 0 ? 50 + Math.round(z * 20) : 10 + Math.round(perto * 18));
        // No tempo 2 some quem está bem atrás dele, para não espiar pelo ombro.
        // No computador também some quem passa por trás do texto da ficha.
        const invade = cel ? 0 : trava((fichaFim + 70 - (px - (larg * esc) / 2)) / 70) * (1 - foco);
        c.style.opacity = trava(Math.min(e * 1.6 - 0.2, 1 - b * Math.max(invade, trava((-z - 0.6) * 5)))).toFixed(2);
        sombras[k].style.opacity = trava(mix(0.74, 0, Math.pow(perto, 0.8)) + b * 0.34 * (1 - foco) * (perto > 0.5 ? 1 : 0)).toFixed(2);
      });

      igor.style.transform = `translate3d(calc(-50% + ${(cx - W / 2).toFixed(1)}px), ${(sobe * b).toFixed(1)}px, 0)`;
      palco.style.setProperty("--b", b.toFixed(3));
      palco.style.setProperty("--sai", a.toFixed(3));
      palco.classList.toggle("is-ficha", b > 0.72);

      // No celular os anéis são redesenhados quadro sim, quadro não.
      if (!cel || par++ % 2 === 0) desenhaAneis(cx, cy + larg * 0.34, rx, ry, agora / 1000, e);

      const marcado = Math.round(pos);
      if (marcado !== mostrado) {
        mostrado = marcado;
        setAtual(marcado);
      }

      // Só a tela da frente toca, e só depois de ficar um instante parada: nada de baixar vídeo de quem passou.
      const quer = !economia && !parado && entra === 1 && maior > 0.94 && (b > 0.7 || !cel) ? frente : -1;
      if (quer !== candidato) {
        candidato = quer;
        desde = agora;
      }
      if (candidato !== tocando && agora - desde > (candidato < 0 ? 0 : 260)) {
        videos[tocando]?.pause();
        cartoes[tocando]?.classList.remove("is-tocando");
        tocando = candidato;
        const v = videos[tocando];
        if (v) {
          if (!v.src) v.src = v.dataset.src!;
          const dono = cartoes[tocando];
          v.play().then(() => dono.classList.add("is-tocando")).catch(() => {});
        }
      }
      if (visivel && !parado) quadro = requestAnimationFrame(desenha);
    };
    const liga = () => {
      cancelAnimationFrame(quadro);
      antes = performance.now();
      quadro = requestAnimationFrame(desenha);
    };

    vai.current = (k: number) => {
      const i = trava(k, 0, n - 1);
      window.scrollTo({ top: sec.offsetTop + H * (ENTRADA + (i + 0.3) * PASSO), behavior: "smooth" });
    };

    // Arrastar: no tempo 1 gira a órbita; no tempo 2 passa para o projeto vizinho.
    let dedo: number | null = null, x0 = 0, ultimo = 0, andou = 0, hora = 0;
    const desce = (ev: PointerEvent) => {
      andou = 0;
      if (parado || ev.button !== 0 || (ev.target as HTMLElement).closest("a, .ficha")) return;
      dedo = ev.pointerId;
      x0 = ultimo = ev.clientX;
      hora = performance.now();
      impulso = 0;
    };
    const anda = (ev: PointerEvent) => {
      if (ev.pointerId !== dedo) return;
      const d = ev.clientX - ultimo;
      ultimo = ev.clientX;
      andou = Math.max(andou, Math.abs(ev.clientX - x0));
      if (andou < 6 || palco.classList.contains("is-ficha")) return;
      const agora = performance.now();
      const rad = d / (W * 0.4);
      giro += rad;
      impulso = trava(rad / Math.max(0.008, (agora - hora) / 1000), -5, 5);
      hora = agora;
      palco.classList.add("is-arrastando");
    };
    const solta = (ev: PointerEvent) => {
      if (ev.pointerId !== dedo) return;
      dedo = null;
      palco.classList.remove("is-arrastando");
      const d = ev.clientX - x0;
      if (ev.type === "pointerup" && palco.classList.contains("is-ficha") && Math.abs(d) > 40) vai.current(mostrado + (d < 0 ? 1 : -1));
    };
    const clique = (ev: MouseEvent) => {
      if (andou <= 6) return;
      ev.preventDefault();
      ev.stopPropagation();
      andou = 0;
    };

    // No toque, a altura da cena só muda quando a largura muda (girar o aparelho), nunca com a barra do navegador.
    const toque = matchMedia("(pointer: coarse)").matches;
    let largura = 0;
    const travaAltura = () => {
      if (!toque || innerWidth === largura) return;
      largura = innerWidth;
      const regua = document.createElement("div");
      regua.style.cssText = "position:fixed;visibility:hidden;height:100svh";
      document.body.append(regua);
      sec.style.setProperty("--svh", `${regua.getBoundingClientRect().height / 100}px`);
      regua.remove();
    };

    travaAltura();
    mede();
    liga();
    window.addEventListener("resize", travaAltura, { passive: true });
    const tamanho = new ResizeObserver(() => {
      mede();
      if (parado) liga();
    });
    tamanho.observe(palco);
    tamanho.observe(ficha);
    const olho = new IntersectionObserver(([x]) => {
      visivel = x.isIntersecting;
      if (visivel) liga();
      else {
        videos[tocando]?.pause();
        tocando = candidato = -1;
      }
    });
    olho.observe(sec);
    palco.addEventListener("pointerdown", desce);
    window.addEventListener("pointermove", anda, { passive: true });
    window.addEventListener("pointerup", solta);
    window.addEventListener("pointercancel", solta);
    palco.addEventListener("click", clique, true);
    return () => {
      cancelAnimationFrame(quadro);
      visivel = false;
      window.removeEventListener("resize", travaAltura);
      tamanho.disconnect();
      olho.disconnect();
      palco.removeEventListener("pointerdown", desce);
      window.removeEventListener("pointermove", anda);
      window.removeEventListener("pointerup", solta);
      window.removeEventListener("pointercancel", solta);
      palco.removeEventListener("click", clique, true);
    };
  }, [n]);

  const item = telas[atual];
  const t = textos[idioma];
  return (
    <section ref={secao} id="inicio" className="palco" data-capitulo={t.secoes.inicio} style={{ "--telas": n } as CSSProperties}>
      <div ref={cena} className="cena">
        <div className="halo" aria-hidden="true" />
        <h1 className="nome">
          <span className="nome-a">Igor de</span> <span className="nome-b">Castro</span>
        </h1>
        <canvas className="aneis aneis-tras" aria-hidden="true" />
        {telas.map((tela) => (
          <button
            key={tela.slug}
            type="button"
            className="tela"
            data-video={tela.video}
            data-title={tela.name}
            data-href={tela.href}
            data-text={tela.text}
            aria-label={t.abre.ver(tela.name, t.tipos[tela.kind])}
          >
            <img data-ab="" src={`/portfolio/projects/${tela.slug}.webp`} alt="" width={960} height={600} decoding="async" draggable={false} />
            {tela.clip && <video data-src={tela.clip} muted loop playsInline preload="none" aria-hidden="true" tabIndex={-1} />}
            <span className="tela-sombra" aria-hidden="true" />
          </button>
        ))}
        <img
          className="igor"
          data-ab=""
          src="/portfolio/igor/corpo-1500.webp?v=20261221"
          srcSet="/portfolio/igor/corpo-900.webp?v=20261221 543w, /portfolio/igor/corpo-1500.webp?v=20261221 905w"
          sizes="(max-width: 900px) 90vw, 60vh"
          alt={t.abre.foto}
          width={905}
          height={1500}
          fetchPriority="high"
          draggable={false}
        />
        <canvas className="aneis aneis-frente" aria-hidden="true" />
        <div className="chao" aria-hidden="true" />
        <div className="abre">{children}</div>

        <div className="ficha">
          <div key={item.slug} className="ficha-texto">
            <p className="ficha-tipo">
              {t.tipos[item.kind]} · {item.area}
            </p>
            <h2>{item.name}</h2>
            <p className="ficha-desc">{item.text}</p>
          </div>
          <div className="ficha-acoes">
            <Pedra cor="claro" ponta="fora" href={item.href} target="_blank" rel="noopener">
              {t.abrirSite}
            </Pedra>
            <Pedra cor="musgo" ponta="toca" data-video={item.video} data-title={item.name} data-href={item.href} data-text={item.text}>
              {t.verVideo}
            </Pedra>
          </div>
          <div className="ficha-passa">
            <button type="button" aria-label={t.abre.anterior} disabled={atual === 0} onClick={() => vai.current(atual - 1)}>
              <Seta volta />
            </button>
            <span className="ficha-pontos" aria-hidden="true">
              {telas.map((tela, k) => (
                <i key={tela.slug} className={k === atual ? "is-aqui" : undefined} />
              ))}
            </span>
            <button type="button" aria-label={t.abre.proximo} disabled={atual === n - 1} onClick={() => vai.current(atual + 1)}>
              <Seta />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
