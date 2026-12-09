# Estudo: sair da Vercel para a Cloudflare

Escrito em 09/12/2026. Medições feitas no mesmo dia, de Goiânia.

## O que a medição mostrou

A lentidão da página de links **não vinha da Vercel**.

| O quê | Medido | Leitura |
|---|---|---|
| Resposta do servidor (TTFB) | 250 a 350 ms, servido de `gru1` (São Paulo) | Normal. A página do Matheus Garcez, também na Vercel, deu 200 ms. |
| Peso da página | uns 200 KB na primeira tela | Leve. |
| Fundo de pontos (`field.js`) | uns 3.300 pontos desenhados um a um, 50 ms por quadro, 30 quadros por segundo num PC | **Era isto.** No celular, pior. |
| Redirecionamento `igordecastro.com.br` → `www` | uma ida e volta a mais (uns 200 ms) | Custo pequeno, mas evitável. |
| Cache dos arquivos | `max-age=0`: toda visita reconfirma cada imagem | Custo em toda volta à página. |

O que já foi corrigido no código:

- `public/links/field.js` desenha o fundo em WebGL (placa de vídeo), num comando por quadro. Depois da troca: nenhum
  quadro travado, e o fundo passou de 25 para até 60 quadros por segundo. Sem WebGL, o desenho antigo continua como
  reserva.
- `vercel.json` (Vercel) e `public/_headers` (Cloudflare) passam a guardar imagens e fontes em cache por 7 dias.

## Vale migrar mesmo assim?

Vale, por motivos que não são velocidade:

1. **Uso comercial.** O plano Hobby da Vercel é para uso pessoal e não comercial, e esta página vende serviço (sites e
   consultoria de IA). *Conferir o texto atual dos termos da Vercel antes de decidir; não confirmei hoje.*
2. **Tráfego.** No Hobby há franquia mensal de banda. Na Cloudflare, arquivo estático não conta no limite do plano
   grátis (*conferir na página de preços atual*). Um post que viralize não derruba nem gera cobrança.
3. **Domínio sem `www` como principal**, sem o redirecionamento extra, e o cache controlado pelo `_headers`.

O site já é 100% estático (`output: "export"` gera a pasta `out/`), então ele roda na Cloudflare sem nenhuma mudança
de código.

## O que já está pronto no repositório

- `public/_redirects`: `/links` e `/links/` levam para `/` (301), igual ao `vercel.json`.
- `public/_headers`: cache de `/_next/static/*` (1 ano, arquivos com hash) e de imagens e fontes (7 dias).

## Passo a passo (você faz as partes de conta e DNS)

1. Criar a conta na Cloudflare (grátis).
2. **Workers & Pages → Create → Pages → Connect to Git** e escolher este repositório, branch `main`.
   - Build command: `npm run build`
   - Output directory: `out`
   - Variável `NODE_VERSION` = `24` (a versão usada localmente hoje é a 24.5).
3. Conferir o endereço provisório `*.pages.dev`: página de links na raiz, `/portfolio/`, `/modelo/` e o redirecionamento
   de `/links/`.
4. Adicionar o domínio `igordecastro.com.br` na Cloudflare. Ela lista os registros atuais e mostra dois nameservers.
   Hoje o DNS está na Vercel (`ns1.vercel-dns.com`, `ns2.vercel-dns.com`), sem e-mail (nenhum MX nem TXT), então não há
   nada além do site para quebrar.
5. No **Registro.br**, trocar os nameservers pelos dois da Cloudflare. A troca leva de minutos a algumas horas.
6. Em Pages → Custom domains, ligar `igordecastro.com.br` (principal) e `www.igordecastro.com.br`, e criar a regra de
   redirecionamento de `www` para sem `www`.
7. Quando tudo estiver respondendo pela Cloudflare: atualizar `SITE_URL` em `data/portfolio.ts` e as URLs de
   `public/index.html` para o endereço sem `www`, apagar o `vercel.json` (lição do toolkit: arquivo de plataforma que não
   se usa engana quem chega) e desligar o projeto na Vercel.

## Riscos

- Durante a troca de nameservers, parte das pessoas ainda cai na Vercel. Por isso a Vercel só sai do ar no passo 7.
- A Cloudflare tem limite de 25 MiB por arquivo e de 20 mil arquivos por site. O maior arquivo daqui é o PDF do currículo,
  bem abaixo disso.

## Migração feita em 09/12/2026

- Projeto Pages `igor-de-castro`, publicado pelo workflow `.github/workflows/deploy-cloudflare.yml` a cada push no `main`.
- Domínio registrado na Hostinger; nameservers trocados para `jim.ns.cloudflare.com` e `sonia.ns.cloudflare.com`. O registro do `.br` atualizou em cerca de 4 minutos.
- Raiz e `www` servem o site direto (sem redirecionamento entre eles).
- Armadilha: entre a ativação da zona e a emissão do certificado o site ficou alguns minutos com erro de HTTPS. O `www` ficou travado em validação até um PATCH no domínio do Pages (`/pages/projects/<p>/domains/<nome>`) forçar nova tentativa.
- `vercel.json` apagado. Falta desligar o projeto na Vercel.
