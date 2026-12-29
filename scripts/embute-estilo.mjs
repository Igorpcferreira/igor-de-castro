// Depois do build (postbuild): põe o CSS da página inicial dentro do próprio HTML publicado. Com o estilo junto, os
// links aparecem na primeira ida ao servidor, sem esperar outro arquivo. A fonte continua em public/links/*.css.
import { readFileSync, writeFileSync } from "node:fs";

const pagina = "out/index.html";
let vezes = 0;
const html = readFileSync(pagina, "utf8").replace(/<link rel="stylesheet" href="(\/links\/[\w-]+\.css)(?:\?[^"]*)?">/g, (_, arquivo) => {
  vezes += 1;
  const css = readFileSync(`out${arquivo}`, "utf8")
    .replace(/\/\*[\s\S]*?\*\//g, "")
    .replace(/\n\s*/g, "\n")
    .replace(/url\("assets\//g, 'url("/links/assets/');
  return `<style>${css.trim()}</style>`;
});
if (vezes !== 2) throw new Error(`embute-estilo: esperava 2 folhas de estilo em ${pagina}, achei ${vezes}`);
writeFileSync(pagina, html);
