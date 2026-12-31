// node revisar.mjs <carpeta de salida>   Control de calidad de lo que escribió construir.mjs.
// Mide, no opina: recortes, choques, márgenes, contraste, tamaños, huérfanas, referencias, frases prohibidas.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import { createRequire } from 'node:module'
const { chromium } = createRequire(import.meta.url)('playwright')

const salida = resolve(process.argv[2] ?? '.')
const M = JSON.parse(readFileSync(join(salida, 'vista', 'manifiesto.json'), 'utf8'))
mkdirSync(join(salida, 'png'), { recursive: true })
const nav = await chromium.launch()
const informe = []

function medir(cfg) {
  const fallos = [], avisos = []
  const F = { w: cfg.w, h: cfg.h }
  const corto = (t) => `«${t.trim().replace(/\s+/g, ' ').slice(0, 60)}»`
  if (!document.fonts.check('16px Poppins')) fallos.push('La fuente Poppins no está instalada: la medición no sirve')
  // 1. Textos: cada línea dibujada
  const lineas = []
  const andar = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT)
  const porBloque = new Map()
  for (let n; (n = andar.nextNode());) {
    if (!n.textContent.trim()) continue
    const e = n.parentElement, cs = getComputedStyle(e)
    const bloque = e.closest('p,h1,h2,h3,li,td,th,blockquote,figcaption') ?? e
    const r = document.createRange(); r.selectNodeContents(n)
    const tam = parseFloat(cs.fontSize)
    if (!e.closest('sup') && tam < cfg.minimo - 0.01) fallos.push(`Letra de ${tam}px (mínimo ${cfg.minimo}): ${corto(n.textContent)}`)
    for (const q of r.getClientRects()) {
      if (q.width < 1) continue
      const l = { x: q.left, y: q.top, r: q.right, b: q.bottom, bloque, color: cs.color, tam, peso: +cs.fontWeight, t: n.textContent, sup: !!e.closest('sup') }
      lineas.push(l)
      if (!porBloque.has(bloque)) porBloque.set(bloque, [])
      porBloque.get(bloque).push(l)
      const borde = cfg.margen * 0.7
      if (l.x < -0.5 || l.y < -0.5 || l.r > F.w + 0.5 || l.b > F.h + 0.5) fallos.push(`Texto fuera de la página: ${corto(l.t)}`)
      else if (l.x < borde || l.r > F.w - borde) fallos.push(`Texto pegado al borde: ${corto(l.t)}`)
      const caja = e.closest('[data-caja]')
      if (caja) { const c = caja.getBoundingClientRect(); if (l.b > c.bottom - 12 || l.r > c.right - 6) fallos.push(`Texto se sale de su recuadro: ${corto(l.t)}`) }
    }
  }
  // 2. Choques entre bloques de texto (altura real de la letra, no la del interlineado)
  const ceñir = (l) => { const h = l.b - l.y, k = Math.min(h, l.tam * 1.05), c = (l.y + l.b) / 2; return { ...l, y: c - k / 2, b: c + k / 2 } }
  const L = lineas.map(ceñir), vistos = new Set()
  for (let i = 0; i < L.length; i++) for (let j = i + 1; j < L.length; j++) {
    const a = L[i], b = L[j]
    if (a.bloque === b.bloque || a.bloque.contains(b.bloque) || b.bloque.contains(a.bloque)) continue
    if (Math.min(a.r, b.r) - Math.max(a.x, b.x) > 2 && Math.min(a.b, b.b) - Math.max(a.y, b.y) > 2) {
      const k = corto(a.t) + ' con ' + corto(b.t)
      if (!vistos.has(k)) { vistos.add(k); fallos.push(`Textos encimados: ${k}`) }
    }
  }
  // 3. Palabra huérfana al final de un bloque de varias líneas
  for (const [bloque, ls] of porBloque) {
    if (bloque.closest('[data-legal],[data-referencias]')) continue
    const filas = [...new Set(ls.filter((l) => !l.sup).map((l) => Math.round((l.y + l.b) / 2 / 4)))]
    if (filas.length < 2) continue
    const anchoMax = Math.max(...ls.map((l) => l.r)) - Math.min(...ls.map((l) => l.x))
    const ult = Math.max(...ls.filter((l) => !l.sup).map((l) => (l.y + l.b) / 2))
    const fin = ls.filter((l) => Math.abs((l.y + l.b) / 2 - ult) < 5)
    const ancho = Math.max(...fin.map((l) => l.r)) - Math.min(...fin.map((l) => l.x))
    if (ancho < anchoMax * 0.16) avisos.push(`Línea final muy corta: ${corto(bloque.textContent)}`)
  }
  // 4. Imágenes: recorte, zona protegida, resolución, deformación
  for (const im of document.images) {
    const id = im.dataset.imagen, q = im.getBoundingClientRect(), nw = im.naturalWidth, nh = im.naturalHeight
    if (!nw) { fallos.push(`La imagen «${id}» no carga`); continue }
    if (!im.alt) fallos.push(`La imagen «${id}» no tiene texto alternativo`)
    const cs = getComputedStyle(im), cubre = cs.objectFit === 'cover'
    const s = cubre ? Math.max(q.width / nw, q.height / nh) : Math.min(q.width / nw, q.height / nh)
    if (cs.objectFit === 'fill' && Math.abs(q.width / nw - q.height / nh) > 0.01) fallos.push(`La imagen «${id}» está deformada`)
    const [px, py] = cs.objectPosition.split(' ').map((v) => parseFloat(v) / 100)
    const x0 = q.left + (q.width - nw * s) * px, y0 = q.top + (q.height - nh * s) * py
    let v = { l: q.left, t: q.top, r: q.right, b: q.bottom }
    for (let e = im.parentElement; e; e = e.parentElement) if (getComputedStyle(e).overflow !== 'visible') { const c = e.getBoundingClientRect(); v = { l: Math.max(v.l, c.left), t: Math.max(v.t, c.top), r: Math.min(v.r, c.right), b: Math.min(v.b, c.bottom) } }
    if (!im.src.endsWith('.svg') && 1 / s < (cfg.papel ? 1.6 : 1)) avisos.push(`Imagen «${id}» con poca resolución: ${(1 / s).toFixed(2)} px por punto`)
    if (/^logo/.test(id) && Math.min(q.width, nw * s) < 100) fallos.push(`El logotipo quedó de ${Math.round(Math.min(q.width, nw * s))} px de ancho: es demasiado pequeño`)
    if (im.dataset.proteger) {
      const [a, b, c, d] = im.dataset.proteger.split(',').map(Number)
      const z = { l: x0 + a * nw * s, t: y0 + b * nh * s, r: x0 + c * nw * s, b: y0 + d * nh * s }
      if (z.l < v.l - 1 || z.t < v.t - 1 || z.r > v.r + 1 || z.b > v.b + 1) fallos.push(`Imagen «${id}» cortada: la zona protegida queda fuera (${['l', 't', 'r', 'b'].map((k) => Math.round(z[k] - v[k])).join(', ')})`)
      const tapa = L.find((l) => Math.min(l.r, z.r) - Math.max(l.x, z.l) > 4 && Math.min(l.b, z.b) - Math.max(l.y, z.t) > 4)
      if (tapa) fallos.push(`Texto encima del sujeto de «${id}»: ${corto(tapa.t)}`)
      for (const otra of document.images) if (otra !== im && im.dataset.fondo) { const o = otra.getBoundingClientRect(); if (Math.min(o.right, z.r) - Math.max(o.left, z.l) > 4 && Math.min(o.bottom, z.b) - Math.max(o.top, z.t) > 4) fallos.push(`«${otra.dataset.imagen}» tapa el sujeto de «${id}»`) }
    } else if (cubre) {
      const visible = ((v.r - v.l) * (v.b - v.t)) / (nw * s * nh * s)
      if (visible < 0.6 && !im.dataset.fondo) avisos.push(`Imagen «${id}» muestra solo el ${Math.round(visible * 100)} % y no tiene zona protegida declarada`)
    }
  }
  // 5. Contenido que no cabe y huecos
  for (const pr of document.querySelectorAll('[data-principal]')) {
    const c = pr.getBoundingClientRect(), hijos = [...pr.children].map((e) => e.getBoundingClientRect())
    const usado = hijos.reduce((s, r) => s + r.height, 0)
    const pie = c.bottom - parseFloat(getComputedStyle(pr).paddingBottom)
    if (hijos.length && Math.max(...hijos.map((r) => r.bottom)) > pie + 1 && pie < c.bottom) fallos.push(`El texto invade el margen inferior de la cara: ${Math.round(Math.max(...hijos.map((r) => r.bottom)) - pie)} px`)
    if (hijos.length && (Math.max(...hijos.map((r) => r.bottom)) > c.bottom + 1 || pr.scrollHeight > pr.clientHeight + 1)) fallos.push(`El contenido no cabe: sobran ${Math.round(Math.max(pr.scrollHeight - pr.clientHeight, Math.max(...hijos.map((r) => r.bottom)) - c.bottom))} px`)
    for (let i = 1; i < hijos.length; i++) { const g = hijos[i].top - hijos[i - 1].bottom; if (g > F.h * 0.075) avisos.push(`Hueco de ${Math.round(g)} px entre bloques ${i} y ${i + 1}`) }
    cfg.usado = Math.round(usado / c.height * 100)
  }
  // 6. Sello de plantilla: los recursos que hacen que toda pieza parezca la misma
  let degradados = 0, sombras = 0, redondas = 0
  for (const e of document.body.querySelectorAll('*')) {
    const cs = getComputedStyle(e), q = e.getBoundingClientRect()
    if (q.width < 60 || q.height < 40) continue
    if (/gradient/.test(cs.backgroundImage)) degradados++
    if (cs.boxShadow !== 'none') sombras++
    if (Math.max(...['TopLeft', 'TopRight', 'BottomLeft', 'BottomRight'].map((k) => parseFloat(cs[`border${k}Radius`]))) >= 20 && (e.tagName === 'IMG' || cs.backgroundColor !== 'rgba(0, 0, 0, 0)' || cs.backgroundImage !== 'none')) redondas++
  }
  const sello = [degradados && `${degradados} fondos degradados`, sombras && `${sombras} sombras`, redondas > 1 && `${redondas} tarjetas o fotos muy redondeadas`].filter(Boolean)
  if (sello.length) (cfg.propia ? fallos : avisos).push(`Parece plantilla: ${sello.join(', ')}`)
  if (!cfg.propia) avisos.push('Sin dirección de arte propia del producto: es un bosquejo, no se entrega')
  const pag = document.body.firstElementChild
  if (pag.scrollHeight > F.h + 1 || pag.scrollWidth > F.w + 1) fallos.push(`La página se desborda (${pag.scrollWidth}×${pag.scrollHeight})`)
  const legal = document.querySelector('[data-legal]')
  const todo = pag.innerText
  const sinPie = pag.cloneNode(true); sinPie.querySelectorAll('[data-legal],[data-referencias],sup').forEach((e) => e.remove())
  return { fallos: [...new Set(fallos)], avisos: [...new Set(avisos)], usado: cfg.usado, texto: todo, legal: legal?.innerText ?? '', palabras: (sinPie.textContent.replace(/([a-záéíóúñ.])([A-ZÁÉÍÓÚ«])/g, '$1 $2').match(/[\p{L}\d][\p{L}\d.,®-]*/gu) ?? []).length, lineas: lineas.filter((l) => !l.sup).map(({ x, y, r, b, color, tam, peso, t }) => ({ x, y, r, b, color, tam, peso, t: t.trim().slice(0, 50) })), h1: document.querySelectorAll('h1').length }
}

async function contraste(pg, sonda, datos, cfg) {
  await pg.addStyleTag({ content: '*{color:transparent!important}' })
  const png = (await pg.screenshot({ clip: { x: 0, y: 0, width: cfg.w, height: cfg.h } })).toString('base64')
  return sonda.evaluate(async ({ png, lineas }) => {
    const im = new Image(); im.src = 'data:image/png;base64,' + png; await im.decode()
    const c = document.createElement('canvas'); c.width = im.width; c.height = im.height
    const g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(im, 0, 0)
    const lum = (r, v, a) => { const f = (x) => { x /= 255; return x <= .03928 ? x / 12.92 : ((x + .055) / 1.055) ** 2.4 }; return .2126 * f(r) + .7152 * f(v) + .0722 * f(a) }
    const malos = new Map()
    for (const l of lineas) {
      const m = l.color.match(/[\d.]+/g).map(Number), lt = lum(m[0], m[1], m[2])
      const x = Math.max(0, Math.floor(l.x)), y = Math.max(0, Math.floor(l.y)), w = Math.min(c.width - x, Math.ceil(l.r - l.x)), h = Math.min(c.height - y, Math.ceil(l.b - l.y))
      if (w < 1 || h < 1) continue
      const d = g.getImageData(x, y, w, h).data, v = []
      for (let i = 0; i < d.length; i += 4 * 7) { const lb = lum(d[i], d[i + 1], d[i + 2]); v.push((Math.max(lt, lb) + .05) / (Math.min(lt, lb) + .05)) }
      v.sort((a, b) => a - b)
      const peor = v[Math.floor(v.length * .05)], pide = l.tam >= 24 || (l.tam >= 18.6 && l.peso >= 700) ? 3 : 4.5
      if (peor < pide) malos.set(l.t, `Contraste ${peor.toFixed(1)}:1 (pide ${pide}): «${l.t}»`)
    }
    return [...malos.values()]
  }, { png, lineas: datos.lineas })
}

// Cuatro piezas a la vez: cada una en su pestaña. El texto se cruza después, en el orden del documento.
const medidas = {}
const cola = [...M.piezas]
const turno = async () => {
  const sonda = await nav.newPage()
  for (let p; (p = cola.shift());) {
  const pg = await nav.newPage({ viewport: { width: p.w, height: p.h }, deviceScaleFactor: 1 })
  await pg.goto(pathToFileURL(join(salida, 'vista', `${p.archivo}.html`)).href)
  await pg.evaluate(async () => { await document.fonts.ready; await Promise.all([...document.images].map((i) => i.decode().catch(() => {}))) })
  const d = await pg.evaluate(medir, p)
  await pg.screenshot({ path: join(salida, 'png', `${p.archivo}.png`) })
  d.fallos.push(...await contraste(pg, sonda, d, p))
  await pg.close()
  medidas[p.archivo] = d
  }
  await sonda.close()
}
await Promise.all(Array.from({ length: Math.min(4, cola.length) }, turno))

const textoSerie = {}
for (const p of M.piezas) {
  const d = medidas[p.archivo]
  const plano = d.texto.replace(/\s+/g, ' ')
  // 6. Redacción y norma
  for (const r of M.listaRoja) if (!(p.interno && r.internoOk) && new RegExp(r.patron, 'iu').test(plano)) d.fallos.push(`Frase de la lista roja: /${r.patron}/ — ${r.motivo}`)
  // Una hoja impresa por las dos caras se revisa completa: lo obligatorio puede ir en cualquiera.
  if (p.serie) textoSerie[p.serie] = `${textoSerie[p.serie] ?? ''} ${plano}`
  const ultima = !p.serie || M.piezas.filter((q) => q.serie === p.serie).at(-1) === p
  const completo = p.serie ? textoSerie[p.serie] : plano
  for (const o of ultima ? M.obligatorio[p.publico] ?? [] : []) if (!new RegExp(o.patron, 'iu').test(completo)) d.fallos.push(`Falta en la pieza: ${o.que}`)
  if (/\p{Extended_Pictographic}/u.test(plano.replace(/[®©™]/g, ''))) d.fallos.push('Hay un emoji')
  if (/\b(borrador|preliminar|lorem)\b/i.test(plano)) d.fallos.push('Dice «borrador», «preliminar» o texto de relleno')
  if (/ ,| \.(?!\d)|,,|\.\.(?!\.)/.test(plano)) d.avisos.push('Puntuación: espacio antes de coma o punto, o signo repetido')
  if (/\d%/.test(plano.replace(/5%p\/p/g, ''))) d.avisos.push('Falta el espacio entre la cifra y «%»')
  if (/"/.test(plano)) d.avisos.push('Comillas rectas: usar « »')
  if (!p.sinReferencias && !/data-referencias/.test(readFileSync(join(salida, 'vista', `${p.archivo}.html`), 'utf8'))) d.fallos.push('No cita ninguna referencia')
  if (p.maxPalabras && d.palabras > p.maxPalabras) d.fallos.push(`${d.palabras} palabras (máximo ${p.maxPalabras}, sin contar pie legal)`)
  if (d.h1 !== 1) d.avisos.push(`Tiene ${d.h1} títulos principales (debe ser 1)`)
  const faltan = [...plano.matchAll(/\[FALTA: [^\]]+\]/g)].map((m) => m[0])
  informe.push({ archivo: p.archivo, titulo: p.titulo, fallos: d.fallos, avisos: d.avisos, faltan: [...new Set(faltan)], ocupacion: d.usado, palabras: d.palabras })
}
// Hoja de contacto
const hoja = await nav.newPage({ viewport: { width: 1800, height: 1000 } })
await hoja.goto(pathToFileURL(join(salida, 'vista', `${M.piezas[0].archivo}.html`)).href)
await hoja.setContent(`<style>body{margin:0;padding:20px;background:#8a8a8a;display:flex;flex-wrap:wrap;gap:16px;font:13px sans-serif;color:#fff}figure{margin:0}img{height:420px;display:block}</style>` + M.piezas.map((p) => `<figure><img src="data:image/png;base64,${readFileSync(join(salida, 'png', `${p.archivo}.png`)).toString('base64')}"><figcaption>${p.archivo}</figcaption></figure>`).join(''))
await hoja.screenshot({ path: join(salida, 'hoja-de-contacto.png'), fullPage: true })
await nav.close()

const nf = informe.reduce((s, i) => s + i.fallos.length, 0), na = informe.reduce((s, i) => s + i.avisos.length, 0)
const md = [`# Control de calidad\n\n${nf} fallos · ${na} avisos · ${informe.length} piezas\n`, ...informe.map((i) => `## ${i.archivo} · ${i.titulo}\n${i.fallos.map((f) => `- FALLO: ${f}`).join('\n')}${i.fallos.length ? '\n' : ''}${i.avisos.map((f) => `- aviso: ${f}`).join('\n')}${i.avisos.length ? '\n' : ''}${i.faltan.length ? `- pendiente: ${i.faltan.join(', ')}\n` : ''}${!i.fallos.length && !i.avisos.length ? '- sin hallazgos\n' : ''}`)].join('\n')
writeFileSync(join(salida, 'control-de-calidad.md'), md)
console.log(md)
process.exit(nf ? 1 : 0)
