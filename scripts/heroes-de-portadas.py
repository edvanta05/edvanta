#!/usr/bin/env python3
"""Fondos para el héroe de la ficha de curso, sacados de cada portada editorial.

  python3 -I scripts/heroes-de-portadas.py            todas las portadas
  python3 -I scripts/heroes-de-portadas.py vacunas …  solo esas (clave = archivo)
  python3 -I scripts/heroes-de-portadas.py --revisar  además, una hoja de
                                                      contacto en salida/heroes/

Cada portada de public/img/cursos/portadas-2026/<clave>.webp (1440×810) trae
a la persona a la izquierda y el título pintado a la derecha, sobre un fondo
de estudio liso. Para usarla en el héroe con el título y los botones en HTML
(que se leen, se traducen y se pueden tocar), este script:

  1. Ajusta una superficie suave (polinomio de grado 3) al fondo de la
     portada, ignorando a la persona y las letras.
  2. Borra lo que no es fondo en la mitad derecha y no toca a la persona:
     las manchas que tocan el borde izquierdo de esa zona o el borde de
     abajo son la persona (pelo, hombros); las demás son el título y su
     icono, y se rellenan con el fondo ajustado más el grano de la foto.
  3. Alarga el lienzo a la derecha (2160×810) repitiendo el borde, para que
     en pantallas anchas la persona no crezca ni se corte.

Escribe en public/img/cursos/heroe/:
  <clave>.webp        1920×720  escritorio (1920w)
  <clave>-1280.webp   1280×480  escritorio (1280w)
  <clave>-movil.webp   800×600  celular: la persona, sin el título
y src/data/edvanta/heroesDePortada.js con el color de fondo de cada una
(GENERADO: no editar a mano).

No borra ni cambia las portadas originales: siguen siendo la imagen de las
tarjetas, del og:image y de las clases abiertas.
"""
import json, os, sys
import numpy as np
from PIL import Image, ImageDraw, ImageFilter

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ORIGEN = os.path.join(RAIZ, 'public/img/cursos/portadas-2026')
DESTINO = os.path.join(RAIZ, 'public/img/cursos/heroe')
DATOS = os.path.join(RAIZ, 'src/data/edvanta/heroesDePortada.js')
REVISION = os.path.join(RAIZ, 'salida/heroes')

ZONA = 0.38        # desde aquí (fracción del ancho) se buscan letras
PASO = 4           # resolución de la búsqueda de manchas (px)
UMBRAL = 0.045     # diferencia con el fondo que ya cuenta como tinta
ANCHO_LARGO = 2160 # lienzo alargado (1,5 × 1440)


def terminos(x, y):
    """Polinomio de grado 3 en x, y (normalizados a 0..1)."""
    return np.stack([np.ones_like(x), x, y, x * x, x * y, y * y,
                     x ** 3, x * x * y, x * y * y, y ** 3], axis=-1)


def ajustar_fondo(img):
    """Superficie suave del fondo y el grano (desviación) de la foto."""
    h, w, _ = img.shape
    ys, xs = np.mgrid[0:h:6, 0:w:6]
    xn, yn = xs / (w - 1), ys / (h - 1)
    col = img[ys, xs]
    lum = col @ np.array([0.299, 0.587, 0.114])
    # Fondo de estudio: claro. A la derecha casi todo es fondo; a la
    # izquierda solo el borde de arriba (sobre la cabeza).
    usar = (lum > 0.72) & ((xn > 0.55) | (yn < 0.06))
    A = terminos(xn[usar], yn[usar])
    b = col[usar]
    for _ in range(5):
        coef, *_ = np.linalg.lstsq(A, b, rcond=None)
        resto = np.linalg.norm(A @ coef - b, axis=1)
        corte = max(0.02, 3 * np.median(resto))
        bien = resto < corte
        A, b = A[bien], b[bien]
    coef, *_ = np.linalg.lstsq(A, b, rcond=None)
    grano = float(np.std(A @ coef - b))
    return coef, grano


def superficie(coef, h, w, x0=0, ancho=None):
    ancho = ancho or w
    ys, xs = np.mgrid[0:h, x0:x0 + ancho]
    return np.clip(terminos(xs / (w - 1), ys / (h - 1)) @ coef, 0, 1)


def desenfocar(a, r):
    """Desenfoque de caja separable, tres pasadas (casi gaussiano), con bordes repetidos."""
    for _ in range(3):
        for eje in (0, 1):
            pad = [(0, 0)] * a.ndim
            pad[eje] = (r + 1, r)
            s = np.cumsum(np.pad(a, pad, mode='edge'), axis=eje)
            a = (np.take(s, range(2 * r + 1, s.shape[eje]), axis=eje)
                 - np.take(s, range(0, s.shape[eje] - 2 * r - 1), axis=eje)) / (2 * r + 1)
    return a


def manchas(tinta):
    """Componentes conexas (8 vecinos) de una máscara chica."""
    h, w = tinta.shape
    etiqueta = np.zeros((h, w), dtype=np.int32)
    n = 0
    for y0 in range(h):
        for x0 in range(w):
            if not tinta[y0, x0] or etiqueta[y0, x0]:
                continue
            n += 1
            pila = [(y0, x0)]
            etiqueta[y0, x0] = n
            while pila:
                y, x = pila.pop()
                for dy in (-1, 0, 1):
                    for dx in (-1, 0, 1):
                        yy, xx = y + dy, x + dx
                        if 0 <= yy < h and 0 <= xx < w and tinta[yy, xx] and not etiqueta[yy, xx]:
                            etiqueta[yy, xx] = n
                            pila.append((yy, xx))
    return etiqueta, n


def limpiar(img):
    """La portada sin el título ni su icono, y la máscara de lo borrado."""
    h, w, _ = img.shape
    coef, grano = ajustar_fondo(img)
    fondo = superficie(coef, h, w)
    dif = np.linalg.norm(img - fondo, axis=2)

    # Búsqueda en una rejilla chica: una celda es tinta si algún píxel lo es.
    x_zona = int(w * ZONA) // PASO * PASO
    zona = dif[:, x_zona:] > UMBRAL
    hh, ww = h // PASO, (w - x_zona) // PASO
    chica = zona[:hh * PASO, :ww * PASO].reshape(hh, PASO, ww, PASO).any(axis=(1, 3))
    etiqueta, n = manchas(chica)
    borrar = np.zeros_like(chica)
    for k in range(1, n + 1):
        m = etiqueta == k
        filas, cols = np.nonzero(m)
        persona = cols.min() <= 1 or filas.max() >= hh - 1
        if not persona:
            borrar |= m

    # De vuelta al tamaño real, con margen para el borde suavizado de las letras
    # y las motas que deja WebP en los bloques de al lado (se ven en fondos claros).
    grande = np.zeros((h, w), dtype=bool)
    grande[:hh * PASO, x_zona:x_zona + ww * PASO] = np.repeat(np.repeat(borrar, PASO, 0), PASO, 1)
    mascara = Image.fromarray((grande * 255).astype(np.uint8)).filter(ImageFilter.MaxFilter(23))
    suave = np.asarray(mascara.filter(ImageFilter.GaussianBlur(3)), dtype=np.float32)[..., None] / 255

    # El polinomio no copia los matices del estudio (un halo más claro, un
    # tono más cálido): se corrige con lo que el fondo real se aparta de él
    # alrededor de cada letra, promediado solo sobre píxeles de fondo.
    valido = ((dif < UMBRAL * 0.6) & (np.asarray(mascara) == 0)).astype(np.float32)[..., None]
    resto = (img - fondo) * valido
    correccion = desenfocar(resto, 28) / np.maximum(desenfocar(valido, 28), 1e-4)

    rng = np.random.default_rng(7)
    relleno = np.clip(fondo + correccion + rng.normal(0, grano, fondo.shape), 0, 1)
    limpia = img * (1 - suave) + relleno * suave
    return limpia, coef, grano, np.asarray(mascara) > 0


def alargar(limpia, grano):
    """El lienzo, más ancho hacia la derecha, repitiendo el borde suavizado."""
    h, w, _ = limpia.shape
    borde = limpia[:, w - 48:w - 8].mean(axis=1)
    # Suavizado vertical para que no se noten filas.
    k = 31
    pad = np.pad(borde, ((k // 2, k // 2), (0, 0)), mode='edge')
    borde = np.stack([np.convolve(pad[:, c], np.ones(k) / k, mode='valid') for c in range(3)], axis=1)
    extra = ANCHO_LARGO - w
    rng = np.random.default_rng(11)
    tira = np.repeat(borde[:, None, :], extra, axis=1)
    tira = np.clip(tira + rng.normal(0, grano, tira.shape), 0, 1)
    # Unión: se mezcla en 60 px para que el borde no se vea.
    largo = np.concatenate([limpia, tira], axis=1)
    t = np.linspace(0, 1, 60)[None, :, None]
    zona = slice(w - 60, w)
    largo[:, zona] = limpia[:, zona] * (1 - t) + np.repeat(borde[:, None, :], 60, axis=1) * t
    return largo


def a_hex(c):
    return '#' + ''.join(f'{int(round(v * 255)):02x}' for v in np.clip(c, 0, 1))


def guardar(arr, ruta, tam):
    im = Image.fromarray((np.clip(arr, 0, 1) * 255 + 0.5).astype(np.uint8))
    im.resize(tam, Image.LANCZOS).save(ruta, 'WEBP', quality=80, method=6)


def procesar(clave):
    img = np.asarray(Image.open(os.path.join(ORIGEN, f'{clave}.webp')).convert('RGB'), dtype=np.float32) / 255
    h, w, _ = img.shape
    if (w, h) != (1440, 810):
        raise SystemExit(f'{clave}: mide {w}×{h}, se esperaba 1440×810')
    limpia, coef, grano, mascara = limpiar(img)
    largo = alargar(limpia, grano)
    guardar(largo, os.path.join(DESTINO, f'{clave}.webp'), (1920, 720))
    guardar(largo, os.path.join(DESTINO, f'{clave}-1280.webp'), (1280, 480))
    # Celular: 4:3 desde la izquierda, la persona y un poco de fondo.
    guardar(limpia[:, :1080], os.path.join(DESTINO, f'{clave}-movil.webp'), (800, 600))
    return {
        # Detrás de la foto en pantallas más anchas que ella.
        'fondo': a_hex(largo[:, -40:].reshape(-1, 3).mean(axis=0)),
        # Celular: el texto va arriba de la foto, sobre el color de su borde.
        'arriba': [a_hex(limpia[:12, :40].reshape(-1, 3).mean(axis=0)),
                   a_hex(limpia[:12, 1040:1080].reshape(-1, 3).mean(axis=0))],
    }, limpia, mascara


def hoja(resultados):
    os.makedirs(REVISION, exist_ok=True)
    W, H, cols = 480, 270, 4
    items = sorted(resultados.items())
    for parte in range(0, len(items), 16):
        trozo = items[parte:parte + 16]
        filas = (len(trozo) + cols - 1) // cols
        lienzo = Image.new('RGB', (cols * W, filas * (H + 18)), 'white')
        d = ImageDraw.Draw(lienzo)
        for i, (clave, (_, limpia, _m)) in enumerate(trozo):
            x, y = (i % cols) * W, (i // cols) * (H + 18)
            im = Image.fromarray((limpia * 255).astype(np.uint8)).resize((W, H))
            lienzo.paste(im, (x, y + 18))
            d.text((x + 4, y + 3), clave, fill='black')
        lienzo.save(os.path.join(REVISION, f'hoja-{parte // 16 + 1}.png'))


def main():
    args = [a for a in sys.argv[1:] if not a.startswith('--')]
    revisar = '--revisar' in sys.argv
    todas = sorted(f[:-5] for f in os.listdir(ORIGEN)
                   if f.endswith('.webp') and not f.rsplit('-', 1)[-1][:-5].isdigit())
    claves = args or todas
    os.makedirs(DESTINO, exist_ok=True)
    previos = {}
    if os.path.exists(DATOS) and args:
        texto = open(DATOS, encoding='utf8').read()
        previos = json.loads(texto[texto.index('{'):texto.rindex('}') + 1])
    resultados = {}
    for clave in claves:
        datos, limpia, mascara = procesar(clave)
        resultados[clave] = (datos, limpia, mascara)
        print(f'{clave}: fondo {datos["fondo"]}, borrado {mascara.mean() * 100:.1f} % de la imagen')
    colores = {**previos, **{k: v[0] for k, v in resultados.items()}}
    colores = dict(sorted(colores.items()))
    with open(DATOS, 'w', encoding='utf8') as f:
        f.write('// GENERADO por scripts/heroes-de-portadas.py. No editar a mano.\n'
                '// Color de fondo de cada héroe de curso (public/img/cursos/heroe/<clave>):\n'
                '// «fondo» va detrás de la foto en escritorio y «arriba» detrás del texto\n'
                '// en el celular (borde izquierdo y derecho de la foto chica).\n'
                f'export const HEROES_DE_PORTADA = {json.dumps(colores, indent=2, ensure_ascii=False)};\n')
    if revisar:
        hoja(resultados)
    print(f'{len(resultados)} héroes en public/img/cursos/heroe/')


if __name__ == '__main__':
    main()
