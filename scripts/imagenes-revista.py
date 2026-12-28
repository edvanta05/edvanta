#!/usr/bin/env python3
"""Imágenes de revistas científicas para las clases (docs/PLANTILLA-CLASE.md).

  python3 -I scripts/imagenes-revista.py ver PMC123 PMC456 …
      Licencia, leyendas y archivos de cada figura (solo CC0, CC BY y CC BY-SA).
  python3 -I scripts/imagenes-revista.py bajar PMC123 <archivo.jpg> <carpeta>
      Baja un archivo para mirarlo antes de elegirlo.
  python3 -I scripts/imagenes-revista.py usar <paquete> PMC123 <archivo.jpg> <nombre> [x0,y0,x1,y1] [figura]
      La guarda en public/img/clases/<nombre>.webp (1.400 px como máximo, sin
      ampliar) y anota su crédito, leído del XML del artículo, en
      contenido/experiencias/<paquete>/imagenes.json. El control compara el
      crédito de la clase con ese registro: no se escribe de memoria.
  python3 -I scripts/imagenes-revista.py comprobar <paquete>
      Relee los artículos y avisa si algún crédito del registro no coincide.

  Con <paquete> = ebooks, la imagen va a public/img/ebooks/revista/ y su
  crédito a contenido/ebooks/imagenes.json (guías para pacientes de la
  fábrica de ebooks, scripts/ebooks/fabricar-ebooks.mjs).
"""
import io, json, os, re, sys, urllib.request
import xml.etree.ElementTree as E
from concurrent.futures import ThreadPoolExecutor

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
BASE = 'https://pmc-oa-opendata.s3.amazonaws.com/'
LIBRES = re.compile(r'^(CC0|CC BY|CC BY-SA)$')


def pedir(u):
    ultimo = None
    for _ in range(3):
        try:
            return urllib.request.urlopen(u, timeout=40).read()
        except Exception as e:  # red inestable o archivo inexistente
            ultimo = e
    raise RuntimeError(f'{u}: {ultimo}')


def articulo(pmc):
    if not re.fullmatch(r'PMC\d+', pmc):
        raise SystemExit(f'No es un PMCID: {pmc}')
    j = json.loads(pedir(f'{BASE}{pmc}.1/{pmc}.1.json'))
    x = E.fromstring(pedir(f'{BASE}{pmc}.1/{pmc}.1.xml')) if LIBRES.match(j.get('license_code') or '') else None
    return j, x


def limpio(n):
    return re.sub(r'\s+', ' ', ''.join(n.itertext())).strip() if n is not None else ''


def figuras(x):
    for f in x.iter('fig'):
        yield dict(etiqueta=limpio(f.find('label')), leyenda=' '.join(limpio(c) for c in f.findall('caption')),
                   archivos=[a.split('/')[-1] for g in f.iter('graphic') for k, a in g.attrib.items() if k.endswith('href')])


def licencia(x, codigo):
    if codigo == 'CC0':
        return 'CC0 1.0'
    texto = ' '.join(E.tostring(n, encoding='unicode') for n in x.iter('permissions'))
    m = re.search(r'creativecommons\.org/licenses/(by(?:-sa)?)/(\d\.\d)', texto)
    if not m:
        raise SystemExit('El XML no dice la versión de la licencia: léela en el artículo antes de usar la imagen.')
    return f'CC {m[1].upper()} {m[2]}'


def credito(j, x, figura):
    meta = x.find('.//article-meta')
    autores = []
    # Algunas revistas (Cureus) ponen primero el grupo de los editores.
    for c in (c for g in meta.findall('contrib-group') for c in g.findall('contrib')):
        if c.get('contrib-type', 'author') != 'author':
            continue
        n = c.find('name') if c.find('name') is not None else c.find('.//name')
        if n is None:
            col = limpio(c.find('collab'))
            if col: autores.append(col)
            continue
        dado = n.find('given-names')
        ini = (dado.get('initials') if dado is not None else '') or ''.join(p[0] for p in re.split(r'[\s.-]+', limpio(dado)) if p)
        autores.append(f"{limpio(n.find('surname'))} {ini}".strip())
    quien = ', '.join(autores[:3]) + (', et al' if len(autores) > 3 else '')
    # Sin notas entre corchetes («[Article in Spanish]»), que también cortan el «. doi».
    cita = re.sub(r'\s*\[[^\]]*\]', '', j['citation'])
    revista, cuando = (re.split(r'\.?\s+doi:', cita)[0].split('. ', 1) + [''])[:2]
    m = re.match(r'(\d{4})[^;]*;(.*?)\.?$', cuando)
    lugar = f'{m[1]};{m[2]}' if m else cuando
    if not autores: raise SystemExit('El XML no trae autores: revisa el artículo antes de usar la imagen.')
    return dict(fuente=f'{quien}. {revista}. {lugar}, {figura}', url=f"https://doi.org/{j['doi']}" if j.get('doi') not in (None, '', 'None') else f"https://pmc.ncbi.nlm.nih.gov/articles/{j['pmcid']}/", licencia=licencia(x, j['license_code']))


def ver(ids):
    def uno(p):
        try: return p, articulo(p), None
        except Exception as e: return p, (None, None), e
    with ThreadPoolExecutor(8) as ex:
        for p, (j, x), error in ex.map(uno, ids):
            if error: print(f'## {p}  no se pudo abrir: {error}'); continue
            print(f"## {p} | {j.get('license_code')} | {j['title'][:140]} | {j['citation']}{'  RETRACTADO' if j.get('is_retracted') else ''}")
            if x is None: print('   No sirve: licencia sin uso comercial, sin derivados o sin dato.'); continue
            for f in figuras(x): print(f"   {f['etiqueta']} {f['archivos']} {f['leyenda'][:420]}")


def nombre_real(j, archivo):
    base = archivo.rsplit('.', 1)[0]
    medios = [re.sub(r'\?.*', '', m).split('/')[-1] for m in j.get('media_urls') or []]
    for m in medios:
        if m == archivo or m.rsplit('.', 1)[0] == base and re.search(r'\.(jpe?g|png|tiff?|gif)$', m, re.I): return m
    raise SystemExit(f'{archivo} no está entre los archivos del artículo: {medios}')


def bajar(pmc, archivo, carpeta):
    j, _ = articulo(pmc)
    n = nombre_real(j, archivo)
    os.makedirs(carpeta, exist_ok=True)
    destino = os.path.join(carpeta, f'{pmc}-{n}')
    open(destino, 'wb').write(pedir(f'{BASE}{pmc}.1/{n}'))
    from PIL import Image
    print(destino, Image.open(destino).size)


def destino(paquete, nombre):
    """(archivo webp, registro json, src público) de una imagen."""
    if paquete == 'ebooks':
        return (os.path.join(RAIZ, 'public', 'img', 'ebooks', 'revista', f'{nombre}.webp'),
                os.path.join(RAIZ, 'contenido', 'ebooks', 'imagenes.json'), f'/img/ebooks/revista/{nombre}.webp')
    return (os.path.join(RAIZ, 'public', 'img', 'clases', f'{nombre}.webp'),
            os.path.join(RAIZ, 'contenido', 'experiencias', paquete, 'imagenes.json'), f'/img/clases/{nombre}.webp')


def usar(paquete, pmc, archivo, nombre, *resto):
    from PIL import Image
    if not re.fullmatch(r'[a-z0-9-]+', nombre): raise SystemExit('El nombre va en minúsculas y con guiones.')
    salida, registro, src = destino(paquete, nombre)
    os.makedirs(os.path.dirname(salida), exist_ok=True)
    datos = json.load(open(registro)) if os.path.exists(registro) else {}
    if os.path.exists(salida) and src not in datos: raise SystemExit(f'Ya existe {salida}: usa otro nombre.')
    j, x = articulo(pmc)
    if x is None: raise SystemExit(f"Licencia {j.get('license_code')}: no se puede usar en un curso de pago.")
    if j.get('is_retracted'): raise SystemExit('El artículo está retractado.')
    caja = next((r for r in resto if re.fullmatch(r'\d+(,\d+){3}', r)), None)
    figura = next((r for r in resto if r != caja), None)
    n = nombre_real(j, archivo)
    if not figura:
        base = n.rsplit('.', 1)[0]
        et = next((f['etiqueta'] for f in figuras(x) if any(a.rsplit('.', 1)[0] == base or a == base for a in f['archivos'])), '')
        num = re.search(r'\d+', et)
        if not num: raise SystemExit('No encuentro el número de la figura en el XML: pásalo al final, por ejemplo "figura 2".')
        figura = f'figura {num[0]}'
    im = Image.open(io.BytesIO(pedir(f'{BASE}{pmc}.1/{n}'))).convert('RGB')
    if caja: im = im.crop(tuple(int(v) for v in caja.split(',')))
    if im.width > 1400: im = im.resize((1400, round(im.height * 1400 / im.width)), Image.LANCZOS)
    im.save(salida, quality=84, method=6)
    # El registro se relee justo antes de escribir y se escribe de una
    # vez: así dos personas (o dos agentes) que curan imágenes a la vez no
    # se pisan el trabajo.
    datos = json.load(open(registro)) if os.path.exists(registro) else {}
    datos[src] = dict(pmcid=pmc, archivo=n, ancho=im.width, alto=im.height, recorte=caja, credito=credito(j, x, figura))
    tmp = f'{registro}.{os.getpid()}'
    json.dump(datos, open(tmp, 'w'), ensure_ascii=False, indent=2, sort_keys=True)
    os.replace(tmp, registro)
    print(json.dumps(datos[src], ensure_ascii=False, indent=2))


def comprobar(paquete):
    """Vuelve a leer cada artículo y compara su crédito con el registro."""
    datos = json.load(open(destino(paquete, 'x')[1]))
    def uno(par):
        src, r = par
        try: return src, r, credito(*articulo(r['pmcid']), r['credito']['fuente'].rsplit(', ', 1)[1])
        except (Exception, SystemExit) as e: return src, r, e
    mal = 0
    with ThreadPoolExecutor(8) as ex:
        for src, r, c in ex.map(uno, datos.items()):
            if c == r['credito']: continue
            mal += 1
            print(f"{src}\n   registro: {r['credito']}\n   artículo: {c}")
    print(f'{paquete}: {len(datos) - mal} de {len(datos)} créditos coinciden con el artículo.')
    return mal


if __name__ == '__main__':
    orden, *args = sys.argv[1:] or ['']
    if orden == 'ver' and args: ver(args)
    elif orden == 'bajar' and len(args) == 3: bajar(*args)
    elif orden == 'usar' and len(args) >= 4: usar(*args)
    elif orden == 'comprobar' and len(args) == 1: raise SystemExit(1 if comprobar(*args) else 0)
    else: raise SystemExit(__doc__)
