// Fundo da /links: uma malha fina de pontos de luz, bem apagada, com nuvens de brilho que andam devagar.
// Sinais correm pela malha (em linha reta, na horizontal) e deixam um rastro que apaga;
// alguns pontos piscam sozinhos, e o cursor ou o dedo clareia a região em volta.
// Script clássico: window.mountField(canvas) devolve uma função que desmonta.
(function () {
  'use strict';

  const IVORY = [236, 230, 216];
  // As cores vêm da paleta da página (--a e --a2 no CSS).
  const cssColor = (name, fallback) => {
    const v = getComputedStyle(document.documentElement).getPropertyValue(name).trim().split(/\s+/).map(Number);
    return v.length === 3 && v.every(n => !isNaN(n)) ? v : fallback;
  };

  // Ruído de valor suave em 3D (x, y, tempo): dá as nuvens de brilho.
  function makeNoise(seed) {
    const p = new Uint8Array(512);
    let s = seed >>> 0;
    const rnd = () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
    const base = Array.from({ length: 256 }, (_, i) => i);
    for (let i = 255; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [base[i], base[j]] = [base[j], base[i]]; }
    for (let i = 0; i < 512; i++) p[i] = base[i & 255];
    const val = new Float32Array(256).map(() => rnd());
    const fade = t => t * t * (3 - 2 * t);
    const h = (x, y, z) => val[p[p[p[x & 255] + (y & 255)] + (z & 255)]];
    const l = (a, b, t) => a + (b - a) * t;
    return function (x, y, z) {
      const xi = Math.floor(x), yi = Math.floor(y), zi = Math.floor(z);
      const xf = fade(x - xi), yf = fade(y - yi), zf = fade(z - zi);
      return l(
        l(l(h(xi, yi, zi), h(xi + 1, yi, zi), xf), l(h(xi, yi + 1, zi), h(xi + 1, yi + 1, zi), xf), yf),
        l(l(h(xi, yi, zi + 1), h(xi + 1, yi, zi + 1), xf), l(h(xi, yi + 1, zi + 1), h(xi + 1, yi + 1, zi + 1), xf), yf),
        zf
      );
    };
  }

  window.mountField = function mountField(canvas) {
    if (!canvas || !canvas.getContext) return () => {};
    // Desenho pela placa de vídeo (WebGL): um ponto por célula, num único comando por quadro.
    // Sem WebGL, cai no caminho antigo em 2D (um drawImage por ponto, bem mais pesado).
    const gl = makeGL(canvas);
    const ctx = gl ? null : canvas.getContext('2d');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    // No celular: 30 quadros por segundo e nitidez até 1,5. São pontos macios e lentos, a diferença não aparece; o gasto cai à metade.
    const touch = window.matchMedia('(pointer: coarse)').matches;
    const noise = makeNoise(20261209);

    let w = 0, h = 0, dpr = 1, cell = 14, cols = 0, rows = 0;
    let heat = new Float32Array(0), gain = new Float32Array(0), tone = new Uint8Array(0);
    let dens = new Float32Array(0), dist = new Float32Array(0), frameNo = 0, far = 1;
    let sprite = null, raf = 0, last = 0, t = Math.random() * 100, spawnClock = 0;
    let signals = [];
    let born = performance.now(); // abertura: o campo acende do centro para fora
    const mouse = { x: -9999, y: -9999, on: false };

    // Sprite: um ponto macio por cor, desenhado uma vez; o quadro é só drawImage.
    function buildSprite() {
      const size = Math.ceil(cell * dpr);
      sprite = document.createElement('canvas');
      sprite.width = size * 3; sprite.height = size;
      const s = sprite.getContext('2d');
      const GREEN = cssColor('--a', [82, 255, 125]);
      const MINT = cssColor('--a2', [190, 255, 210]);
      [GREEN, MINT, IVORY].forEach((c, k) => {
        const cx = k * size + size / 2, cy = size / 2, r = size * .2;
        const g = s.createRadialGradient(cx, cy, 0, cx, cy, r);
        g.addColorStop(0, 'rgba(' + c.join(',') + ',1)');
        g.addColorStop(.45, 'rgba(' + c.join(',') + ',.55)');
        g.addColorStop(1, 'rgba(' + c.join(',') + ',0)');
        s.fillStyle = g;
        s.beginPath(); s.arc(cx, cy, r, 0, 6.2832); s.fill();
      });
      sprite.size = size;
    }

    // No toque a tela de pontos nasce com uma folga embaixo: a barra do navegador some e volta sem refazer (e piscar) o fundo.
    const FOLGA = touch ? 160 : 0;

    function setup() {
      dpr = Math.min(window.devicePixelRatio || 1, touch ? 1.5 : 2);
      w = window.innerWidth; h = window.innerHeight + FOLGA;
      cell = w < 520 ? 11 : 13;
      canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
      canvas.style.width = w + 'px'; canvas.style.height = h + 'px';
      cols = Math.ceil(w / cell) + 1; rows = Math.ceil(h / cell) + 1;
      const n = cols * rows;
      heat = new Float32Array(n); gain = new Float32Array(n); tone = new Uint8Array(n);
      dens = new Float32Array(n); dist = new Float32Array(n);
      // Distância de cada ponto ao centro, calculada uma vez (a onda da abertura usa a cada quadro).
      const cx = w / 2, cy = (h - FOLGA) * .46;
      far = Math.hypot(cx, Math.max(cy, h - cy));
      for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) dist[y * cols + x] = Math.hypot((x + (y & 1) * .5) * cell - cx, y * cell - cy);
      updateDensity(0, 1);
      for (let i = 0; i < n; i++) {
        gain[i] = .45 + Math.random() * .55;
        tone[i] = Math.random() < .82 ? 0 : 2;
      }
      signals = [];
      if (gl) setupGL(n); else buildSprite();
    }

    // Nuvens: o ruído anda devagar, então cada quadro recalcula só um terço das linhas (em rodízio).
    function updateDensity(part, parts) {
      for (let y = part; y < rows; y += parts) {
        for (let x = 0; x < cols; x++) {
          dens[y * cols + x] = noise(x * .04, y * .04, t) * .65 + noise(x * .13 + 40, y * .13, t * 1.6) * .35;
        }
      }
    }

    // Um sinal nasce em qualquer ponto da malha e corre em linha reta.
    function spawn() {
      const horizontal = true; // só na horizontal: na malha deslocada, a vertical faria zigue-zague
      const dir = Math.random() < .5 ? 1 : -1;
      const speed = (horizontal ? 22 : 16) + Math.random() * 20; // células por segundo
      const len = 10 + Math.floor(Math.random() * 26);
      if (horizontal) {
        const y = Math.floor(Math.random() * rows);
        const x = Math.floor(Math.random() * cols);
        signals.push({ x, y, dx: dir, dy: 0, left: len, speed, acc: 0 });
      } else {
        const x = Math.floor(Math.random() * cols);
        const y = Math.floor(Math.random() * rows);
        signals.push({ x, y, dx: 0, dy: dir, left: len, speed, acc: 0 });
      }
    }

    function step(dt) {
      // Sinais
      spawnClock -= dt;
      if (spawnClock <= 0) { spawn(); spawnClock = .35 + Math.random() * .7; }
      for (const s of signals) {
        s.acc += s.speed * dt;
        while (s.acc >= 1 && s.left > 0) {
          s.acc -= 1; s.left--;
          s.x += s.dx; s.y += s.dy;
          if (s.x >= 0 && s.x < cols && s.y >= 0 && s.y < rows) heat[s.y * cols + s.x] = 1;
        }
      }
      signals = signals.filter(s => s.left > 0 && s.x >= -1 && s.x <= cols && s.y >= -1 && s.y <= rows);
      // Pontos que piscam sozinhos
      const n = cols * rows;
      const twinkles = Math.max(1, Math.round(n * .0005));
      for (let k = 0; k < twinkles; k++) { const i = Math.floor(Math.random() * n); heat[i] = Math.max(heat[i], .5 + Math.random() * .4); }
    }

    // ---------- WebGL ----------
    let glPos = null, glDyn = null, glDynData = null, glCount = 0;
    function setupGL(n) {
      gl.viewport(0, 0, canvas.width, canvas.height);
      const pos = new Float32Array(n * 2);
      for (let y = 0; y < rows; y++) {
        const off = (y & 1) * .5;
        for (let x = 0; x < cols; x++) {
          const i = y * cols + x;
          pos[i * 2] = (x + off) * cell + cell / 2;
          pos[i * 2 + 1] = y * cell + cell / 2;
        }
      }
      if (!glPos) glPos = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, glPos);
      gl.bufferData(gl.ARRAY_BUFFER, pos, gl.STATIC_DRAW);
      gl.enableVertexAttribArray(gl.loc.pos);
      gl.vertexAttribPointer(gl.loc.pos, 2, gl.FLOAT, false, 0, 0);
      glDynData = new Float32Array(n * 3);
      if (!glDyn) glDyn = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, glDyn);
      gl.bufferData(gl.ARRAY_BUFFER, glDynData.byteLength, gl.DYNAMIC_DRAW);
      gl.enableVertexAttribArray(gl.loc.dyn);
      gl.vertexAttribPointer(gl.loc.dyn, 3, gl.FLOAT, false, 0, 0);
      gl.uniform2f(gl.loc.view, w, h);
      gl.uniform1f(gl.loc.size, cell * dpr);
      const GREEN = cssColor('--a', [82, 255, 125]).map(v => v / 255);
      const MINT = cssColor('--a2', [190, 255, 210]).map(v => v / 255);
      gl.uniform3fv(gl.loc.c0, GREEN); gl.uniform3fv(gl.loc.c1, MINT); gl.uniform3fv(gl.loc.c2, IVORY.map(v => v / 255));
      glCount = n;
    }

    // Mesma conta do caminho 2D, mas em vez de desenhar, grava (alfa, cor, escala) de cada ponto.
    function drawGL(dt) {
      const decay = Math.pow(.09, dt);
      const mx = mouse.x / cell, my = mouse.y / cell, mr = w < 520 ? 8 : 11;
      if (document.documentElement.classList.contains('is-wait')) born = performance.now();
      const el = reduced ? 99 : (performance.now() - born) / 1000;
      const intro = el < 2.6;
      const R = Math.min(el / 1.9, 1.2) * far * 1.08;
      updateDensity(frameNo++ % 3, 3);
      const out = glDynData;
      for (let y = 0; y < rows; y++) {
        const off = (y & 1) * .5;
        for (let x = 0; x < cols; x++) {
          const i = y * cols + x;
          let a = (.1 + Math.max(0, dens[i] - .36) * .85) * gain[i];
          if (mouse.on) {
            const dm = Math.hypot(x + off - mx, y - my);
            if (dm < mr) a += (1 - dm / mr) * (1 - dm / mr) * .45;
          }
          if (intro) {
            const dd = dist[i];
            const rev = Math.max(0, Math.min(1, (R - dd) / 160));
            const front = Math.max(0, 1 - Math.abs(R - dd) / 46) * Math.max(0, 1 - el / 2.6);
            a = a * rev + front * .55 * gain[i];
          }
          const hot = heat[i];
          let kind = tone[i], scale = 1;
          if (hot > .01) {
            a = Math.max(a, hot * .95);
            if (hot > .35) { kind = 1; scale = 1 + hot * .7; }
            heat[i] = hot * decay;
          }
          const o = i * 3;
          out[o] = a < .02 ? 0 : Math.min(a, 1); out[o + 1] = kind; out[o + 2] = scale;
        }
      }
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.bindBuffer(gl.ARRAY_BUFFER, glDyn);
      gl.bufferSubData(gl.ARRAY_BUFFER, 0, out);
      gl.drawArrays(gl.POINTS, 0, glCount);
    }

    function makeGL(cv) {
      let g = null;
      try { g = cv.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: false, powerPreference: 'low-power' }); } catch (e) { g = null; }
      if (!g) return null;
      const vs = `attribute vec2 p;attribute vec3 d;uniform vec2 view;uniform float size;varying float va;varying float vk;
        void main(){vec2 c=p/view*2.0-1.0;gl_Position=vec4(c.x,-c.y,0.0,1.0);gl_PointSize=size*d.z;va=d.x;vk=d.y;}`;
      // O ponto macio do sprite antigo: raio de 20% da célula, gradiente 1 -> .55 (45%) -> 0.
      const fs = `precision mediump float;varying float va;varying float vk;uniform vec3 c0;uniform vec3 c1;uniform vec3 c2;
        void main(){if(va<=0.0)discard;float t=length(gl_PointCoord-0.5)/0.2;if(t>=1.0)discard;
        float g=t<0.45?mix(1.0,0.55,t/0.45):mix(0.55,0.0,(t-0.45)/0.55);
        vec3 col=vk<0.5?c0:(vk<1.5?c1:c2);float a=g*va;gl_FragColor=vec4(col*a,a);}`;
      const sh = (type, src) => { const o = g.createShader(type); g.shaderSource(o, src); g.compileShader(o); return g.getShaderParameter(o, g.COMPILE_STATUS) ? o : null; };
      const v = sh(g.VERTEX_SHADER, vs), f = sh(g.FRAGMENT_SHADER, fs);
      if (!v || !f) return null;
      const prog = g.createProgram(); g.attachShader(prog, v); g.attachShader(prog, f); g.linkProgram(prog);
      if (!g.getProgramParameter(prog, g.LINK_STATUS)) return null;
      g.useProgram(prog);
      g.enable(g.BLEND); g.blendFunc(g.ONE, g.ONE_MINUS_SRC_ALPHA);
      g.loc = {
        pos: g.getAttribLocation(prog, 'p'), dyn: g.getAttribLocation(prog, 'd'),
        view: g.getUniformLocation(prog, 'view'), size: g.getUniformLocation(prog, 'size'),
        c0: g.getUniformLocation(prog, 'c0'), c1: g.getUniformLocation(prog, 'c1'), c2: g.getUniformLocation(prog, 'c2'),
      };
      return g;
    }

    function draw(dt) {
      if (gl) { drawGL(dt); return; }
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const size = sprite.size, stepPx = cell * dpr;
      const decay = Math.pow(.09, dt);
      const mx = mouse.x / cell, my = mouse.y / cell, mr = w < 520 ? 8 : 11;
      // Abertura: uma onda sai do centro; dentro dela os pontos aparecem, na frente dela eles brilham.
      // Enquanto a página espera as imagens (html.is-wait), a onda não sai do centro.
      if (document.documentElement.classList.contains('is-wait')) born = performance.now();
      const el = reduced ? 99 : (performance.now() - born) / 1000;
      const intro = el < 2.6;
      const R = Math.min(el / 1.9, 1.2) * far * 1.08;
      updateDensity(frameNo++ % 3, 3);

      for (let y = 0; y < rows; y++) {
        // Linhas alternadas deslocadas meia célula: a malha vira um tecido, não uma grade de planilha.
        const off = (y & 1) * .5;
        for (let x = 0; x < cols; x++) {
          const i = y * cols + x;
          const d = dens[i];
          let a = (.1 + Math.max(0, d - .36) * .85) * gain[i];
          if (mouse.on) {
            const dist = Math.hypot(x + off - mx, y - my);
            if (dist < mr) a += (1 - dist / mr) * (1 - dist / mr) * .45;
          }
          if (intro) {
            const dd = dist[i];
            const rev = Math.max(0, Math.min(1, (R - dd) / 160));
            const front = Math.max(0, 1 - Math.abs(R - dd) / 46) * Math.max(0, 1 - el / 2.6);
            a = a * rev + front * .55 * gain[i];
          }
          const hot = heat[i];
          let kind = tone[i], scale = 1;
          if (hot > .01) {
            a = Math.max(a, hot * .95);
            if (hot > .35) { kind = 1; scale = 1 + hot * .7; }
            heat[i] = hot * decay;
          }
          if (a < .02) continue;
          ctx.globalAlpha = Math.min(a, 1);
          const sz = size * scale;
          ctx.drawImage(sprite, kind * size, 0, size, size, (x + off) * stepPx - (sz - size) / 2, y * stepPx - (sz - size) / 2, sz, sz);
        }
      }
      ctx.globalAlpha = 1;
    }

    // No celular, dorme entre um quadro e outro: pedir todo quadro acorda a página inteira, mesmo sem desenhar nada.
    let nap = 0;
    const next = () => {
      if (touch) nap = setTimeout(() => { raf = requestAnimationFrame(frame); }, 22);
      else raf = requestAnimationFrame(frame);
    };
    const stop = () => { clearTimeout(nap); cancelAnimationFrame(raf); raf = 0; };

    function frame(now) {
      next();
      // Atrás da tela de carregamento não desenha; a onda sai do centro quando ela começa a abrir.
      if (document.documentElement.classList.contains('ab-espera')) { born = last = now; return; }
      // Com WebGL o quadro custa menos de 1 ms: roda até 60 quadros por segundo. No caminho 2D, segura em ~25.
      if (now - last < (gl ? (touch ? 20 : 15) : 40)) return;
      const dt = Math.min((now - last) / 1000, .1);
      last = now;
      t += dt * .05;
      step(dt);
      draw(dt);
    }

    const onResize = () => {
      if (touch && window.innerWidth === w && window.innerHeight <= h && window.innerHeight >= h - FOLGA * 2) return;
      setup();
      if (reduced) draw(0);
    };
    const onMove = e => { mouse.x = e.clientX; mouse.y = e.clientY; mouse.on = true; };
    const onLeave = () => { mouse.on = false; };
    const onVis = () => {
      if (document.hidden) stop();
      else if (!raf && !reduced) { last = performance.now(); raf = requestAnimationFrame(frame); }
    };

    setup();
    if (reduced) draw(0);
    else { last = performance.now(); raf = requestAnimationFrame(frame); }

    window.addEventListener('resize', onResize, { passive: true });
    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerdown', onMove, { passive: true });
    document.addEventListener('pointerleave', onLeave);
    window.addEventListener('blur', onLeave);
    document.addEventListener('visibilitychange', onVis);

    return () => {
      stop();
      window.removeEventListener('resize', onResize);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onMove);
      document.removeEventListener('pointerleave', onLeave);
      window.removeEventListener('blur', onLeave);
      document.removeEventListener('visibilitychange', onVis);
    };
  };
})();
