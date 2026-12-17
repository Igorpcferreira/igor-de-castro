// Confere os 11 vídeos do portfólio do jeito que o navegador pede. Só lê: não envia nem muda nada.
//
//   node reference/portfolio/midia/conferir.mjs                      endereço que está em data/portfolio.ts
//   node reference/portfolio/midia/conferir.mjs https://host/portfolio/   outro endereço (testar antes da troca)
//   node reference/portfolio/midia/conferir.mjs <endereço> --completo     baixa tudo (114 MB) e compara o SHA-256
//
// Em cada vídeo: tipo video/mp4, tamanho certo, cache de 1 ano e pedido por faixa (206) no começo e no meio.
// Trocou a versão de um vídeo em data/portfolio.ts? Atualize a lista abaixo.
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";

// [caminho, bytes, SHA-256], tirado de ecossistema-kyber/vps/midias/dist em 17/12/2026.
const VIDEOS = [
  ["abea-go/abea-go-v2.mp4", 13168145, "256af66f1b7d7b99aa76b76c7627849a624a7f029445c222e7a52b1ce1be1366"],
  ["andre-mei/andre-mei-v2.mp4", 12345565, "ddfd4402fed76f2b4722a39e52774e248a5bd69627d84097ceae5573be74dae7"],
  ["aura/aura-v2.mp4", 8199867, "c055b67a0a7c2a571644386d4d547f583ea831ce1dc9e703ee93655ed98b7a99"],
  ["bruma/bruma-v2.mp4", 10783093, "b64f53410f947dad32679edb83ae04ac564c4987200bef009504a4a18fd60081"],
  ["compressify/compressify-v3.mp4", 9845369, "c5eea3b42e5226e445015afb50b148696a8f4adc18bfd79f1baafe6c282cb040"],
  ["dr-joao-pedro/dr-joao-pedro-v2.mp4", 9909401, "dbd35dd9b0174b3b7af5d6f075a80ae4caa77abfb50a839d1e1a4c4593c4df23"],
  ["gabriela-camargo/gabriela-camargo-v3.mp4", 9301956, "0428299518fef6b5d799aac445543169cdfda0b802368d52d950dcf9f9fb2c2e"],
  ["kounting-streetwear/kounting-streetwear-v2.mp4", 8441993, "3dffbe1f1fee27511a53f8c73d7ca2574a93fca5fc8109b1a76fac476c31103c"],
  ["lume/lume-v2.mp4", 8041641, "1f8d5d21a149c4c1bbac6f618ae8619782d5400fe55f3d4905f87f61debce5f3"],
  ["manus-barbearia/manus-barbearia-v2.mp4", 10671549, "3601effda30cd0ac71064e2cc4e35fab27d50c8c190bdac2d3b58384011c63eb"],
  ["qr-code-studio/qr-code-studio-v3.mp4", 12840378, "c2c640be1a48009401a08c826951594aa325663cad1c25acf7d3bc9f12352ce8"],
];

const args = process.argv.slice(2);
const completo = args.includes("--completo");
const fonte = readFileSync(new URL("../../../data/portfolio.ts", import.meta.url), "utf8");
const base = (args.find((a) => !a.startsWith("--")) ?? fonte.match(/const VIDEO = "([^"]+)"/)[1]).replace(/\/*$/, "/");

async function pedaco(url, inicio, tamanho) {
  const fim = inicio + 99;
  const r = await fetch(url, { headers: { Range: `bytes=${inicio}-${fim}` }, signal: AbortSignal.timeout(30000) });
  const erros = [];
  if (r.status !== 206) {
    await r.body?.cancel();
    return { r, erros: [`faixa ${inicio}: veio ${r.status}, esperado 206`] };
  }
  const bytes = (await r.arrayBuffer()).byteLength;
  const faixa = r.headers.get("content-range");
  if (bytes !== 100) erros.push(`faixa ${inicio}: vieram ${bytes} bytes, esperado 100`);
  if (faixa !== `bytes ${inicio}-${fim}/${tamanho}`) erros.push(`faixa ${inicio}: content-range "${faixa}", tamanho esperado ${tamanho}`);
  return { r, erros };
}

async function conferir([caminho, tamanho, sha]) {
  const url = base + caminho;
  try {
    const comeco = await pedaco(url, 0, tamanho);
    const meio = await pedaco(url, Math.floor(tamanho / 2), tamanho);
    const erros = [...comeco.erros, ...meio.erros];
    const tipo = comeco.r.headers.get("content-type") ?? "ausente";
    const cache = comeco.r.headers.get("cache-control") ?? "ausente";
    if (!tipo.startsWith("video/mp4")) erros.push(`tipo: ${tipo}`);
    if (!cache.includes("max-age=31536000")) erros.push(`cache: ${cache}`);
    if (completo && !erros.length) {
      const r = await fetch(url, { signal: AbortSignal.timeout(300000) });
      const corpo = Buffer.from(await r.arrayBuffer());
      if (r.status !== 200) erros.push(`pedido inteiro: veio ${r.status}, esperado 200`);
      if (createHash("sha256").update(corpo).digest("hex") !== sha) erros.push("conteúdo diferente do original");
    }
    return erros;
  } catch (e) {
    return [`sem resposta: ${e.cause?.code ?? e.message}`];
  }
}

console.log(`Conferindo ${VIDEOS.length} vídeos em ${base}${completo ? " (baixando tudo)" : ""}`);
let falhas = 0;
for (const video of VIDEOS) {
  const erros = await conferir(video);
  if (erros.length) falhas++;
  console.log(`${erros.length ? "FALHA" : "ok   "} ${video[0]}${erros.map((e) => `\n        ${e}`).join("")}`);
}
console.log(falhas ? `${falhas} de ${VIDEOS.length} com problema.` : `Os ${VIDEOS.length} estão certos.`);
process.exitCode = falhas ? 1 : 0;
