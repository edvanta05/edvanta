// node construir.mjs <producto.json> <carpeta de salida>
// Escribe project/ (lo que se publica en Claude Design) y vista/ (lo mismo con imágenes locales, para revisar).
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs'
import { basename, dirname, join, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import { FORMATOS, pieza } from './bloques.mjs'

const [entrada, salida] = process.argv.slice(2)
if (!entrada || !salida) { console.error('Uso: node construir.mjs <producto.json> <carpeta de salida>'); process.exit(2) }
const P = JSON.parse(readFileSync(entrada, 'utf8'))
const base = dirname(resolve(entrada))
for (const d of ['project', 'vista']) mkdirSync(join(salida, d), { recursive: true })

// La letra del empaque se declara en el producto: {google: 'Dosis:wght@200;400', local: [{familia, peso, archivo}]}.
const FUENTE = `https://fonts.googleapis.com/css2?family=Poppins:wght@200;300;400;500;600;700${P.tipografia ? `&amp;family=${P.tipografia.google}` : ''}&amp;display=swap`
const LOCALES = (P.tipografia?.local ?? []).map((f) => `@font-face{font-family:'${f.familia}';font-weight:${f.peso};src:url('${pathToFileURL(resolve(base, f.archivo)).href}')}`).join('')
const DIRECCION = P.direccion ? await import(pathToFileURL(resolve(base, P.direccion)).href) : null

// Las piezas de una misma «serie» (las dos caras de un folleto) comparten numeración de referencias.
const series = {}

function contexto(p, local, urls = {}) {
  const F = FORMATOS[p.formato]
  if (!F) throw new Error(`Formato desconocido en ${p.archivo}: ${p.formato}`)
  const citadas = p.serie ? (series[p.serie] ??= []) : []
  return {
    t: P.tema, direccion: DIRECCION, f: p.formato, cuerpo: F.cuerpo, minimo: F.minimo, oscuro: false,
    imagen(id) { const i = P.imagenes[id]; if (!i) throw new Error(`Falta la imagen «${id}» (${p.archivo})`); if (!i.alt) throw new Error(`La imagen «${id}» no tiene texto alternativo`); return i },
    src(id) {
      const i = P.imagenes[id]
      if (!local) return urls[basename(i.archivo)] ?? i.url ?? `[SIN-SUBIR:${id}]`
      const ruta = resolve(base, i.archivo)
      if (!existsSync(ruta)) throw new Error(`No está el archivo ${ruta}`)
      return pathToFileURL(ruta).href
    },
    citar(id) { if (!P.referencias[id]) throw new Error(`Falta la referencia «${id}» (${p.archivo})`); if (!citadas.includes(id)) citadas.push(id); return citadas.indexOf(id) + 1 },
    referencias: () => citadas.map((id) => P.referencias[id].cita),
    legal(k) { if (!P.legales[k]) throw new Error(`Falta el texto legal «${k}»`); return P.legales[k] },
    mascara: (r) => (P.tema.mascara ?? 'R R R R').replace(/R/g, `${r}px`).replace(/r/g, `${Math.max(2, Math.round(r * 0.08))}px`),
  }
}

const documento = (p, cuerpo, local) => {
  const F = FORMATOS[p.formato]
  const estilo = `body{margin:0}a{color:${P.tema.marca}}a:hover{color:${P.tema.profundo}}`
  if (local) return `<!doctype html><html lang="es"><head><meta charset="utf-8"><title>${p.titulo}</title><style>${LOCALES}${estilo}</style></head><body>${cuerpo}</body></html>`
  return `<!doctype html>
<html lang="es">
<head>
<meta charset="utf-8">
<title>${p.titulo.replace(/&/g, '&amp;')}</title>
<script src="./support.js"></script>
</head>
<body>
<x-dc>
<helmet>
<link rel="stylesheet" href="${FUENTE}">
<style>${estilo}</style>
</helmet>
${cuerpo}
</x-dc>
<script type="text/x-dc" data-dc-script data-props='{"$preview":{"width":${F.w},"height":${F.h}}}'>
class Component extends DCLogic { renderVals() { return {}; } }
</script>
</body>
</html>
`
}

const boards = {}, notes = {}, order = []
for (const pag of P.paginas) {
  let y = 0
  for (const fila of pag.filas) {
    let x = 0, alto = 0
    const suyas = P.piezas.filter((q) => q.fila === fila.id)
    if (!suyas.length) continue
    for (const p of suyas) {
      const F = FORMATOS[p.formato]
      boards[`${p.archivo}.dc.html`] = { x, y, w: F.w, h: F.h, title: p.titulo, page: pag.id, ...(F.papel ? { paper: F.papel } : {}) }
      order.push(`${p.archivo}.dc.html`)
      x += F.w + 80; alto = Math.max(alto, F.h)
    }
    notes[`t-${fila.id}`] = { x: 0, y: y - 260, text: fila.titulo, kind: 'title1', maxW: Math.max(x - 80, 1100), page: pag.id }
    if (fila.nota) notes[`n-${fila.id}`] = { x, y, w: 340, text: fila.nota, page: pag.id, fill: 'gray', size: 's' }
    y += alto + 460
  }
}
const manifiesto = []
for (const p of P.piezas) if (p.serie) pieza(p, contexto(p, false))
for (const p of P.piezas) {
  writeFileSync(join(salida, 'project', `${p.archivo}.dc.html`), documento(p, pieza(p, contexto(p, false)), false))
  writeFileSync(join(salida, 'vista', `${p.archivo}.html`), documento(p, pieza(p, contexto(p, true)), true))
  manifiesto.push({ archivo: p.archivo, titulo: p.titulo, formato: p.formato, publico: p.publico ?? 'prescriptor', serie: p.serie ?? null, maxPalabras: p.maxPalabras ?? null, sinReferencias: Boolean(p.sinReferencias), interno: Boolean(p.interno), propia: Boolean(p.maqueta), ...FORMATOS[p.formato] })
}
const lienzo = join(salida, 'project', 'canvas.json')
const previo = existsSync(lienzo) ? JSON.parse(readFileSync(lienzo, 'utf8')) : null
writeFileSync(lienzo, JSON.stringify({ v: 3, createdOnFiles: previo?.createdOnFiles ?? { v: 1, at: new Date().toISOString().replace(/\.\d+Z/, 'Z') }, title: P.titulo, launch: { view: 'canvas', page: P.paginas[0].id }, pages: P.paginas.map(({ id, nombre }) => ({ id, name: nombre })), boards, order, notes: { ...notes, ...(P.notas ?? {}) }, designSystems: [] }))
writeFileSync(join(salida, 'vista', 'manifiesto.json'), JSON.stringify({ piezas: manifiesto, listaRoja: P.listaRoja ?? [], obligatorio: P.obligatorio ?? {} }, null, 1))

// Destinos: cada pieza se publica en el artefacto donde ya vivía. «canvas» es el canvas.json vigente de ese artefacto:
// se conserva todo lo que no se toca, y lo que quedó superado pasa a la página «No vigente», sin borrarse.
for (const d of P.destinos ?? []) {
  const carpeta = join(salida, 'publicar', d.id, 'project')
  mkdirSync(carpeta, { recursive: true })
  const urls = JSON.parse(readFileSync(resolve(base, d.urls), 'utf8'))
  const c = d.canvas ? JSON.parse(readFileSync(resolve(base, d.canvas), 'utf8')) : JSON.parse(readFileSync(lienzo, 'utf8'))
  if (d.titulo) c.title = d.titulo
  const mapa = d.piezas ?? Object.fromEntries(P.piezas.filter((p) => !(P.destinos ?? []).some((o) => o.piezas?.[p.archivo])).map((p) => [p.archivo, p.archivo]))
  if (!d.piezas) {
    const quedan = new Set(Object.values(mapa).map((n) => `${n}.dc.html`))
    for (const k of Object.keys(c.boards)) if (!quedan.has(k)) delete c.boards[k]
    c.order = c.order.filter((k) => quedan.has(k))
    c.pages = c.pages.filter((q) => Object.values(c.boards).some((b) => b.page === q.id)).map((q, i) => ({ ...q, name: q.name.replace(/^\d+/, i + 1) }))
    for (const [k, n] of Object.entries(c.notes)) if (n.page && !c.pages.some((q) => q.id === n.page)) delete c.notes[k]
  }
  let x = 0
  for (const [origen, destino] of Object.entries(mapa)) {
    const p = P.piezas.find((q) => q.archivo === origen)
    if (!p) throw new Error(`El destino «${d.id}» pide «${origen}», que no existe`)
    const html = documento(p, pieza(p, contexto(p, false, urls)), false)
    if (html.includes('[SIN-SUBIR:')) throw new Error(`En «${d.id}» falta subir ${html.match(/\[SIN-SUBIR:([^\]]+)/)[1]}`)
    writeFileSync(join(carpeta, `${destino}.dc.html`), html)
    if (d.piezas) {
      const F = FORMATOS[p.formato], k = `${destino}.dc.html`
      c.boards[k] = { x, y: 0, w: F.w, h: F.h, title: p.titulo, ...(F.papel ? { paper: F.papel } : {}), ...(d.pagina ? { page: d.pagina } : {}) }
      if (!c.order.includes(k)) c.order.push(k)
      x += F.w + 80
    }
  }
  if (d.superadas?.length) {
    if (!c.pages.length) { c.pages = [{ id: 'vigente', name: 'Vigente' }]; for (const b of Object.values(c.boards)) b.page ??= 'vigente' }
    if (!c.pages.some((q) => q.id === 'no-vigente')) c.pages.push({ id: 'no-vigente', name: 'No vigente' })
    let xv = 0
    for (const k of d.superadas) { const b = c.boards[k]; Object.assign(b, { page: 'no-vigente', x: xv, y: 0, title: `No vigente · ${b.title.replace(/^No vigente · /, '')}` }); xv += b.w + 80 }
    c.notes['no-vigente'] = { x: 0, y: -260, text: 'Versiones superadas: no usar ni distribuir', kind: 'title1', maxW: Math.max(xv, 1100), page: 'no-vigente' }
  }
  // Cada nota se coloca a la derecha de todo lo que hay en su página: nunca encima de una pieza.
  for (const [k, n] of Object.entries(d.notas ?? {})) c.notes[k] = { ...n, y: 0, x: 80 + Math.max(0, ...Object.values(c.boards).filter((b) => !n.page || b.page === n.page).map((b) => b.x + b.w)) }
  writeFileSync(join(carpeta, 'canvas.json'), JSON.stringify(c))
}
console.log(`${P.piezas.length} piezas en ${salida}${P.destinos ? ` · ${P.destinos.length} destinos en publicar/` : ''}`)
