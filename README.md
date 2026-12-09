# Igor de Castro — site principal

Site de Igor de Castro, desenvolvedor Full Stack e cofundador da Kyber Tech, em
igordecastro.com.br. O foco é fechar cliente sem esconder a trajetória: a página
é a **Jornada**, uma trilha da rede neural que vai do suporte técnico ao
cofundador e termina no projeto de quem está visitando.

## Stack

- Next.js 16 com App Router e export estático
- React 19 e TypeScript strict
- Tailwind CSS 4 (base) e CSS próprio em `app/globals.css`
- Space Grotesk + JetBrains Mono
- Canvas 2D, SVG, CSS e IntersectionObserver para o movimento, sem biblioteca de animação

## Rodar localmente

```bash
npm install
npm run dev
npm run lint
npm run build
```

O build de produção é gerado em `out/`.

## Estrutura

```text
public/index.html            página inicial (links da bio), HTML puro; usa os arquivos de public/links/
public/links/                estilos, scripts (field.js, o fundo em WebGL) e imagens da página inicial
app/portfolio/               /portfolio: portfólio e currículo para recrutador (Next, export estático)
components/portfolio/        fundo de pontos e player de vídeo do /portfolio
data/portfolio.ts            conteúdo do /portfolio (vem do currículo publicado)
public/portfolio/            foto e capas dos projetos do /portfolio
public/modelo/               portfólio de modelo, servido em /modelo
components/journey/          página antiga (Jornada), fora do ar desde 09/12/2026, guardada como arquivo
vercel.json                  redirecionamento de /links para / e cache (Vercel)
public/_redirects, _headers  as mesmas regras para a Cloudflare
reference/                   protótipos, materiais e o estudo de hospedagem (hospedagem-cloudflare.md)
```

## Rotas

- **`/`**: a página de links da bio. O selo "Igor de Castro" no topo leva ao `/portfolio/`; no celular, uma linha de
  luz passa sob o nome a cada 6 s para mostrar que dá para tocar. Manutenção em `reference/links/README.md`.
- **`/links/`**: endereço antigo, redireciona (301) para `/`.
- **`/portfolio/`**: experiência, competências, produtos próprios, sites entregues pela Kyber (com vídeo, que só baixa
  depois do toque), formação e contato. Travas de conteúdo no topo de `data/portfolio.ts`.

Em `next dev`, a raiz abre em `http://localhost:3000/index.html`. Para ver o site como em produção, rode `npm run build` e
sirva a pasta `out/` (o `.claude/launch.json` tem a configuração `out-estatico`).

## Rota /modelo

`igordecastro.com.br/modelo` é o portfólio de modelo, um site estático próprio
em HTML, CSS e JavaScript, com fotos e fontes locais. Os arquivos ficam em
`public/modelo/` e o export os copia para `out/modelo/`:

```text
public/modelo/index.html     estrutura e conteúdo
public/modelo/styles.css     tokens, tipografia, layout e cena 3D
public/modelo/photos.js      ordem, arquivos, legendas e filtros das fotos
public/modelo/app.js         galeria, filtros, lightbox e interação 3D
public/modelo/assets/        fotografias e fontes locais
```

Em `next dev`, abra `http://localhost:3000/modelo/index.html`. O material de
apoio fica em `reference/modelo/`, fora do que vai ao ar.

## Background neural

O desktop preserva a calibração visual original. No mobile, a engine usa uma
faixa controlada de 62 a 105 nós, distribuição mais uniforme e eventos neurais
um pouco mais frequentes. O componente respeita `prefers-reduced-motion` e
pausa quando a página fica oculta.
