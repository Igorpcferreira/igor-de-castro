# Igor de Castro — /links

**Versão atual: IgorOS (25/10/2026).** Escolhida por Igor entre as três direções de `prototipos/` (A · IgorOS, B · Console, C · Stories), que continuam aqui para consulta, com o painel de comparação em `prototipos/index.html`. Substitui a versão de setembro. A página final está em `public/links/`; esta pasta guarda referências e documentação, como acontece com `/modelo`. O histórico das versões anteriores continua em `docs/`.

## Versão Mural e Cérebro vivo (30/12/2026, atual)

Mesmos dois cartões, mesmos textos e mesmos links da versão de 29/12. Mudou o desenho:

- **Cartão 1, o mural.** Três fileiras inclinadas, em sentidos opostos, com 19 sites: de 8 a 12 à vista ao mesmo tempo
  (Igor: "que desse para ver muitos sites de uma vez", "meus melhores sites lá no começo"). O texto mora embaixo, no
  escuro, e não passa mais por cima de site. Em cada fileira, a **terceira** capa nasce no centro do cartão; os melhores
  ficam entre a primeira e a quarta. Só CSS, sem medir nada: a fileira é dobrada pelo `app.js` e corre um laço exato.
- **Cartão 2, o cérebro vivo.** É a mesma cena da abertura do umprompt.com.br (`public/links/cena.js`, cópia de
  `curso-sites-com-ia/docs/provas/p/cena.js` com uma diferença, escrita no topo do arquivo). A foto `assets/cerebro/foto.webp`
  aparece no primeiro quadro e a cena entra por cima. Sem WebGL, com movimento reduzido ou sem JavaScript, fica a foto.
  Mudou a cena no curso: copie de novo e gere a foto de novo.
- **Cor.** O verde é o dono e o único vivo. Água no cartão do site e dourado no do método, só como fio de luz, clarão
  fraco e uma palavra (Igor: "cuidado para não ficar algo muito carregado"). Régua: `ecossistema-toolkit/padroes/cor-e-transicao.md`.
- **Janela larga (900 px ou mais):** os dois cartões lado a lado, grandes.
- **Tentado e descartado:** um anel 3D com um site de frente por vez. Mostrava só três, e no motor do iPhone uma tela
  vazia de trás cobria a da frente. **Vídeo dentro das capas do mural** também não: movimento dentro de movimento, pesado no
  celular e pequeno demais para entender. O lugar do trecho animado é o portfólio.
- Versão anterior inteira em `versoes/dois-cartoes-2026-12-29/`. A imagem de compartilhamento continua a de três cartões.

## Versão Site e Curso (29/12/2026)

Dois cartões: o "Faça seu site comigo" em primeiro e o Método Um Prompt em segundo (ordem pedida pelo Igor em 29/12/2026). O "Vire o próximo vídeo" saiu a pedido
do Igor até ele ter vídeos com mais resultado. O `/midia-kit/` continua no ar para ele mandar por direct. Para o cartão
voltar: o bloco "Link 3" e o preload da foto dele estão no `public/index.html` do commit 276b424; no `styles.css`, a
altura volta de `/ 2` para `/ 3` com dois vãos, e a grade deitada, de 2 para 3 colunas. As regras `.card-marca` ficaram no CSS.
A imagem `og-igor-de-castro-v3.jpg` ainda é a da versão de três cartões.

**Sem tela de carregamento (Igor, 29/12/2026).** A página inicial abre direto, com os links prontos no primeiro quadro; a
abertura "o castro" ficou só no `/portfolio` (`components/portfolio/abertura.html` e `public/links/abertura.*`). A logo e o
seletor de idioma, usados nas duas páginas, moram em `public/links/topo.css`. No build, o `scripts/embute-estilo.mjs`
põe o CSS dentro do HTML publicado.

## Versão Site, Curso e Vídeo (27/12/2026)

Cada cartão fala com um público, e a linha de cima do cartão diz qual é:

1. **Faça seu site comigo** (cliente): leva ao WhatsApp, por isso o ícone ao lado do título é o do WhatsApp, e não a seta.
2. **Método Um Prompt** (quem quer aprender): leva a `https://umprompt.com.br`. A árvore que nasce da tecla é a imagem do
   curso (`assets/cards/metodo-arvore.webp`). A etiqueta é "Sites com IA para vender".
3. **Vire o próximo vídeo** (marcas): leva ao `/midia-kit/`. O celular é CSS (`.fone3`) e a foto é a mesma do mídia kit
   (`/midia-kit/assets/igor-claro-900.webp`), então as duas páginas precisam ir ao ar juntas.

O portfólio virou botão no rodapé, ao lado da Kyber, e a logo do topo continua levando a ele. A consultoria de IA saiu da
página. Imagem de compartilhamento: `og-igor-de-castro-v3.jpg` (mesma arte da v2, com a frase nova).

## Versão Três Cartões (17/12/2026)

Entrou o cartão "Ver meu portfólio", que leva ao `/portfolio/`, e os três cabem na primeira tela (conferido de 375 x 667 a
1440 x 860). No cartão de IA ficou só o cérebro, compacto e à direita (`assets/cards/ia-cerebro.webp`). O rodapé virou um
botão discreto, "Cofundador da Kyber". A tela de carregamento ficou um pouco mais rápida e é a mesma do `/portfolio/`.

**Idioma (17/12/2026):** o topo virou uma barra da largura dos cartões, com a logo à esquerda e as bandeiras à direita
(o mesmo seletor do `/portfolio/`). A página continua um HTML só: o português está escrito nele e o inglês mora nos
atributos `data-en` (texto), `data-en-href` e `data-en-label`; quem troca é o `idioma.js`. `/?lang=en` abre direto em
inglês e `/en` redireciona para lá. Texto novo na página precisa do `data-en`. A seta ao lado dos títulos é a ponta do
botão de pedra do portfólio.

## Versão Dois Cartões (09/12/2026)

A /links virou uma página curta: selo com o nome no topo, dois cartões grandes e o rodapé, sobre o mesmo fundo neural. Inspirada na bio de um criador de sites, com a paleta mármore e sinal.

- **Cartão 1, Faça seu site comigo:** mosaico em duas colunas inclinadas que correm em sentidos opostos, com as capas mais recentes da Kyber (`ecossistema-kyber/vps/midias/portfolio-v2/capas`, copiadas para `public/links/assets/sites/` em 560x350). Ordem do Igor (09/12/2026): Dr. João Pedro, Manu's, Andre Mei, Gabriela Camargo, ABEA-GO, KOUNTING, Aura, BRUMA, Casa Umbra, Lume, alternadas entre as colunas. Jordanna Santos e Infinita Saúde ficam de fora (não foram feitos pelo Igor). As colunas usam `align-items: flex-start`: sem isso a coluna pega a altura do quadro, o loop de -50% não emenda e o site "pula". Leva ao WhatsApp com a mensagem de site pronta.
- **Cartão 2, Consultoria de IA (Kyber Tech):** imagem parada: fundo `ia-fundo-cerebro-lado.webp` (cérebro de luz verde, gerado no Codex a partir do cérebro da página de IA da Kyber) e o recorte do Igor de camiseta por cima. Leva ao WhatsApp com a mensagem de IA pronta. Prompts em `codex-imagens.md`; as outras opções de fundo continuam em `public/links/assets/cards/`.
- **Topo:** selo com o nome e "Sites e IA para empresas", um feixe de luz que corre pela borda e um brilho que passa no texto. O rodapé fica logo abaixo dos cartões.
- **Fundo:** `public/links/field.js`, desenhado em WebGL desde 09/12/2026 (antes era um `drawImage` por ponto em 2D, uns 50 ms por quadro, a causa da lentidão; o 2D ficou como reserva), uma malha fina de pontos de luz em nuvens, com sinais que correm na horizontal e deixam rastro, pontos que piscam e o cursor ou o dedo clareando em volta. Substitui o `neural.js` (o arquivo continua na pasta, sem uso).
- **Paletas (teste):** as cores saem de `--a`, `--a2` e `--n` no `styles.css`. `?paleta=azul` (ou violeta, ouro, turquesa, rubi, marmore) aplica uma; `?paletas` mostra um seletor embaixo para trocar ao vivo. O fundo e o cérebro (por filtro de cor) acompanham. Escolhida a paleta, o seletor e as que sobrarem saem.
- **Movimento:** no computador, o cartão sob o cursor cresce, inclina e acende, e o outro apaga e desfoca. No celular, um brilho passa por um cartão de cada vez. `prefers-reduced-motion` deixa tudo parado.
- A versão IgorOS anterior (index, styles e app) está guardada em `versoes/igoros-2026-11/`. `neural.js`, fontes e `assets/projects/` continuam os mesmos (o site principal usa as capas).

## Revisão de venda (branch `links-venda`, 19/11/2026, aguardando OK do Igor para publicar)

A página passa a falar com um público só, o dono de negócio. Mudou a ordem e saiu o que era de recrutador e de modelo; o desenho IgorOS é o mesmo.

- Pôster mais baixo (62svh), para a prova aparecer na primeira tela; o rótulo virou "arraste para o WhatsApp".
- Prova logo abaixo: 5,0 no Google com 11 avaliações (número do site da Kyber em 19/11/2026, com link para as avaliações) e os 4+ anos.
- "Do que você precisa?" subiu para a 3ª posição.
- Projetos: reais primeiro (Manu's, Jordanna, Infinita, Construtora, Kounting, Gabriela, André Mei), conceitos no fim. Gabriela Camargo deixou de levar o rótulo "Cliente Kyber".
- Saíram: widget Minsait, atalhos LinkedIn, GitHub, Currículo e Modelo, linhas Função, Empresa e Stack da ficha, e o bloco "Na frente da câmera". O link para igordecastro.com.br virou "Para recrutadores".
- Pendente: medição de cliques (decisão do Igor), cartões da ABEA-GO e do ÍMPETO (faltam capa e vídeo).

O restante deste documento descreve a versão de 25/10.

## Abrir

- Arquivo final: `../../public/index.html` (a página virou a raiz do site em 09/12/2026; estilos, scripts e imagens continuam em `public/links/`, referenciados por caminho absoluto `/links/...`). O endereço antigo `/links/` redireciona para `/` pelo `public/_redirects` (Cloudflare Pages).
- Em `next dev`, abra `/links/index.html`; no export estático ou num servidor estático simples, `/links/`. O `.claude/launch.json` do worktree serve a raiz do repositório: `/public/links/` e `/reference/links/prototipos/`.
- Imagem de compartilhamento: `docs/og.html` é a fonte e `docs/render-og.cjs` gera `public/links/assets/og-image.jpg` (JPEG, cerca de 85 KB, para a prévia do WhatsApp).
- Guia do Instagram: `INSTAGRAM.md`.

## Direção

A página é a tela inicial de um sistema, o "IgorOS", com a identidade do portfólio (Space Grotesk e JetBrains Mono, neon `#52ff7d`, ciano `#35c8ff`) e o mesmo fundo em rede neural, portado sem mudar a matemática para `public/links/neural.js`.

- **Pôster de contato:** o retrato grande, com o selo "Cofundador da Kyber Tech" numa pílula escura (legível sobre a foto) e **deslize para conversar**. Arrastar até o fim abre o WhatsApp; um toque simples também abre.
- **Barra de status:** hora de Goiânia e a ilha dinâmica, que mostra a seção atual ("11 projetos no ar", "Monte seu pedido").
- **Widgets:** experiência (4+ anos), onde trabalha hoje (Minsait · Grupo Indra, sem citar projeto ou cliente, por pedido de Igor), portfólio de desenvolvedor e Kyber Tech.
- **Projetos:** carrossel com o cartão do centro em destaque, filtro Todos/Reais/Conceitos e player em folha que sobe do rodapé (arrastar para baixo ou "voltar" fecha).
- **Do que você precisa?:** marque um ou mais serviços e a mensagem do WhatsApp já sai pronta.
- **Atalhos:** redes, currículo, ferramentas grátis, portfólio de modelo e salvar contato como ícones de app.
- **IgorOS:** a ficha técnica no estilo da tela de Ajustes, com "Mais informações".
- **Dock:** o WhatsApp sempre a um toque, mais Projetos e Enviar.

Ícones: Boxicons (MIT), só onde ajudam a reconhecer algo; sprite no topo do `index.html`, licença em `assets/boxicons-LICENSE.txt`. Movimento: entrada curta dos widgets, brilho do "deslize" quatro vezes, troca de fotos só enquanto o widget aparece. `prefers-reduced-motion` mostra tudo pronto e deixa o fundo neural parado. Sem JavaScript, todo o conteúdo e todos os links continuam no HTML: os cartões levam direto ao site do projeto.

## Arquivos de implementação

| Arquivo | Responsabilidade |
| --- | --- |
| `public/links/index.html` | Conteúdo, links, metadados, sprite de ícones e o player |
| `public/links/styles.css` | Tokens, layout mobile-first, componentes, estados e movimento |
| `public/links/app.js` | WhatsApp, deslize, ilha, carrossel e filtro, serviços, fotos, player, compartilhar e hora |
| `public/links/neural.js` | Fundo neural do portfólio em script clássico (`window.mountNeural`) |
| `public/links/assets/fonts/` | JetBrains Mono e Space Grotesk (subconjunto latino, OFL em `OFL.txt`) |
| `public/links/assets/projects/` | Capas dos projetos. **O portfólio principal também usa essas imagens**: não renomeie nem apague |
| `public/links/assets/igor-poster.webp` | Retrato vertical do pôster (720×960) |
| `public/links/assets/igor-de-castro.vcf` | Contato para salvar, servido como arquivo estático |

HTML, CSS e JavaScript puros, sem build próprio; scripts clássicos, então a página também abre direto do arquivo. Caminhos relativos e nada de CDN.

## Projetos e vídeos

Os vídeos vêm de `https://midia.igordecastro.com.br/portfolio/<slug>/<slug>-v<n>.mp4`, no Cloudflare R2 (desde 17/12/2026; ver `reference/portfolio/MIDIA.md`). Nenhum MP4 é pedido antes do toque. Com economia de dados ligada, o vídeo não começa sozinho.

| Projeto | Etiqueta | Vídeo | Site |
| --- | --- | --- | --- |
| Lume | Conceito Kyber · Beleza | 35 s | lume-portfolio.vercel.app |
| Aura | Conceito Kyber · Joalheria | 33 s | aura-joalheria-portfolio.vercel.app |
| BRUMA | Conceito Kyber · 3D | 52 s | bruma-portfolio.vercel.app |
| Construtora Premium | Cliente Kyber · Construtora | 45 s | premiumconstrutora.com.br |
| André Mei | Site de atleta (não é cliente: feito de graça para um familiar, regra do site da Kyber) | 61 s | www.andremei.com.br |
| Manu’s Barbearia | Cliente Kyber · Barbearia | 56 s | manusbarbearia.com.br |
| Gabriela Camargo | Cliente Kyber · Fotografia | 35 s | gabrielacamargofoto.com.br |
| Infinita Saúde | Cliente Kyber · Saúde | 47 s | www.infinitafisio.com.br |
| Jordanna Santos | Cliente Kyber · Beleza | 44 s | www.jordannasantostecnica.com.br |
| Kounting Streetwear | Minha marca · Streetwear | 53 s | www.kountingstreetwear.com.br |
| Casa Umbra | Conceito Kyber · Arquitetura (site só para computador) | 48 s | casa-umbra-portfolio.vercel.app |

Encanto Gourmet ficou de fora: saiu do ar (contrato encerrado, registrado em `kyber-tech/components/content.jsx`). Didata não entrou por ser produto construído pelo Pedro.

Para incluir um projeto, copie um `<a class="card">` do carrossel e troque o `href` (site), a capa, `data-kind` (`conceito`, `cliente`, `atleta` ou `marca`), `data-name`, `data-label`, `data-video`, `data-more`, `data-stack` (itens separados por `|`) e, se precisar, `data-note` e `data-desktop-only`. O contador do widget e as bolinhas se ajustam sozinhos.

## Contatos e metadados

WhatsApp confirmado por Igor: **5562983008852**, com o nono dígito. A constante está em `app.js`; os `href` estáticos e o `.vcf` repetem o número para funcionar sem JavaScript. Se ele mudar, troque nos três lugares.

O status "Disponível" é texto fixo na ilha do `index.html`: troque ou apague quando a agenda fechar. Canonical e Open Graph apontam para `https://igordecastro.com.br/links/`. Sem pixel, cookies, formulário ou analytics; `data-link` marca os destinos e o objeto `UTM` do `app.js` acrescenta parâmetros se um dia for preciso.
