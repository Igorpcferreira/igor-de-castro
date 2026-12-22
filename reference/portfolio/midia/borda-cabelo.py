"""Tira o contorno claro do cabelo nos recortes do Igor: devolve aos fios da borda a cor do cabelo logo ao lado.
Não muda rosto, orelha, roupa nem formato. Uso: python borda-cabelo.py <pasta com os originais> <pasta de saída>"""
import sys
from pathlib import Path
import cv2, numpy as np
from PIL import Image

# arquivo: (caixa do cabelo x0, x1, y até onde vai o cabelo), versão menor
FOTOS = {
    'igor-recorte-casaco.webp': ((295, 730, 425), None),
    'corpo-1500.webp': ((262, 570, 303), ('corpo-900.webp', (543, 900))),
    'apontando-1100.webp': ((420, 712, 308), ('apontando-700.webp', (703, 700))),
    'pensando-1200.webp': ((300, 695, 382), ('pensando-760.webp', (555, 760))),
}
rampa = lambda v, a, b: np.clip((v - a) / (b - a), 0, 1)

def corrige(im, caixa):
    x = np.asarray(im.convert('RGBA')).astype(np.float32); rgb, a = x[..., :3], x[..., 3] / 255
    h, w = a.shape; x0, x1, y1 = caixa; yy, xx = np.mgrid[:h, :w]
    L = rgb @ np.float32([.299, .587, .114]); s = (rgb[..., 0] - rgb[..., 2]) / np.maximum(L, 1)
    d = cv2.distanceTransform((a > .5).astype(np.uint8), cv2.DIST_L2, 5)
    # pele: clara e quente, só manchas grandes (rosto, orelhas, pescoço)
    pele = ((L > 118) & (rgb[..., 0] - rgb[..., 2] > 34) & (rgb[..., 0] - rgb[..., 1] > 14) & (a > .6)).astype(np.uint8)
    pele = cv2.morphologyEx(pele, cv2.MORPH_OPEN, np.ones((5, 5), np.uint8))
    n, r, st, _ = cv2.connectedComponentsWithStats(pele); pele = np.isin(r, [i for i in range(1, n) if st[i, 4] > 500]).astype(np.uint8)
    pele = cv2.GaussianBlur(cv2.dilate(pele, np.ones((3, 3), np.uint8)).astype(np.float32), (0, 0), 1)
    dentro = (xx >= x0) & (xx <= x1) & (yy <= y1)
    # cor de referência: cabelo de dentro, longe da borda
    bom = (dentro & (d > 7) & (d < 45) & (L < 120) & (s > .3) & (pele < .05)).astype(np.float32)
    ref = np.zeros_like(rgb); peso = np.zeros_like(a)
    for sg, f in ((9, 1), (25, .02), (70, .0005)):
        peso += f * cv2.GaussianBlur(bom, (0, 0), sg)
        ref += f * cv2.GaussianBlur(rgb * bom[..., None], (0, 0), sg)
    ref /= np.maximum(peso, 1e-9)[..., None]
    Lr = np.maximum(ref @ np.float32([.299, .587, .114]), 20); sr = (ref[..., 0] - ref[..., 2]) / Lr
    faixa = dentro * (1 - rampa(d, 10, 20)) * (1 - pele) * (1 - rampa(yy, y1 - 6, y1))
    cinza = 1 - rampa(s / np.maximum(sr, .2), .62, .95)
    claro = rampa(L, Lr * 1.35, Lr * 2.2)
    m = faixa * np.maximum(cinza, claro * .85)
    Ln = np.where(L > Lr, Lr * (np.maximum(L, 1) / Lr) ** .4, L)
    novo = rgb * (1 - m[..., None]) + ref * (Ln / Lr)[..., None] * m[..., None]
    # fio muito claro era quase só fundo: fica um pouco mais transparente
    a2 = a * (1 - .45 * m * rampa(L, Lr * 1.6, 210))
    return Image.fromarray(np.dstack([np.clip(novo, 0, 255), a2 * 255]).round().astype(np.uint8), 'RGBA'), m

if __name__ == '__main__':
    de, para = map(Path, sys.argv[1:3])
    for nome, (caixa, menor) in FOTOS.items():
        im, m = corrige(Image.open(de / nome), caixa); im.save(para / nome, quality=90, alpha_quality=100, method=6)
        if menor:
            p = np.asarray(im).astype(np.float32); p[..., :3] *= p[..., 3:] / 255
            q = cv2.resize(p, menor[1], interpolation=cv2.INTER_AREA); q[..., :3] /= np.maximum(q[..., 3:], 1) / 255
            Image.fromarray(np.clip(q, 0, 255).round().astype(np.uint8), 'RGBA').save(para / menor[0], quality=90, alpha_quality=100, method=6)
        print(nome, 'pixels mexidos', f'{(m > .05).mean():.2%}')
