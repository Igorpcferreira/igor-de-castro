# Prompts para o Codex

Todos os pedidos de imagem do site ficam aqui. O mais recente vem primeiro.

- **Rodada 2 (09/12/2026): fundo novo da tela de carregamento, "o mirante".** É o que falta.
- Rodada 1 (09/12/2026): logotipo e primeiro fundo. Feita: a logo oficial é a `codex/logo-16` (IC inclinado no selo
  verde); o fundo do rosto em malha foi trocado pela rodada 2.

---

## Rodada 2: fundo da tela de carregamento, "o mirante"

Cole o bloco abaixo no Codex, aberto na pasta `igor-de-castro`.

---

Preciso de uma imagem de fundo para a tela de carregamento do site do Igor de Castro. **Não mexa em HTML, CSS nem JS**
e não apague nenhum arquivo: o protótipo já procura os nomes abaixo e passa a usar sozinho.

### Como a tela funciona

Ao entrar no site, aparece por uns 2 segundos uma tela com esta imagem parada no fundo, a logo oficial no centro
(`reference/abertura/logo-oficial.svg`: selo verde com IC inclinado + "Igor de Castro" em branco) e, logo abaixo, a
contagem de 0 a 100% com uma barra fina. No 100%, a câmera mergulha na imagem (ela cresce, desfoca e some) e por baixo
aparece o fundo de verdade do site. Esse fundo é uma **malha regular de pontinhos de luz verde, vista de frente**, sobre
quase preto, com nuvens de brilho lentas e sinais que correm pelas linhas (veja `public/links/field.js` e rode
`python -m http.server 4181` na raiz para abrir `http://localhost:4181/`).

A imagem precisa ser a **mesma malha, vista em 3D**, para a passagem parecer uma câmera atravessando e não um corte.

### A cena: o mirante

"Castro" quer dizer fortaleza no alto do morro. A câmera está no alto, olhando um vale imenso à noite:

- **O chão é a malha de pontos de luz verde**, perfeitamente regular, em perspectiva, se estendendo até um horizonte
  distante. Ela ondula suave formando morros e vales, como um terreno feito só de pontos (sem linhas de grade, sem
  polígonos: pontos). Perto da câmera os pontos são maiores e desfocados (profundidade de campo); longe, viram poeira fina.
- **Sinais**: alguns traços de luz verde clara `#a5ffbe` correm sobre a malha, seguindo as linhas de pontos, com rastro que
  apaga. Poucos, uns 5 a 8, de tamanhos diferentes. Dão vida sem virar fogos de artifício.
- **No horizonte, bem no centro**, um brilho verde baixo e largo, como uma cidade de luz atrás do morro ou o sol de uma
  aurora verde que ainda não nasceu. É ele que fica atrás da logo e faz a logo parecer nascer dali.
- **Céu** quase preto, com uma névoa verde muito sutil perto do horizonte e alguns pontos de luz soltos, como estrelas
  que também são pontos da malha.
- Toque de assinatura (opcional, só se ficar natural): o ângulo da diagonal do I da logo (cerca de 65 graus) pode aparecer
  num feixe de luz muito sutil cruzando o céu. Se ficar forçado, deixe de fora.

### Regras

- **Cores**: só a família da página. Fundo `#070908` (as bordas e o céu do alto devem terminar exatamente nesse tom, sem
  vinheta mais clara nem mais escura), verde `#52ff7d`, verde claro `#a5ffbe`, um quase-branco `#f3f7f1` só em pontos
  minúsculos. Nada de azul, roxo, ciano ou laranja.
- **Centro limpo**: numa faixa de mais ou menos 60% da largura por 28% da altura, no meio da imagem, só o brilho do
  horizonte e pontos muito fracos. É onde ficam a logo e a contagem, e elas precisam ler bem.
- Sem texto, sem logo, sem pessoa, sem prédio, sem castelo literal, sem moldura, sem efeito de lente exagerado.
- Fotográfico e cinematográfico, nítido onde está em foco, com profundidade. Nada de aparência de banco de imagem,
  nada de "cérebro digital" ou "matrix".

### Arquivos (dois enquadramentos da mesma cena)

Salve em `public/links/assets/`:
- `abertura-pc.webp`: **2400 x 1350 px** (16:9), para o computador. Horizonte por volta de 52% da altura.
- `abertura-celular.webp`: **1080 x 1920 px** (9:16), para o celular em pé. Mesma cena reenquadrada (não é só um corte
  do 16:9): horizonte por volta de 48% da altura, mais chão de pontos embaixo, mais céu em cima.
- WebP qualidade 76 a 82, cada um com **menos de 250 KB**.

Não sobrescreva `abertura.webp` nem `abertura-original.webp` (são da rodada 1).

### Antes de entregar

- Abra `http://localhost:4181/reference/abertura/index.html?parar=1` no computador e no celular (375 x 812): a logo e o
  número têm que ler bem, e o centro da imagem não pode brigar com eles.
- Tire o `?parar=1` e veja a passagem inteira: a imagem tem que se dissolver no fundo de pontos sem parecer outra cor nem
  outra textura.
- No fim, diga quantas vezes gerou cada imagem e liste os caminhos.

---

## Rodada 1: logotipo e primeiro fundo (feita)

Cole o bloco abaixo no Codex, aberto na pasta `igor-de-castro`. São duas tarefas no mesmo pedido.

---

Preciso de imagens para o site do Igor de Castro (igordecastro.com.br): opções de logotipo e o fundo da tela de
carregamento. **Não mexa em HTML, CSS nem JS** e não apague arquivos: as páginas do protótipo já procuram os arquivos
com os nomes abaixo e passam a mostrar sozinhas.

Para ver o contexto, rode `python -m http.server 4181` na raiz do repositório e abra:
- `http://localhost:4181/reference/abertura/logos.html` (as 5 opções de logo que já existem, feitas em código)
- `http://localhost:4181/reference/abertura/index.html?parar=1` (a tela de carregamento, congelada em 62%)

Identidade: fundo quase preto `#050706`, verde `#52ff7d`, verde claro `#a5ffbe`, branco `#f3f7f1`. Fontes do site:
Space Grotesk (títulos) e JetBrains Mono (detalhes). Quem é: Igor de Castro, desenvolvedor de software e IA, cofundador
da Kyber; faz sites para empresas e consultoria de IA.

### Tarefa 1: opções de logotipo

Crie **4 direções de logotipo novas**, diferentes entre si e diferentes das 5 que já estão em `logos.html` (não repita
monograma IC reto, C de pixels, cursor piscando, I com C redondo nem o pingo do i verde). Você tem liberdade criativa.

Regras para todas:
- **Só branco e verde** (as cores acima), sobre fundo escuro. Sem degradê, sem brilho, sem efeito 3D, sem sombra.
- Um **símbolo** que funcione sozinho bem pequeno (favicon de 16 e 32 px) e a **assinatura**: símbolo + "Igor de Castro".
- Formas limpas, de preferência com cantos arredondados. Nada de chaves `{ }`, colchetes, `</>`, circuito impresso,
  cérebro, robô ou lâmpada: isso é o que todo mundo que usa IA faz.
- Pode explorar: as iniciais I, D e C; o sobrenome Castro (fortaleza no alto do morro); a ideia de sinal, rede e ponto
  de luz (o fundo do site é uma rede de pontos verdes); uma assinatura manuscrita digital; o que mais achar forte.
- Texto do nome escrito certo: "Igor de Castro". Confira letra por letra antes de salvar.

Arquivos, em `reference/abertura/codex/` (crie a pasta), para cada direção N de 1 a 4:
- `logo-N.png`: a assinatura (símbolo + nome), **2400 x 1200 px**, fundo `#050706`, logo centralizada com folga.
- `simbolo-N.png`: só o símbolo, **1024 x 1024 px**, fundo `#050706`, centralizado.
- Escreva também `reference/abertura/codex/LEIA.md` com uma linha por direção: nome curto e a ideia por trás.

### Tarefa 2: fundo da tela de carregamento

Salve **um arquivo**: `public/links/assets/abertura.webp`. Ele aparece no protótipo em `index.html?fundo=imagem&parar=1`.

A tela tem uma chuva de caracteres verdes desenhada por código **por cima** da imagem, a logo no centro e a contagem de
0 a 100% logo abaixo.

- **1600 x 1600 px** (no celular de pé corta os lados, no computador corta em cima e embaixo: o centro aparece sempre).
  WebP qualidade 75 a 82, **menos de 200 KB**.
- **Centro escuro e calmo**, numa faixa horizontal de mais ou menos 60% da largura por 30% da altura: é onde ficam a logo
  e a contagem. Nada de detalhe forte ali.
- A ideia: um rosto masculino em **malha de luz verde** (wireframe fino, linhas de contorno do rosto, pontos nos vértices),
  saindo do escuro, na **metade de cima** da imagem, com o queixo terminando antes do centro. Use as fotos
  `public/links/assets/cards/igor-recorte.webp` e `public/links/assets/igor-poster.webp` como base do formato do rosto e
  do cabelo, sem inventar traços. Expressão calma.
- Em volta, profundidade: colunas verticais de luz verde muito suaves e desfocadas, como se a chuva continuasse longe
  da câmera. Sem letras legíveis (a chuva de verdade é o código que vai por cima).
- Sem texto, sem logo, sem moldura, sem aparência de banco de imagem.

### Antes de entregar

- Abra `logos.html`: as suas logos aparecem numa seção própria no fim da página. Confira se o nome está certo e se o
  símbolo ainda se reconhece no tamanho de 32 px.
- Abra `index.html?fundo=imagem&parar=1` e confira que a logo e o número leem bem por cima do fundo.
- No fim, diga quantas vezes gerou cada imagem e liste os caminhos dos arquivos.

---

**Observação:** o fundo "rosto" do protótipo já faz um rosto de código ao vivo a partir da foto, sem imagem nenhuma.
A imagem do Codex é a alternativa parada e mais pictórica; dá para comparar as duas no painel do protótipo.
