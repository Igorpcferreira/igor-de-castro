# Onde os vídeos do portfólio vão morar

Escrito em 17/12/2026. **Executado no mesmo dia:** R2 ativado, balde `igor-midia`
criado, 11 vídeos enviados e `midia.igordecastro.com.br` ligado. O teste completo passou nos 11, em cinco rodadas, e o
vídeo tocou e pulou para o meio no Chrome e no WebKit (motor do iPhone). Logo depois de ligar o endereço, 4 vídeos
deram 403 por alguns minutos e voltaram sozinhos: endereço novo, espere e repita o teste antes de publicar.

O texto abaixo é o plano original. Vídeo novo: passos 4 e 6.

## Resposta curta

**Recomendo o Cloudflare R2, com o endereço `midia.igordecastro.com.br`.** Custo esperado: **R$ 0 por mês**.

- **R2** é um balde de arquivos na internet. Você guarda o vídeo lá e a Cloudflare entrega.
- O endereço fica no **seu** domínio, que já está na Cloudflare. O da Kyber não está.
- O site da Kyber continua como está: nada muda nela e nada é apagado da VPS.

Pense num depósito. Hoje quem pede um vídeo seu bate na porta da Kyber. Depois, bate na porta da Cloudflare.

```text
Hoje:    portfólio --pede o vídeo--> media.somoskyber.com.br (VPS da Kyber)
Depois:  portfólio --pede o vídeo--> midia.igordecastro.com.br (R2, na Cloudflare)
         site da Kyber --pede o vídeo--> media.somoskyber.com.br (VPS, igual a hoje)
```

## O que eu achei

- **Originais:** `ecossistema-kyber/vps/midias/portfolio-v2/masters/`. Esses não sobem.
- **Prontos para subir:** `ecossistema-kyber/vps/midias/dist/`. Os 11 somam 114 MB. Baixei os 11 do ar e são
  idênticos aos desta pasta.
- **A Kyber usa os mesmos endereços.** O site dela (`kyber-tech/components/content.jsx`) toca 9 dos seus 11 vídeos,
  todos menos Compressify e QR Code Studio. Por isso nada pode sair da VPS.
- **O peso na VPS hoje é pequeno por visita:** o vídeo só é pedido no toque, e tem de 8 a 13 MB. Não medi quantas
  pessoas assistem nem a folga de banda da VPS.
- **O que a mudança tira da VPS:** quem assiste pelo seu portfólio. Quem assiste pelo site da Kyber continua nela.

## As saídas comparadas

**Pedido por faixa** é o navegador pedir só um pedaço do vídeo, como abrir um livro na página 50. O servidor que
sabe fazer isso responde **206**. O que não sabe responde **200** e manda o arquivo inteiro. O Safari, navegador do
iPhone, precisa do 206 para tocar vídeo, segundo a própria Cloudflare.

| | R2 em `midia.igordecastro.com.br` | R2 em `media.somoskyber.com.br` | Pages só de mídia |
|---|---|---|---|
| Pedido por faixa | Sim, é para isso | Sim | **Não** no endereço `pages.dev` |
| Tamanho por arquivo | 5 TiB | 5 TiB | 25 MiB (o maior seu tem 13 MB) |
| Custo | R$ 0 até a cota | R$ 0 até a cota | R$ 0, sem limite de pedidos |
| Pede contratação | Sim, tela de assinatura do R2 | Sim | Não |
| Domínio | Já está na Cloudflare | **Precisa mudar o DNS da Kyber** | Já está |
| Mexe na Kyber | Não | Sim, inclusive no e-mail | Não |
| Troca no código | 1 linha | Nenhuma | 1 linha |

**Por que não manter `media.somoskyber.com.br`.** DNS é a lista telefônica do domínio. O R2 só aceita um domínio cuja
lista esteja na mesma conta da Cloudflare. A da Kyber está no Registro.br. Seria preciso mudar a lista inteira, com
site (Vercel) e e-mail (Hostinger) juntos. Um erro ali derruba o e-mail da empresa. Emprestar só um pedaço da lista
existe, mas só nos planos pagos Business e Enterprise.

**Por que não o Pages.** Medi os 6 vídeos dos sites de marca, que já saem de `pages.dev`: todos responderam 200, com
o arquivo inteiro. No seu domínio, o cache da Cloudflare corrige isso: pedi um pedaço de um PDF e de uma imagem do
site e voltou 206. Então o Pages com `midia.igordecastro.com.br` é o **plano B**, se você não quiser assinar o R2.
Não é a primeira escolha porque a documentação do Pages promete 200, não 206.

## Custo

| Cota grátis do R2 por mês | Seu uso |
|---|---|
| 10 GB guardados | 0,11 GB, cerca de 1% |
| 10 milhões de leituras | Cada vídeo aberto gasta algumas. A 20 por abertura (chute alto meu), dá 500 mil aberturas |
| 1 milhão de envios e listagens | 11 envios, uma vez |
| Saída de dados | Sempre grátis, sem cota |

Se passar da cota: US$ 0,015 por GB guardado (US$ 0,0185 a partir de 15/03/2027, segundo o aviso no painel), US$ 0,36 por milhão de leituras e US$ 4,50 por milhão de envios.

**Cartão:** o R2 exige passar por uma tela de assinatura, mesmo para usar só a parte grátis. A documentação não diz
com todas as letras se o cartão é obrigatório ali. Conte que sim e confirme na tela antes de aceitar.

## Riscos

| Risco | O que fazer |
|---|---|
| Publicar a troca antes de o balde funcionar deixa os 11 vídeos sem tocar | O teste do passo 6 tem de passar antes do passo 7 |
| Cobrança por uso fora do normal | Ativar o aviso de gasto no painel. Não confirmei se existe uma trava que corta sozinha |
| A chave usada nos sites de marca pode não ter acesso ao R2 | Conferir no passo 2. Não testei |
| Trocar um vídeo mantendo o nome: quem já viu continua vendo o velho por até 1 ano | Vídeo novo, nome novo (`-v3`, `-v4`), como já é hoje |
| Vídeo novo precisa ir a dois lugares, VPS e R2 | Só vale para os 9 que a Kyber também mostra |
| Deu errado depois de publicar | Voltar a linha do `VIDEO` e publicar. A VPS continua com tudo |

## Passo a passo

Rode no PowerShell, na pasta `igor-de-castro`. `wrangler` é o programa de linha de comando da Cloudflare.

**1. Você, no painel:** Cloudflare → R2 → concluir a assinatura. Use a mesma conta do `igordecastro.com.br`.

**2. Você, no painel:** Meu perfil → API Tokens → editar o token que já está no Windows (`CLOUDFLARE_API_TOKEN`) e
incluir `Workers R2 Storage: Edit`. Não cole o token no chat nem em arquivo. Este comando mostra se deu certo:

```powershell
npx -y wrangler@4 r2 bucket list
```

**3. Criar o balde:**

```powershell
npx -y wrangler@4 r2 bucket create igor-midia
```

**4. Enviar os 11.** O cabeçalho de cache vai junto com cada arquivo: ele diz ao navegador para guardar o vídeo por
1 ano, igual a hoje. Não precisa mexer em `public/_headers`, que só vale para o site.

```powershell
'abea-go-v2','andre-mei-v2','aura-v2','bruma-v2','compressify-v3','dr-joao-pedro-v2','gabriela-camargo-v3','kounting-streetwear-v2','lume-v2','manus-barbearia-v2','qr-code-studio-v3' | ForEach-Object { $slug = $_ -replace '-v\d+$',''; npx -y wrangler@4 r2 object put "igor-midia/portfolio/$slug/$_.mp4" --file "..\ecossistema-kyber\vps\midias\dist\$_.mp4" --content-type "video/mp4" --cache-control "public, max-age=31536000, immutable" --remote }
```

**5. Ligar o endereço (mexe no DNS).** No painel: R2 → `igor-midia` → Settings → Custom Domains → adicionar
`midia.igordecastro.com.br`. O nome está livre hoje. Não ligue o endereço `r2.dev`: ele é só para teste e tem limite
de velocidade.

**6. Testar antes de trocar.** Confere os 11: resposta, tamanho, cache, pedido por faixa no começo e no meio, e se o
conteúdo é idêntico ao original. Só siga se terminar com "Os 11 estão certos".

```powershell
node reference/portfolio/midia/conferir.mjs https://midia.igordecastro.com.br/portfolio/ --completo
```

**7. Trocar a linha em `data/portfolio.ts`:**

```diff
-const VIDEO = "https://media.somoskyber.com.br/portfolio/";
+const VIDEO = "https://midia.igordecastro.com.br/portfolio/";
```

No mesmo arquivo, o comentário acima de `work` diz "mídia da Kyber": trocar por "mídia no R2". Atualizar também a
frase sobre a VPS em `reference/links/README.md`. `data/journey.ts` fica como está: é da Jornada, que está arquivada.

**8. Conferir e publicar.** Rodar `npm run build`, abrir o portfólio e tocar um vídeo, de preferência também num
iPhone. Commit e push na `main` só com o seu "pode", porque o push já publica.

**Para voltar atrás:** desfaça a linha do passo 7 e publique.

## À parte: os vídeos dos sites de marca no iPhone

Os 6 vídeos que saem de `pages.dev` respondem 200, sem pedido por faixa. **Podem não tocar no iPhone.** Não testei
num aparelho. Se falhar, a saída é pôr os 6 no mesmo balde: são mais 45 MB, dentro da cota.

## O que foi conferido

Em 17/12/2026, o teste rodou no endereço atual e os 11 passaram, com conteúdo idêntico ao original. Rodou também num
servidor local que não sabe entregar pedaços, e acusou a falha como devia. No R2 ainda não rodou, porque o balde não
existe.

Documentação oficial lida no mesmo dia:
[preço do R2](https://developers.cloudflare.com/r2/pricing/),
[começar no R2](https://developers.cloudflare.com/r2/get-started/),
[domínio no R2](https://developers.cloudflare.com/r2/buckets/public-buckets/),
[limites do R2](https://developers.cloudflare.com/r2/platform/limits/),
[comandos do R2](https://developers.cloudflare.com/workers/wrangler/commands/r2/),
[limites do Pages](https://developers.cloudflare.com/pages/platform/limits/),
[entrega do Pages](https://developers.cloudflare.com/pages/configuration/serving-pages/),
[Safari e o 206](https://developers.cloudflare.com/workers/static-assets/billing-and-limitations/),
[DNS parcial](https://developers.cloudflare.com/dns/zone-setups/partial-setup/).

## Igor, posso executar?

O seu "pode" libera os passos 3 a 7: criar o balde, enviar os 11, ligar o endereço, testar e trocar a linha. Os
passos 1 e 2 são seus. Para o commit e o push do passo 8 eu pergunto de novo.
