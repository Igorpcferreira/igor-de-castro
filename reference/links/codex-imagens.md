# Prompt para o Codex: imagens do cartão "Consultoria de IA" da /links

Cole o bloco abaixo no Codex, aberto na pasta `igor-de-castro`.

---

Preciso de duas imagens para o segundo cartão da página `public/links/` (o de "Consultoria de IA"). A página já está pronta e
já procura esses dois arquivos: basta salvá-los com os nomes exatos abaixo. Não mexa em HTML, CSS nem JS.

Contexto visual: abra `public/links/index.html` num servidor estático (`python -m http.server 4180 --directory public`, depois
`http://localhost:4180/links/`). Fundo quase preto `#070908`, verde neon `#52ff7d`, verde claro `#a5ffbe`, marfim `#ece6d8`.
O cartão tem proporção 40:21 no computador e 16:11 no celular, cantos arredondados. O texto fica na metade esquerda
("KYBER TECH", "CONSULTORIA DE", um "IA" grande e uma etiqueta); a pessoa fica na metade direita.

## 1. Recorte da foto: `public/links/assets/cards/igor-recorte.webp`

- Fonte: a foto de perfil, de terno bege e gravata. Se existir uma versão original em alta, use ela; senão, parta de
  `public/links/assets/igor-poster.webp` (720x960) e faça upscale com cuidado, sem inventar traços do rosto.
- **Só o busto:** cabeça, pescoço, ombros e o começo do peito (até mais ou menos a altura do nó da gravata ou um pouco
  abaixo). Nada da cintura, dos braços inteiros ou do corpo para baixo: a imagem termina no peito, com um corte reto e
  horizontal na borda de baixo.
- **Fundo removido por completo:** WebP com transparência (alfa). Nada do fundo original (flores, folhas, parede, luz),
  nem um pedaço atrás do cabelo ou entre o pescoço e os ombros. Cabelo com borda limpa, sem halo branco nem contorno duro.
- Enquadramento: o rosto ocupa boa parte da imagem, como uma foto de perfil; o busto encosta na borda de baixo e sobra um
  pouco de folga acima da cabeça. Formato quase quadrado, cerca de 1000x1100 px.
- Pode ajustar levemente cor e luz para combinar com um fundo escuro esverdeado (uma luz de borda verde suave do lado
  esquerdo cai bem). Não mude o rosto, a roupa nem o corpo.
- Peso alvo: menos de 250 KB.
- Confira antes de entregar: abra o arquivo sobre um fundo preto e sobre um fundo branco. Não pode aparecer nenhum resto do
  fundo original nem nada abaixo do peito.

## 2. Fundo de IA: `public/links/assets/cards/ia-fundo.webp`

- 1600x900 px (a página corta para 40:21 ou 16:11, então nada importante perto das bordas de cima e de baixo).
- Abstrato, sem texto, sem logo, sem pessoa, sem robô, sem cérebro de clip-art. Ideia: uma rede neural ou um campo de
  dados em profundidade, linhas finas e pontos de luz, com brilho verde `#52ff7d` concentrado no **terço direito**, logo
  atrás de onde fica a pessoa, como uma aura. Toques de marfim `#ece6d8` são bem-vindos.
- Metade esquerda escura e calma (fica embaixo do texto), sem ruído forte.
- Acabamento de alta qualidade, nítido, com profundidade de campo (primeiro plano levemente desfocado). Nada de aparência
  de banco de imagem.
- Peso alvo: menos de 200 KB (WebP qualidade 80 a 85).

## Conferir

1. Recarregue `http://localhost:4180/links/`: o retrato com máscara deve sumir e entrar o recorte (a página troca sozinha
   quando `igor-recorte.webp` existe), com o fundo atrás.
2. Veja no computador e no celular (375 px de largura). O "IA" e a etiqueta precisam continuar legíveis.
3. Se o recorte ficar grande ou pequeno demais no cartão, me diga o tamanho; o ajuste é no CSS
   (`.card .ia-person.has-cutout` em `public/links/styles.css`).

---

# Rodada 2: novo fundo do cartão de IA (09/12/2026)

Cole o bloco abaixo no Codex, aberto na pasta `igor-de-castro`.

---

Preciso de **duas opções** de fundo para o cartão "Consultoria de IA" da `public/links/`. O fundo atual
(`public/links/assets/cards/ia-fundo.webp`) é uma rede neural verde, e a página inteira já tem uma rede neural animada
atrás dos cartões: o novo fundo precisa ser **outra coisa**, para os dois não se confundirem. Não mexa em HTML, CSS nem JS
e não apague o `ia-fundo.webp` atual.

Como o cartão é usado: imagem **parada** (sem animação), 40:21 no computador e 16:11 no celular, cantos arredondados.
Na metade esquerda fica o texto em marfim e verde ("KYBER TECH", "CONSULTORIA DE", um "IA" grande e uma etiqueta). Na
metade direita entra por cima o recorte do Igor, só o busto (cabeça e ombros), com a cabeça mais ou menos em 70% da
largura e 30% da altura. Paleta da marca: quase preto `#070908`, marfim `#ece6d8`, verde neon `#52ff7d`, verde claro
`#a5ffbe`. A identidade se chama "mármore e sinal": pedra clara e uma luz verde de sinal.

Regras para as duas: 1600x900 px, WebP qualidade 85, menos de 250 KB. Sem texto, sem letra falsa, sem logo, sem pessoa,
sem robô, sem cérebro, sem circuito impresso, sem rede de pontos e linhas. Metade esquerda escura e calma (o texto precisa
ler bem). O ponto mais interessante da imagem fica atrás de onde vai a cabeça. Acabamento de foto de estúdio ou render
fotorrealista de alta qualidade, nítido, com profundidade. Nada de aparência de banco de imagem.

## Opção A: `public/links/assets/cards/ia-fundo-marmore.webp`

Uma parede ou laje de **mármore preto polido**, fotografada de perto e levemente de lado, com **veios que brilham em verde
neon** como se a luz corresse por dentro da pedra (o "sinal" passando pelo "mármore"). Os veios são poucos, finos e
elegantes, mais densos e brilhantes no terço direito e quase ausentes na esquerda. Um ou dois veios em marfim, sem brilho,
para dar o tom da pedra. Reflexo suave do brilho na superfície polida. Luz baixa, dramática, de joalheria.

## Opção B: `public/links/assets/cards/ia-fundo-halo.webp`

Um estúdio escuro, quase preto, com um **anel fino de luz verde** (um halo grande, perfeitamente circular, como um tubo de
neon fino ou uma fresta de luz) atrás de onde fica a cabeça, no terço direito. O anel ilumina de leve uma névoa fina no ar
e deixa um reflexo no chão escuro e polido embaixo. Uma segunda luz, marfim e bem fraca, vinda de cima, dá volume ao
ambiente. Minimalista, como uma apresentação de produto: quem estiver na frente do anel fica emoldurado pela luz.

## Conferir

Com o servidor da /links rodando (`python -m http.server 4180 --directory public`):

- `http://localhost:4180/links/?fundo=marmore`
- `http://localhost:4180/links/?fundo=halo`

Veja no computador e no celular (375 px). O "IA" e a etiqueta precisam continuar legíveis, e o halo da opção B tem que
ficar atrás da cabeça, não cortado pelo canto do cartão.

---

# Rodada 3: cérebro de luz no fundo do cartão de IA (09/12/2026)

Cole o bloco abaixo no Codex, aberto na pasta `igor-de-castro`.

---

Preciso de **duas versões** de um fundo para o cartão "Consultoria de IA" da `public/links/`. Não mexa em HTML, CSS nem JS
e não apague nenhum arquivo de `public/links/assets/cards/`.

**Referência obrigatória, abra antes de gerar:**
`C:\Users\user\Documents\AAA_PROGRAMMING\ecossistema-kyber\kyber-tech\public\assets\hero-ia.webp`. É a hero da página de IA
da Kyber: um cérebro desenhado em luz azul, translúcido, com os giros e sulcos bem definidos, linhas finas de energia
correndo por dentro, pontos de luz e duas órbitas finas em volta, como um holograma. Quero **esse mesmo cérebro, com essa
mesma qualidade e esse mesmo jeito de holograma**, mas em **verde** e sobre fundo **escuro**. Não copie a estátua nem a mão:
aqui só o cérebro.

**Como o cartão usa a imagem:** fundo parado, sem animação, cortado em 40:21 no computador e 16:11 no celular, cantos
arredondados. Na metade esquerda fica o texto ("KYBER TECH", "CONSULTORIA DE", um "IA" enorme em marfim e verde e uma
etiqueta). Na metade direita entra por cima o recorte do Igor de camiseta azul-marinho, só o busto: a cabeça fica por volta
de 72% da largura, entre 10% e 55% da altura, e os ombros encostam na borda de baixo, ocupando de 50% a 98% da largura.

**Paleta:** fundo quase preto `#070908` com um leve tom de verde, cérebro em verde neon `#52ff7d` com miolo e pontos mais
claros `#a5ffbe`, toques mínimos de marfim `#ece6d8` nos pontos mais quentes. Nada de azul, roxo ou ciano.

## Prompt da imagem (use em inglês no gerador)

```
Ultra-detailed holographic human brain made entirely of glowing green light, floating in a pitch-black studio void.
The brain is anatomically accurate in shape, seen in a three-quarter side view, with crisp, well-defined gyri and sulci
traced by luminous neon-green lines (#52ff7d), a translucent glassy volume, and a brighter mint-white core glow
(#a5ffbe) inside. Thin filaments of energy and tiny bright synapse sparks run along the folds, like data flowing through
neural pathways. Two ultra-thin orbital rings of light circle the brain at different tilts, each with two or three small
glowing nodes, like electrons. Soft volumetric green glow and faint atmospheric haze around the brain, very subtle green
bokeh particles in the far background, a few warm ivory specks (#ece6d8) at the hottest points. Background is almost
black (#070908) with a slight green tint, fading to pure black on the left. Premium, cinematic, high-end tech keynote
aesthetic, sharp focus on the brain, shallow depth of field, photorealistic 3D render, 8k detail.
No text, no letters, no logos, no people, no hands, no statue, no circuit board, no dot-and-line network, no blue or purple.
```

## Versão A: `public/links/assets/cards/ia-fundo-cerebro.webp` (cérebro atrás da cabeça)

Cérebro **grande**, com o centro em cerca de 70% da largura e 36% da altura, largura de uns 42% da imagem. A cabeça do Igor
vai ficar na frente do miolo, então o cérebro precisa ser maior que a cabeça para os lobos e as órbitas aparecerem em volta
dela, como uma aura: o topo do cérebro acima da cabeça, os lobos saindo dos dois lados e as órbitas cruzando atrás dos ombros.
Acrescente ao prompt: `The brain is large and placed on the right side, centered at about 70% of the width and 36% of the
height, occupying roughly 42% of the image width.`

## Versão B: `public/links/assets/cards/ia-fundo-cerebro-lado.webp` (cérebro ao lado da cabeça)

Cérebro um pouco menor, inteiro e livre, entre o texto e o rosto: centro em cerca de 55% da largura e 32% da altura, largura
de uns 26% da imagem, levemente inclinado na direção do rosto, como se fosse um pensamento saindo da cabeça. A órbita da
direita pode passar por trás de onde fica a cabeça.
Acrescente ao prompt: `The brain is medium-sized, centered at about 55% of the width and 32% of the height, occupying
roughly 26% of the image width, slightly tilted toward the right.`

## Regras para as duas

- 1600x900 px, WebP qualidade 85, menos de 250 KB.
- Metade esquerda (até uns 45% da largura) escura e limpa: o texto fica ali e precisa ler bem. O brilho do cérebro pode
  vazar um pouco, mas sem pontos fortes atrás do texto.
- Nada importante a menos de 8% das bordas de cima e de baixo (o celular corta mais).
- Gere duas tentativas de cada e fique com a que tiver o cérebro mais nítido e mais parecido com o da Kyber.

## Conferir

Com o servidor da /links rodando (`python -m http.server 4180 --directory public`):

- `http://localhost:4180/links/?fundo=cerebro`
- `http://localhost:4180/links/?fundo=cerebro-lado`

Veja no computador e no celular (375 px): o cérebro tem que aparecer em volta da cabeça (A) ou ao lado dela (B), sem ficar
escondido atrás do rosto, e o "IA" e a etiqueta precisam continuar legíveis.
