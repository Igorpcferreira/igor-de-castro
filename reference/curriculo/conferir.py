"""Lê os PDFs como um robô de recrutamento leria e acusa o que ele perderia. Uso: python reference/curriculo/conferir.py

Compara o texto extraído com o texto de gerar.py, na ordem, e confere fontes embutidas e páginas.
"""
import re
import sys

import pypdf

from gerar import EMAIL, EN, FONE, PT, PUBLIC

sys.stdout.reconfigure(encoding="utf-8")
junto = lambda t: re.sub(r"\s+", "", t)

falhas = 0
for c in (PT, EN):
    r = pypdf.PdfReader(PUBLIC / c["arquivo"])
    texto = "\n".join(p.extract_text() for p in r.pages)
    liso, pos, faltou = junto(texto), 0, []
    trechos = ["Igor de Castro", c["cargo"], c["foco"], c["local"], FONE, EMAIL]
    for titulo, itens in c["secoes"]:
        trechos += [titulo] + [t for _, *v in itens for t in v if t]
    for t in trechos:
        k = liso.find(junto(t), pos)
        if k < 0:
            faltou.append(t[:70])
        else:
            pos = k + len(junto(t))
    tipos = set()
    for p in r.pages:
        for f in p["/Resources"]["/Font"].values():
            f = f.get_object()
            d = f["/DescendantFonts"][0].get_object()["/Subtype"] if "/DescendantFonts" in f else ""
            tipos.add(f"{f['/Subtype']}{d} unicode={'sim' if '/ToUnicode' in f else 'NÃO'}")
    print(f"{c['arquivo']}: {len(r.pages)} páginas, {len(trechos)} trechos, faltando ou fora de ordem: {faltou or 'nenhum'}")
    print("  fontes:", ", ".join(sorted(tipos)), "| etiquetado:", "/StructTreeRoot" in r.trailer["/Root"])
    print("  caracteres estranhos:", re.findall(r"[^\w\s.,;:|/()+@'%&•-]", texto) or "nenhum")
    falhas += len(faltou)
sys.exit(bool(falhas))
