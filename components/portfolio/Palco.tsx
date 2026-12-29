"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { LONGE, lugar, monta, type Tela3D } from "@/components/portfolio/orbita";
import Pedra from "@/components/portfolio/Pedra";
import type { Work } from "@/data/portfolio";
import { textos, type Idioma } from "@/data/textos";

// Abertura do /portfolio: o Igor no centro e as telas dos projetos em órbita inclinada, passando na frente e atrás dele.
// 1. órbita livre, com o nome atrás dele; dá para girar com o dedo ou o mouse e tocar numa tela;
// 2. rolando, o nome abre, a câmera chega perto e a órbita para em cada projeto, com o trecho em vídeo e a ficha ao lado.
// O HTML funciona sozinho (telas paradas em volta dele). O desenho em 3D (orbita.ts) entra por cima quando há WebGL2.
// Com movimento reduzido sai um quadro só, e a cena não prende a rolagem.
const VOLTA = Math.PI * 2;
const ENTRADA = 0.7; // rolagem (em telas) entre o tempo 1 e o primeiro projeto
const PASSO = 0.55; // rolagem (em telas) de cada projeto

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

// O navegador escolhe o tamanho pela tela e pela densidade dela.
const fundo = (nome: string, larguras: number[], tipo = "avif") => larguras.map((l) => `/portfolio/arte/${nome}-${l}.${tipo} ${l}w`).join(", ");
const EM_PE = "(max-width: 899px) and (min-height: 521px)";

export default function Palco({ idioma, telas, children }: { idioma: Idioma; telas: Work[]; children: ReactNode }) {
  const secao = useRef<HTMLElement>(null);
  const cena = useRef<HTMLDivElement>(null);
  const quadroGl = useRef<HTMLCanvasElement>(null);
  const vai = useRef<(i: number) => void>(() => {});
  const [atual, setAtual] = useState(0);
  const n = telas.length;

  useEffect(() => {
    const sec = secao.current!;
    const palco = cena.current!;
    const canvas = quadroGl.current!;
    const html = document.documentElement;
    const parado = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const mouse = matchMedia("(hover: hover)").matches;
    const economia = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData ?? false;
    const botoes = Array.from(palco.querySelectorAll<HTMLButtonElement>(".tela"));
    const videos = botoes.map((c) => c.querySelector("video"));
    const igor = palco.querySelector<HTMLImageElement>(".igor")!;
    const ficha = palco.querySelector<HTMLElement>(".ficha")!;

    let motor: ReturnType<typeof monta> = null;

    let W = 0, H = 0, cel = false, quadro = 0, antes = 0, visivel = true;
    let giro = 0.35, impulso = 0, vel = 0, entra = parado ? 1 : 0, base: number | null = null;
    let teto = 0, tetoAgora = 0; // topo da ficha no celular: a tela da frente para logo acima dela
    let mostrado = -1, tocando = -1, candidato = -1, desde = 0, ultimoVideo = -1, focado = -1, sobre = -1;
    let olhoX = 0, olhoY = 0, vistaX = 0, vistaY = 0;
    let caixaIgor = { x: 0, y: 0, l: 1, a: 1 };
    const claro = telas.map(() => 0), aceso = telas.map(() => 0);
    let alvos: { x: number; y: number; l: number; a: number; z: number }[] = [];

    const mede = () => {
      W = palco.clientWidth;
      H = palco.clientHeight;
      cel = W < 900 && H > 520;
      const dpr = Math.min(window.devicePixelRatio || 1, cel ? 1.6 : 1.75);
      teto = ficha.offsetTop;
      if (!tetoAgora) tetoAgora = teto;
      const a = igor.offsetHeight, l = igor.offsetWidth;
      caixaIgor = { x: 0, y: (H / 2 - (igor.offsetTop + a / 2)) / H, l: l / H, a: a / H };
      motor?.tamanho(Math.round(W * dpr), Math.round(H * dpr));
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

      if (!html.classList.contains("ab-espera")) entra = Math.min(1, entra + dt / 2.1);
      const e = 1 - Math.pow(1 - entra, 4);

      // Tempo 1: gira sozinho (mais o impulso de quem arrastou). Tempo 2: a rolagem manda, pelo caminho mais curto.
      const antesGiro = giro;
      const alvo = (-pos * VOLTA) / n;
      if (b < 0.02) {
        base = null;
        if (focado >= 0) giro += (Math.round((giro + (focado * VOLTA) / n) / VOLTA) * VOLTA - (focado * VOLTA) / n - giro) * (1 - Math.exp(-dt * 6));
        else if (!parado) giro += ((sobre >= 0 ? 0.05 : 0.2) + impulso) * dt;
        impulso *= Math.exp(-dt * 1.5);
      } else {
        if (base === null) base = Math.round((giro - alvo) / VOLTA) * VOLTA;
        giro += (base + alvo - giro) * trava(b * b * (1 - Math.exp(-dt * 14)) * 1.4);
      }
      if (dt > 0) vel += ((giro - antesGiro) / dt - vel) * (1 - Math.exp(-dt * 9));

      const segue = 1 - Math.exp(-dt * 4);
      vistaX += (olhoX - vistaX) * segue;
      vistaY += (olhoY - vistaY) * segue;
      tetoAgora += (teto - tetoAgora) * Math.min(1, dt * 8);

      const t = agora / 1000;
      const asp = W / H;
      const roda = giro - Math.pow(1 - entra, 3) * 5.2;
      const larg = (cel ? Math.min(asp * 0.4, 0.26) : trava(asp * 0.141, 0.19, 0.26)) * mix(0.3, 1, e);
      const raio0 = cel ? asp * 0.58 : Math.min(asp * 0.42, 0.76);
      const queda0 = cel ? 0.05 : 0.024;
      // A tela da frente passa sempre abaixo do queixo (26% da foto), em qualquer formato de tela.
      const pf = LONGE / (LONGE - raio0);
      const queixo = caixaIgor.y + caixaIgor.a * (0.5 - 0.26);
      const linha = Math.min(cel ? -0.05 : 0.014, (queixo - 0.012) / pf - larg * 0.3125 + queda0 * raio0);
      const orbita = {
        cx: mix(0, cel ? 0 : 0.15 * asp, b) - vistaX * 0.012,
        cy: mix(linha, cel ? 0.02 : -0.12, b) - (1 - e) * 0.3 + vistaY * 0.01,
        raio: mix(raio0, cel ? asp * 0.8 : Math.min(asp * 0.4, 0.72), b) * mix(0.12, 1, e),
        queda: mix(queda0, 0.1, b) + vistaY * 0.012,
        giro: 0, // órbita deitada, sem diagonal: pedido do Igor em 29/12/2026
      };

      // A tela em foco: no computador ocupa quase metade da largura; no celular, a largura toda, logo acima da ficha.
      const grandeL = cel ? Math.min(asp * 0.9, 0.24 * 1.6) : Math.min(asp * 0.475, 0.84);
      const grandeA = grandeL * 0.625;
      const grandeX = cel ? 0 : asp * 0.5 - grandeL / 2 - asp * 0.075;
      const grandeY = cel ? 0.5 - (tetoAgora - 14) / H + grandeA / 2 : -0.47 + grandeA / 2 + 0.03;
      const Z = 0.42, w = (LONGE - Z) / LONGE;

      let frente = 0, maior = -2;
      const lista: Tela3D[] = telas.map((_, k) => {
        const ang = (k / n) * VOLTA + roda;
        const s = Math.sin(ang), z = Math.cos(ang);
        if (z > maior) {
          maior = z;
          frente = k;
        }
        const perto = (z + 1) / 2;
        const foco = Math.pow(Math.max(0, z), 7) * b;
        const [x0, y0, z0] = lugar(orbita, ang);
        // No tempo 2 as outras se afastam do texto e apagam.
        const some = b * (1 - foco) * trava(cel ? (0.5 - z) * 2 + 0.75 : x0 < orbita.cx ? 1 : 0.35);
        const liga = trava((k === frente ? 1 : 0) + (sobre === k ? 1 : 0));
        aceso[k] += ((sobre === k || focado === k ? 1 : 0) - aceso[k]) * segue;
        const v = videos[k];
        claro[k] = trava(claro[k] + (tocando === k && v && v.readyState > 2 && !v.paused ? dt * 4 : -dt * 4));
        return {
          x: mix(x0, grandeX * w, foco),
          y: mix(y0, grandeY * w, foco),
          z: mix(z0, Z, foco),
          largura: mix(larg * (1 + aceso[k] * 0.05), grandeL * w, foco),
          vira: mix(s * 0.62, vistaX * 0.05, foco),
          tomba: mix(orbita.giro * 0.75, 0, foco),
          curva: mix(-0.75 - trava(Math.abs(vel) * 0.12, 0, 0.7), 0.34, foco),
          ang,
          brilho: trava(mix(0.2, 1, Math.pow(perto, 0.75)) + aceso[k] * 0.2) * (1 - 0.35 * b * (1 - foco) * (liga ? 0.6 : 1)),
          alfa: trava(e * 1.5 - 0.15) * (1 - some),
          aceso: aceso[k],
          video: claro[k],
        };
      });

      // Ele sobe no celular até o queixo (26% da foto) ficar acima da tela em foco.
      const sobe = cel ? Math.max(0, grandeY + grandeA / 2 - 0.006 - (caixaIgor.y + caixaIgor.a * (0.5 - 0.26))) : 0;
      const ix = mix(0, cel ? 0 : grandeX, b) + vistaX * 0.004;
      const iy = caixaIgor.y + sobe * b;
      if (motor) {
        if (tocando >= 0) {
          const v = videos[tocando];
          if (v && v.readyState > 2 && v.currentTime !== ultimoVideo) {
            ultimoVideo = v.currentTime;
            motor.video(tocando, v);
          }
        }
        motor.desenha(
          { t, orbita, giro: roda, entra: e, b, cauda: trava(0.62 + Math.abs(vel) * 0.35, 0, 1.15), telas: lista, igor: { ...caixaIgor, x: ix, y: iy, luz: mix(1.5, 1.15, b) * e } },
          // No celular o chão escurece a partir da ficha, para o texto nunca cair em cima da camiseta.
          cel ? [mix(0.56, tetoAgora / H - 0.17, b), 1] : [0.62, 0],
        );
        alvos = lista.map((c) => {
          const p = LONGE / (LONGE - c.z);
          return { x: W / 2 + c.x * p * H, y: H / 2 - c.y * p * H, l: c.largura * p * H * Math.cos(c.vira), a: c.largura * p * H * 0.625, z: c.alfa > 0.3 ? c.z : -9 };
        });
      }
      palco.style.setProperty("--b", b.toFixed(3));
      palco.style.setProperty("--sai", a.toFixed(3));
      palco.classList.toggle("is-ficha", b > 0.72);

      const marcado = Math.round(pos);
      if (marcado !== mostrado) {
        mostrado = marcado;
        setAtual(marcado);
      }

      // Só a tela da frente toca, e só depois de ficar um instante parada: nada de baixar vídeo de quem passou.
      const quer = motor && !economia && !parado && entra === 1 && maior > 0.94 && (b > 0.7 || !cel) ? frente : -1;
      if (quer !== candidato) {
        candidato = quer;
        desde = agora;
      }
      if (candidato !== tocando && agora - desde > (candidato < 0 ? 0 : 260)) {
        videos[tocando]?.pause();
        tocando = candidato;
        ultimoVideo = -1;
        const v = videos[tocando];
        if (v) {
          if (!v.src) v.src = v.dataset.src!;
          v.play().catch(() => {});
        }
      }
      if (visivel && !parado) quadro = requestAnimationFrame(desenha);
    };
    const liga = () => {
      cancelAnimationFrame(quadro);
      antes = performance.now();
      quadro = requestAnimationFrame(desenha);
    };
    // A foto aparece primeiro; só depois a placa de vídeo prepara o 3D, que leva um tempo e travaria a pintura.
    let montado = true;
    const prepara = () => {
      if (!montado) return;
      try {
        motor = monta(canvas, botoes.map((c) => c.querySelector("img")!), igor);
      } catch (erro) {
        console.warn(erro);
      }
      mede();
      motor?.pronto.then((ok) => {
        if (!ok || !montado) return;
        palco.classList.add("tem-gl");
        if (parado) {
          liga();
          setTimeout(liga, 1200);
        }
      });
    };
    igor
      .decode()
      .catch(() => {})
      .then(() => {
        botoes.forEach((c) => {
          const img = c.querySelector("img")!;
          img.src = img.dataset.src!;
        });
        requestAnimationFrame(() => requestAnimationFrame(() => setTimeout(prepara, 60)));
      });
    const perdeu = (ev: Event) => {
      ev.preventDefault();
      motor = null;
      palco.classList.remove("tem-gl");
    };
    canvas.addEventListener("webglcontextlost", perdeu);

    vai.current = (k: number) => {
      const i = trava(k, 0, n - 1);
      window.scrollTo({ top: sec.offsetTop + H * (ENTRADA + (i + 0.3) * PASSO), behavior: "smooth" });
    };

    // Qual tela está debaixo do ponteiro (a mais perto de quem olha).
    const acha = (ev: PointerEvent | MouseEvent) => {
      const r = palco.getBoundingClientRect(), x = ev.clientX - r.left, yy = ev.clientY - r.top;
      let k = -1;
      alvos.forEach((c, j) => {
        if (Math.abs(x - c.x) < c.l / 2 && Math.abs(yy - c.y) < c.a / 2 && c.z > (k < 0 ? -0.35 : alvos[k].z)) k = j;
      });
      return k;
    };
    const fora = (ev: Event) => (ev.target as HTMLElement).closest("a, .ficha, .abre-acoes");

    // Arrastar: no tempo 1 gira a órbita; no tempo 2 passa para o projeto vizinho.
    let dedo: number | null = null, x0 = 0, ultimo = 0, andou = 0, hora = 0;
    const desce = (ev: PointerEvent) => {
      andou = 0;
      if (parado || ev.button !== 0 || fora(ev)) return;
      dedo = ev.pointerId;
      x0 = ultimo = ev.clientX;
      hora = performance.now();
      impulso = 0;
    };
    const anda = (ev: PointerEvent) => {
      if (mouse && ev.pointerType === "mouse" && visivel) {
        olhoX = (ev.clientX / innerWidth) * 2 - 1;
        olhoY = (ev.clientY / innerHeight) * 2 - 1;
        sobre = dedo === null && palco.contains(ev.target as Node) && !fora(ev) ? acha(ev) : -1;
        palco.classList.toggle("is-sobre", sobre >= 0);
      }
      if (ev.pointerId !== dedo) return;
      const d = ev.clientX - ultimo;
      ultimo = ev.clientX;
      andou = Math.max(andou, Math.abs(ev.clientX - x0));
      if (andou < 6 || palco.classList.contains("is-ficha")) return;
      const agora = performance.now();
      const rad = d / (W * (cel ? 0.5 : 0.4));
      giro += rad;
      impulso = trava(rad / Math.max(0.008, (agora - hora) / 1000), -7, 7);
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
      if (andou > 6) {
        ev.preventDefault();
        ev.stopPropagation();
        andou = 0;
        return;
      }
      if (!motor || fora(ev) || (ev.target as HTMLElement).closest(".tela")) return;
      const k = acha(ev);
      if (k >= 0) botoes[k].click();
    };
    const foca = (ev: FocusEvent) => {
      const k = botoes.indexOf(ev.target as HTMLButtonElement);
      focado = k >= 0 && botoes[k].matches(":focus-visible") ? k : -1;
    };
    const desfoca = () => {
      focado = -1;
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
    palco.addEventListener("focusin", foca);
    palco.addEventListener("focusout", desfoca);
    window.addEventListener("pointermove", anda, { passive: true });
    window.addEventListener("pointerup", solta);
    window.addEventListener("pointercancel", solta);
    palco.addEventListener("click", clique, true);
    return () => {
      cancelAnimationFrame(quadro);
      visivel = montado = false;
      motor?.fim();
      canvas.removeEventListener("webglcontextlost", perdeu);
      window.removeEventListener("resize", travaAltura);
      tamanho.disconnect();
      olho.disconnect();
      palco.removeEventListener("pointerdown", desce);
      palco.removeEventListener("focusin", foca);
      palco.removeEventListener("focusout", desfoca);
      window.removeEventListener("pointermove", anda);
      window.removeEventListener("pointerup", solta);
      window.removeEventListener("pointercancel", solta);
      palco.removeEventListener("click", clique, true);
    };
  }, [n, telas]);

  const item = telas[atual];
  const t = textos[idioma];
  return (
    <section ref={secao} id="inicio" className="palco" data-capitulo={t.secoes.inicio} style={{ "--telas": n } as CSSProperties}>
      <div ref={cena} className="cena">
        <picture className="fundo">
          <source type="image/avif" media={EM_PE} srcSet={fundo("fundo-hero-cel", [1080, 1440, 2160])} sizes="max(100vw, 56.3vh)" width={2160} height={3840} />
          <source media={EM_PE} srcSet={fundo("fundo-hero-cel", [1080, 1440, 2160], "webp")} sizes="max(100vw, 56.3vh)" width={2160} height={3840} />
          <source type="image/avif" srcSet={fundo("fundo-hero", [1920, 2560, 3840])} sizes="max(100vw, 177.8vh)" />
          <img data-ab="" src="/portfolio/arte/fundo-hero-1920.webp" srcSet={fundo("fundo-hero", [1920, 2560, 3840], "webp")} sizes="max(100vw, 177.8vh)" alt="" width={3840} height={2160} decoding="async" draggable={false} />
        </picture>
        <h1 className="nome">
          <span className="nome-a">Igor de</span> <span className="nome-b">Castro</span>
        </h1>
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
            {/* O endereço vai em data-src: a tela só começa a baixar quando a foto do Igor já chegou (efeito acima). */}
            <img data-src={`/portfolio/projects/${tela.slug}.webp`} alt="" width={960} height={600} decoding="async" draggable={false} />
            {tela.clip && <video data-src={tela.clip} muted loop playsInline preload="none" aria-hidden="true" tabIndex={-1} />}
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
        <div className="chao" aria-hidden="true" />
        <canvas ref={quadroGl} className="orbita" aria-hidden="true" />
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
            <Pedra peso="claro" ponta="fora" href={item.href} target="_blank" rel="noopener">
              {t.abrirSite}
            </Pedra>
            <Pedra peso="leve" ponta="toca" data-video={item.video} data-title={item.name} data-href={item.href} data-text={item.text}>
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
