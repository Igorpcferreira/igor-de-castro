# /portfolio

## Versão atual (17/12/2026)

Uma página para dois públicos: cliente (serviços, projetos, orçamento) e recrutador (experiência, código, currículo).
Conteúdo em `data/portfolio.ts`, página em `components/portfolio/Pagina.tsx`, estilo em `components/portfolio/portfolio.css`.

## Dois idiomas (17/12/2026)

Português é o padrão, em `/portfolio/`. Inglês em `/en/portfolio/`. São duas páginas estáticas geradas pelo mesmo
`Pagina.tsx`; cada idioma tem o seu layout raiz (`app/(pt)/layout.tsx` e `app/(en)/layout.tsx`, os dois usam
`components/Raiz.tsx`) para o `<html lang>` sair certo no arquivo.

| O que muda | Onde |
| --- | --- |
| Conteúdo em português (projetos, experiência, serviços) | `data/portfolio.ts` |
| O mesmo conteúdo em inglês | `data/portfolio.en.ts` |
| Títulos, botões, rótulos e mensagens do WhatsApp, nos dois idiomas | `data/textos.ts` |

- **Mudou um texto em português, mude o inglês.** Item novo sem tradução (um `work` novo, por exemplo) não quebra:
  o build avisa `falta traduzir "<slug>"` e a página em inglês mostra o texto em português.
- **Seletor:** `components/portfolio/Idioma.tsx`, no topo. Brasil e Estados Unidos são duas pedras com uma junta; a
  do idioma da página fica acesa. No celular elas se empilham. O desenho das bandeiras mora no `public/index.html`
  (a página lê de lá, como faz com a logo) e o estilo em `public/links/abertura.css`, que as duas páginas carregam.
- O toque leva à mesma seção da outra página, sem repetir a tela de carregamento, e guarda a escolha em
  `localStorage.idioma`. Ninguém é redirecionado sozinho: quem chega em `/portfolio/` vê português.
- Cada página aponta para a outra com `hreflang` (para o Google saber que são a mesma página em dois idiomas).
- Em inglês o currículo em inglês vem primeiro. Empresa, cidade e nomes de sistemas não são traduzidos.

| Peça (`components/portfolio/`) | O que faz |
| --- | --- |
| `Palco.tsx` | Abertura: a foto de corpo inteiro com os projetos de `ORBIT` (`data/portfolio.ts`) em órbita. Rolar passa de um projeto a outro; arrastar gira. Com movimento reduzido vira uma tela parada |
| `Pedra.tsx` | O botão da casa. Duas pedras com uma junta: o texto e a ponta. Sobe com o mouse e afunda no toque. Cores: verde, noite, claro, musgo e marmore |
| `Galeria.tsx` | Todos os sites de `works`, com filtro e clipe que toca quando aparece |
| `Pedido.tsx` | Orçamento: as escolhas escrevem a mensagem no balão e o botão abre o WhatsApp |
| `Carreira.tsx`, `Testes.tsx` | A linha de experiência e os 959 testes, um ponto para cada um |
| `Trilho.tsx`, `Topbar.tsx`, `Field.tsx`, `VideoPlayer.tsx` | Barra de rolagem, topo, fundo de pontos e player |

Controles, todos no começo do CSS, em "pedras da muralha" (*castro* é fortaleza de pedra): `.pedra` é o botão, `.parede` é
o grupo de opções (filtro e orçamento, no lugar do `select`) e `.degrau` é o abrir e fechar dos serviços e das dúvidas.
Botão novo usa `Pedra`, nunca um estilo avulso.

- **Tela de carregamento**: a mesma da raiz. A página lê a marcação e a logo de `public/index.html` no build, então mudar
  lá muda aqui.
- **Sem preço**: tudo vira pedido de orçamento (pedido do Igor).
- **Projeto novo**: uma entrada em `works`, a capa 960 x 600 em `public/portfolio/projects/<slug>.webp` e o clipe em
  `public/portfolio/clipes/`. Os números de projetos se ajustam sozinhos na galeria. A abertura (`ORBIT`) fica com 5: para um entrar, outro sai.
- **Imagens opcionais**: cinco peças dos serviços e a imagem de compartilhamento, com o pedido pronto em `CODEX.md`.
- **Currículos**: `python reference/curriculo/gerar.py [caminho do Chrome]` e depois `conferir.py`, que lê o PDF como um
  robô de recrutamento e acusa texto faltando ou fora de ordem. Mudou a experiência no site, mude lá também.

---

# Protótipos de 25/10/2026 (arquivo)

**25/10/2026.** Três direções para o site principal (igordecastro.com.br), montadas para Igor escolher, como foi feito com a /links. O foco é fechar cliente sem esconder a trajetória e quem ele é. O bloco "Da ideia ao projeto" (o vídeo Remotion com o seletor Site/Sistema/Automação, que Igor chamou de joguinho) saiu; cada direção tem uma brincadeira não técnica no lugar.

## Abrir

- Painel de comparação: `prototipos/index.html`, com a troca entre celular e computador.
- O `.claude/launch.json` do worktree serve a raiz do repositório com `.claude/serve.py`, que desliga o cache do navegador: `/reference/portfolio/prototipos/`. Aberto direto como arquivo, o painel não roda os protótipos (módulos JavaScript precisam de servidor).

## Direções

| Direção | Ideia | Brincadeira |
| --- | --- | --- |
| A · IgorOS | Continuação da /links: pôster de contato, notificações como provas, projetos no estilo "Hoje" da App Store, rastreio das etapas, preço num passe da Wallet, Ajustes com a trajetória, dúvidas numa conversa e dock | Monte seu projeto: módulos que montam um site de exemplo num celular |
| B · Estúdio | Editorial e conversa: retrato em arco com figurinhas, caixa de mensagem que vai para o WhatsApp, reels que abrem em stories, destaques e barra de mensagem fixa | "Isso acontece no seu negócio?": seis cartas para arrastar e um resultado |
| C · Jornada (escolhida) | A trajetória como trilha da rede neural: pulso de luz, nós que acendem, conquistas e painel de fase no computador. Por pedido de Igor, ganhou o dock da A embaixo, no lugar do botão de WhatsApp no topo | A trilha e a fase final, que é o "Monte seu projeto" da A: tipo de negócio, módulos com a prévia no celular e prazo destravam a fase |

## Arquivos

| Arquivo | Responsabilidade |
| --- | --- |
| `prototipos/shared/content.js` | Conteúdo único das três direções |
| `prototipos/shared/kit.js` | WhatsApp, vídeo, relógio, folhas com "voltar", fundo neural e entrada dos blocos |
| `prototipos/shared/icons.js` | Sprite Boxicons (MIT) gerado a partir dos SVGs originais |
| `prototipos/shared/base.css` | Fontes, tokens e fundo neural |
| `prototipos/a-os/`, `b-estudio/`, `c-jornada/` | Uma pasta por direção |

O fundo neural vem de `../links/prototipos/shared/neural.js`, com a mesma matemática do `components/NeuralBackground.tsx`. As fotos vêm de `../links/prototipos/shared/img/` e as capas dos projetos de `public/links/assets/projects/`.

## Conteúdo e honestidade

- Trajetória e produtos: `data/content.ts`. Projetos: os mesmos 11 da /links. Desafio, solução e resultado de cada caso, processo, preço e dúvidas: site da Kyber Tech (`ecossistema-kyber/kyber-tech/components/content.jsx`).
- Conceitos (Lume, Aura, BRUMA, Casa Umbra) sempre rotulados como conceito e sem resultado de negócio. André Mei é "Site de atleta", feito para um familiar. Encanto Gourmet não entra, porque saiu do ar.
- Trabalho atual só como "Minsait · Grupo Indra", sem citar projeto ou cliente de lá.
- Preço do Site Completo (R$ 569, ou até 12x de aproximadamente R$ 47,42) e "você só paga depois de aprovar" valem para a data acima. A parcela aparece sempre junto do total.

## Implementação

A C foi implementada no site principal em 25/10/2026: `components/journey/` (página, montador, folhas, dock e ícones) e `data/journey.ts` (conteúdo). Saíram as seções antigas, o `data/content.ts` (que citava SINGRA 2 e Marinha do Brasil), o vídeo Remotion "Da ideia ao projeto" e a pasta `motion/`. Os metadados usam o domínio igordecastro.com.br e `lang="pt-BR"`; a imagem de compartilhamento sai de `docs/og.html` com `docs/render-og.cjs`. A versão em inglês ainda não existe.
