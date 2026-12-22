# Prompts para o Codex: /portfolio

Os pedidos de imagem do `/portfolio` ficam aqui. O site já funciona sem elas: cada imagem entra sozinha quando o arquivo
aparece na pasta com o nome certo (no próximo `npm run build`).

---

## Rodada 1 (17/12/2026): cinco peças dos serviços e a imagem de compartilhamento

Cole o bloco abaixo no Codex, aberto na pasta `igor-de-castro`.

---

Preciso de seis imagens para o portfólio do Igor de Castro (igordecastro.com.br/portfolio). **Não mexa em HTML, CSS, JS
nem TSX** e não apague nenhum arquivo: a página já procura os nomes abaixo e passa a usar sozinha.

### A ideia

"Castro" quer dizer fortaleza no alto do morro: muralha de pedra em fiadas. Os botões do site já são pedras dessa
muralha (duas peças com uma junta fina entre elas; veja `components/portfolio/Pedra.tsx` e a logo
`reference/abertura/logo-oficial.svg`). As cinco peças abaixo são **objetos em miniatura feitos das mesmas pedras**, um
para cada serviço, como uma coleção de peças de maquete fotografadas em estúdio.

### Material, luz e câmera (iguais nas cinco)

- **Material**: pedra escura polida, quase preta e esverdeada (`#1c251f`, com faces em `#2c3a31`), blocos de canto
  arredondado com juntas finas e regulares. Em cada peça, **um único elemento** em verde aceso `#52ff7d`, como vidro
  fosco iluminado por dentro, e um detalhe pequeno em mármore claro `#f1ece0`.
- **Luz**: estúdio, uma luz principal macia vindo do alto à esquerda, um recorte verde bem suave à direita. Textura de
  pedra de verdade, com poros e bordas gastas de leve. Nada de plástico liso nem de render genérico.
- **Câmera**: três quartos, de cima para baixo, uns 25 graus, lente longa (pouca distorção). As cinco com o mesmo ângulo
  e a mesma escala, para parecerem da mesma coleção.
- **Fundo transparente de verdade** (canal alfa), sem chão, sem sombra no chão (a página já põe a sombra), sem halo claro
  nem franja na borda. O objeto inteiro dentro do quadro, com uns 4% de folga.
- Sem texto, sem letra, sem número, sem logo de marca, sem pessoa, sem mão.

### As cinco peças

**Fora da página desde 21/12/2026 (pedido do Igor): os objetos cobriam a imagem do site. Os arquivos ficaram na pasta.**

Salve em `public/portfolio/arte/` (crie a pasta). WebP com alfa, **1000 x 1000 px**, qualidade 82, **menos de 120 KB** cada.

1. `servico-landing.webp`: **um portal.** Um arco único de pedra, em pé, com uma porta verde acesa no vão e um caminho
   curto de três degraus que leva até ela. Uma entrada só, um destino só.
2. `servico-institucional.webp`: **uma torre.** Torre baixa e larga, de quatro fiadas, com uma janela verde acesa no alto
   e uma bandeirola lisa de mármore, sem desenho. Sólida, com cara de sede.
3. `servico-loja.webp`: **uma banca.** Uma bancada de pedra com toldo de blocos alternados em pedra e mármore, e três
   pacotes simples em cima; o do meio é o verde aceso.
4. `servico-sistema.webp`: **uma muralha com engrenagem.** Um trecho de muralha aberto em corte, mostrando por dentro
   gavetas e blocos que se encaixam, ligados por um trilho verde aceso. Ordem e precisão, sem cara de placa de computador.
5. `servico-ia.webp`: **um farol.** Uma torre fina de pedra com a lanterna verde acesa no topo e quatro blocos pequenos
   flutuando em volta, se encaixando sozinhos na parede. Nada de robô, cérebro, rosto nem circuito.

### A imagem de compartilhamento

É a figura que aparece quando alguém manda o link no WhatsApp ou no LinkedIn.

Salve em `public/portfolio/arte/og-portfolio.jpg`: **1200 x 630 px**, JPG, **menos de 220 KB**.

- Fundo `#070908`, com a malha de pontinhos verdes do site bem fraca.
- À direita, o recorte pronto do Igor, `public/portfolio/igor/corpo-1500.webp`, da cintura para cima. **Use a foto como
  ela está: não redesenhe, não retoque e não gere de novo o rosto, o corpo nem a roupa.** Só posicione e recorte.
- À esquerda, "Igor de Castro" em duas linhas, em `#f1ece0`, letra pesada e condensada (Archivo, peso 800, largura 75), e
  embaixo "Sites, lojas e sistemas sob medida" em tamanho legível no celular (Archivo 600, uns 40 px), `#a5ffbe`.
- Em volta dele, dois ou três cartões com capas reais de `public/portfolio/projects/`, inclinados de leve, um deles
  passando na frente do braço. Nenhum sobre o rosto nem sobre o texto.
- Deixe 60 px livres em todas as bordas: o WhatsApp corta em quadrado pelo centro, então o rosto e o nome precisam
  aparecer também nesse corte de 630 x 630.
- O texto é composto por código (HTML ou Pillow), nunca gerado pela IA.

### Antes de entregar

- Abra cada peça sobre `#070908` e sobre `#52ff7d`: se aparecer franja clara ou escura na borda, refaça o recorte.
- Ponha as cinco lado a lado: mesma escala, mesmo ângulo, mesma luz. Se uma destoar, refaça só ela.
- Rode `npm run build` e abra `out/portfolio/index.html` por um servidor local: cada peça aparece no canto de baixo da
  imagem do serviço, em 42% da largura. Precisa ser reconhecida com 140 px de largura, que é o tamanho no celular.
- No fim, diga quantas vezes gerou cada imagem e liste os caminhos e os pesos. Não faça commit.
