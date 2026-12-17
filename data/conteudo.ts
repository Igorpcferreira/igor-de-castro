import * as pt from "@/data/portfolio";
import * as en from "@/data/portfolio.en";
import type { Idioma } from "@/data/textos";

const doIdioma = { pt, en };
export const conteudo = (idioma: Idioma) => doIdioma[idioma];
