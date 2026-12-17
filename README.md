# Igor de Castro — site principal

Site de Igor de Castro, desenvolvedor Full Stack e cofundador da Kyber Tech, em
igordecastro.com.br. A raiz é a página de links da bio, com três cartões (site,
consultoria de IA e portfólio). O `/portfolio/` fala com dois públicos na mesma
página: cliente (serviços, projetos e orçamento) e recrutador (experiência,
código aberto e currículo).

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
app/(pt)/portfolio/          /portfolio em português (padrão); app/(en)/en/portfolio/ é a versão em inglês
components/portfolio/        a página (Pagina.tsx), o estilo e os componentes; textos em data/
components/portfolio/        peças do /portfolio: palco, galeria, botões (Pedra), pedido, carreira, testes e player
data/portfolio.ts            conteúdo do /portfolio (vem do currículo publicado)
public/portfolio/            fotos, capas e clipes dos projetos do /portfolio
public/modelo/               portfólio de modelo, servido em /modelo
components/journey/          página antiga (Jornada), fora do ar desde 09/12/2026, guardada como arquivo
public/_redirects, _headers  as mesmas regras para a Cloudflare
reference/curriculo/         gera e confere os currículos em PDF (português e inglês)
reference/                   protótipos, materiais e o estudo de hospedagem (hospedagem-cloudflare.md)
```

## Rotas

- **`/`**: a página de links da bio. O selo "Igor de Castro" no topo leva ao `/portfolio/`; no celular, uma linha de
  luz passa sob o nome a cada 6 s para mostrar que dá para tocar. Manutenção em `reference/links/README.md`.
- **`/links/`**: endereço antigo, redireciona (301) para `/`.
- **`/portfolio/`**: palco com os projetos em órbita, serviços, galeria de sites, experiência, código aberto, como funciona e
  pedido de orçamento pelo WhatsApp. Sem preço na página. Manutenção em `reference/portfolio/README.md`; travas de
  conteúdo no topo de `data/portfolio.ts`.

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
