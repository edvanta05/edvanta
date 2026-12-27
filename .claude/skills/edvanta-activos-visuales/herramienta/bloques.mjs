// Biblioteca de bloques de los activos visuales. Cada bloque recibe datos y devuelve HTML con
// estilos en línea (el formato que edita Claude Design). Todo fluye en columnas: nada se coloca
// a mano encima de otra cosa, y por eso los textos no chocan cuando cambia el producto.

export const FORMATOS = {
  a4: { w: 794, h: 1123, papel: 'a4', margen: 56, minimo: 12, cuerpo: 16 },
  horizontal: { w: 1123, h: 794, papel: 'a4', margen: 56, minimo: 12, cuerpo: 16 },
  whatsapp: { w: 1080, h: 1350, margen: 80, minimo: 22, cuerpo: 32 },
  diapositiva: { w: 1280, h: 720, margen: 64, minimo: 14, cuerpo: 20 },
}

const TRAZOS = {
  piel: 'M3 7c3-2 6 2 9 0s6 2 9 0M3 12c3-2 6 2 9 0s6 2 9 0M3 17c3-2 6 2 9 0s6 2 9 0',
  gota: 'M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z',
  reloj: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3.5 2',
  calendario: 'M4 6h16v14H4zM4 10h16M8 3v4M16 3v4M8.5 14.5l2.5 2.5 4.5-4.5',
  alerta: 'M12 4 2.5 20h19zM12 10v4.5M12 17.3v.2',
  escudo: 'M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6zM8.5 12l2.5 2.5 4.5-4.5',
  parche: 'M7 4h10a3 3 0 0 1 3 3v10a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3zM14 4v3a3 3 0 0 0 3 3h3',
  caja: 'M12 3l8 4v10l-8 4-8-4V7zM4 7l8 4 8-4M12 11v10',
  termometro: 'M10 4a2 2 0 0 1 4 0v9.5a4 4 0 1 1-4 0zM12 9v8',
  sol: 'M12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M18.7 5.3l-1.4 1.4M6.7 17.3l-1.4 1.4',
  desecho: 'M4 7h16M9 7V4h6v3M6.5 7l1 13h9l1-13M10 11v5M14 11v5',
  rayo: 'M13 3 5 13.5h6L10 21l8-10.5h-6z',
  llama: 'M12 3c1 4 5 5.5 5 10.5a5 5 0 0 1-10 0c0-2 1-3 2-4 .3 1.5 1 2 1.5 2C11 9 10.5 6 12 3z',
  puntos: 'M6 6v.01M12 6v.01M18 6v.01M6 12v.01M12 12v.01M18 12v.01M6 18v.01M12 18v.01M18 18v.01',
  copo: 'M12 3v18M4.2 7.5l15.6 9M19.8 7.5l-15.6 9M9.5 4.5 12 7l2.5-2.5M9.5 19.5 12 17l2.5 2.5',
  lupa: 'M10.5 17a6.5 6.5 0 1 0 0-13 6.5 6.5 0 0 0 0 13zM15.5 15.5 21 21',
  visto: 'M4.5 12.5l5 5 10-11',
  equis: 'M6 6l12 12M18 6 6 18',
  telefono: 'M6 3h4l1.5 5-2.5 1.5a12 12 0 0 0 5.5 5.5L16 12.5l5 1.5v4a3 3 0 0 1-3 3A15 15 0 0 1 3 6a3 3 0 0 1 3-3z',
  ninos: 'M12 9a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM6 21v-3a6 6 0 0 1 12 0v3M4 4l16 16',
  ojo: 'M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z',
  corazon: 'M12 20S4 15 4 9.5A4.3 4.3 0 0 1 12 7a4.3 4.3 0 0 1 8 2.5C20 15 12 20 12 20z',
  nervio: 'M12 21v-8M12 13C12 9 8 9 7 4M12 13c0-3 4-4 5-8M12 16c-3 0-5-1-7-4M12 16c3 0 5-1 7-4',
  documento: 'M6 3h8l4 4v14H6zM14 3v4h4M9 12h6M9 16h6',
}

export function icono(nombre, color = 'currentColor', lado = 24, grosor = 1.7) {
  const d = TRAZOS[nombre]
  if (!d) throw new Error(`No existe el ícono «${nombre}». Disponibles: ${Object.keys(TRAZOS).join(', ')}`)
  return `<svg width="${lado}" height="${lado}" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="${grosor}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex: 0 0 auto; display: block"><path d="${d.replace(/(\.\d*?)0+(?=\D|$)/g, '$1')}"></path></svg>`
}

const escapar = (t) => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

// **fuerte**, ~ligero~, [^referencia] y salto de línea.
export function texto(t, ctx) {
  const unidos = String(t)
    .replace(/(\d) (mg\/día|mg\/mL|mL\/min|mg|mL|kg|cm|%|h|horas|semanas|parches|días|°C|g)(?![\wáéíóú])/g, '$1\u00a0$2')
    .replace(/(\d) %/g, '$1\u00a0%')
    .replace(/(\d(?:\u00a0cm)?) × (\d)/g, '$1\u00a0×\u00a0$2')
    .replace(/\+57 [\d ]+\d/g, (n) => n.replace(/ /g, '\u00a0'))
    .replace(/N\.º (\S)/g, 'N.º\u00a0$1')
  return escapar(unidos)
    .replace(/[A-Z]{2}-[A-Z]{2}-\d{4,}/g, '<span style="white-space: nowrap">$&</span>')
    .replace(/\*\*(.+?)\*\*/g, '<strong style="font-weight: 600">$1</strong>')
    .replace(/~(.+?)~/g, '<span style="font-weight: 200">$1</span>')
    .replace(/((?:\[\^[\w-]+\])+)/g, (todo) => {
      const n = [...todo.matchAll(/\[\^([\w-]+)\]/g)].map((m) => ctx.citar(m[1]))
      return `<sup data-cita="${n.join(',')}" style="font-size: .62em; font-weight: 600; line-height: 0; letter-spacing: 0">${n.join(',')}</sup>`
    })
    .replace(/\n/g, '<br>')
}

// En una referencia, el año, volumen y páginas no se parten entre renglones.
const cita = (r) => escapar(r.replace(/(\d) (mg|mL|µg|g|%)/g, '$1\u00a0$2')).replace(/\d{4};\d+(?:\([\d-]+\))?:[\d-]+/g, '<span style="white-space: nowrap">$&</span>')

const css = (o) => Object.entries(o).filter(([, v]) => v !== undefined && v !== null && v !== false).map(([k, v]) => `${k}: ${v}`).join('; ')
const caja = (estilos, hijo, extra = '') => `<div ${extra} style="${css(estilos)}">${hijo}</div>`

export function imagen(id, ctx, { alto, ancho = '100%', radio, encaje = 'cover', sobre = false, crece = false } = {}) {
  const im = ctx.imagen(id)
  const [x, y] = im.foco ?? [50, 50]
  const estilo = css({
    display: 'block', width: ancho, height: alto ?? '100%', 'min-height': 0, 'object-fit': encaje,
    'object-position': `${x}% ${y}%`, 'border-radius': radio ?? 0, flex: crece ? '1 1 0' : undefined,
  })
  return `<img src="${ctx.src(id)}" alt="${escapar(im.alt)}" data-imagen="${id}"${im.proteger ? ` data-proteger="${im.proteger.join(',')}"` : ''}${sobre ? ' data-fondo="1"' : ''} style="${estilo}">`
}

const vineta = (t, c, ctx, tam) => `<span style="${css({ 'font-size': `${tam}px`, 'font-weight': 700, 'letter-spacing': '.18em', 'line-height': 1.3, color: c, 'text-transform': 'uppercase' })}">${texto(t, ctx)}</span>`

function titulo(b, ctx) {
  const o = ctx.oscuro
  const tam = b.tam ?? (ctx.f === 'whatsapp' ? 76 : 30)
  return caja({ display: 'flex', 'flex-direction': 'column', gap: ctx.f === 'whatsapp' ? '20px' : '8px', 'max-width': b.max ? `${b.max}px` : undefined },
    (b.vineta ? vineta(b.vineta, o ? ctx.t.menta : ctx.t.marca, ctx, ctx.f === 'whatsapp' ? 24 : 12) : '') +
    `<${b.nivel ?? 'h2'} style="${css({ margin: 0, 'font-size': `${tam}px`, 'line-height': tam > 44 ? 1.06 : 1.2, 'letter-spacing': tam > 44 ? '-.02em' : '-.01em', 'font-weight': 600, color: o ? '#FFFFFF' : ctx.t.profundo, 'text-wrap': 'balance' })}">${texto(b.texto, ctx)}</${b.nivel ?? 'h2'}>` +
    (b.bajada ? `<p style="${css({ margin: 0, 'margin-top': '4px', 'font-size': `${b.tamBajada ?? ctx.cuerpo}px`, 'line-height': 1.5, color: o ? ctx.t.sobreOscuro : ctx.t.gris, 'text-wrap': 'pretty' })}">${texto(b.bajada, ctx)}</p>` : ''))
}

const parrafo = (b, ctx) => `<p style="${css({ margin: 0, 'font-size': `${b.tam ?? ctx.cuerpo}px`, 'line-height': 1.55, color: ctx.oscuro ? ctx.t.sobreOscuro : ctx.t.gris, 'text-wrap': 'pretty' })}">${texto(b.texto, ctx)}</p>`

// Filas separadas por una línea fina: ícono, título y texto. Sustituye a las tarjetas repetidas.
function filas(b, ctx) {
  const o = ctx.oscuro
  const linea = o ? 'rgba(255,255,255,.22)' : ctx.t.linea
  return caja({ display: 'grid', 'grid-template-columns': `repeat(${b.columnas ?? 1}, minmax(0, 1fr))`, 'column-gap': '32px' },
    b.items.map((i) => caja({ display: 'flex', gap: '16px', 'align-items': 'flex-start', padding: `${b.aire ?? 14}px 0`, 'border-top': `1px solid ${linea}` },
      (i.icono ? icono(i.icono, o ? ctx.t.menta : ctx.t.marca, b.lado ?? 26) : '') +
      caja({ display: 'flex', 'flex-direction': 'column', gap: '4px', flex: '1 1 0', 'min-width': 0 },
        (i.t ? `<h3 style="${css({ margin: 0, 'font-size': `${b.tam ? b.tam + 1 : ctx.cuerpo + 1}px`, 'line-height': 1.3, 'font-weight': 600, color: o ? '#FFFFFF' : ctx.t.profundo, 'text-wrap': 'balance' })}">${texto(i.t, ctx)}</h3>` : '') +
        (i.d ? `<p style="${css({ margin: 0, 'font-size': `${b.tam ?? ctx.cuerpo}px`, 'line-height': 1.48, color: o ? ctx.t.sobreOscuro : ctx.t.gris, 'text-wrap': 'pretty' })}">${texto(i.d, ctx)}</p>` : '')))).join(''))
}

function cifras(b, ctx) {
  const o = ctx.oscuro
  return caja({ display: 'grid', 'grid-template-columns': `repeat(${b.columnas ?? b.items.length}, minmax(0, 1fr))`, gap: '24px 28px' },
    b.items.map((i) => caja({ display: 'flex', 'flex-direction': 'column', gap: '6px', 'border-top': `2px solid ${o ? ctx.t.menta : ctx.t.marca}`, 'padding-top': '12px' },
      `<p style="${css({ margin: 0, 'font-size': `${b.tam ?? 44}px`, 'line-height': 1, 'letter-spacing': '-.03em', 'font-weight': 600, color: o ? '#FFFFFF' : ctx.t.profundo, 'white-space': 'nowrap' })}">${texto(i.n, ctx)}${i.u ? `<span style="${css({ 'font-size': '.45em', 'font-weight': 400, 'letter-spacing': 0, 'margin-left': '.25em' })}">${texto(i.u, ctx)}</span>` : ''}</p>` +
      `<p style="${css({ margin: 0, 'font-size': `${b.tamTexto ?? 14}px`, 'line-height': 1.45, color: o ? ctx.t.sobreOscuro : ctx.t.gris, 'text-wrap': 'pretty' })}">${texto(i.d, ctx)}</p>`)).join(''))
}

// Pasos con foto o solo con número. La foto conserva la proporción 4:3 en que se generó.
function pasos(b, ctx) {
  const r = b.radio ?? 40
  return caja({ display: 'grid', 'grid-template-columns': `repeat(${b.columnas ?? b.items.length}, minmax(0, 1fr))`, gap: '20px 22px' },
    b.items.map((i, k) => caja({ display: 'flex', 'flex-direction': 'column', gap: '12px' },
      (i.imagen ? caja({ 'aspect-ratio': '4 / 3', overflow: 'hidden', 'border-radius': ctx.mascara(r) }, imagen(i.imagen, ctx)) : '') +
      caja({ display: 'flex', gap: '12px', 'align-items': 'flex-start' },
        `<span style="${css({ 'font-size': `${b.tamNumero ?? 34}px`, 'line-height': 0.95, 'font-weight': 200, 'letter-spacing': '-.04em', color: ctx.oscuro ? ctx.t.menta : ctx.t.marca })}">${i.n ?? k + 1}</span>` +
        `<p style="${css({ margin: 0, 'font-size': `${b.tam ?? 15}px`, 'line-height': 1.42, color: ctx.oscuro ? ctx.t.sobreOscuro : ctx.t.gris, 'text-wrap': 'pretty' })}">${texto(i.d, ctx)}</p>`))).join(''))
}

function foto(b, ctx) {
  // «sangre»: la foto ocupa todo el ancho de la cara de un folleto y su borde superior.
  if (b.sangre) return caja({ margin: '-44px -40px 4px', height: `${b.alto ?? 281}px`, overflow: 'hidden', flex: '0 0 auto' }, imagen(b.imagen, ctx))
  const cont = caja({ width: '100%', flex: '0 0 auto', height: b.alto ? `${b.alto}px` : undefined, 'aspect-ratio': b.alto ? undefined : (b.proporcion ?? '4 / 3'), overflow: 'hidden', 'border-radius': b.recta ? 0 : ctx.mascara(b.radio ?? 72), background: b.fondo }, imagen(b.imagen, ctx, { encaje: b.encaje ?? 'cover' }))
  return b.pie ? caja({ display: 'flex', 'flex-direction': 'column', gap: '10px' }, cont + `<p style="${css({ margin: 0, 'font-size': `${Math.max(ctx.minimo, 13)}px`, 'line-height': 1.4, color: ctx.oscuro ? ctx.t.sobreOscuro : ctx.t.gris })}">${texto(b.pie, ctx)}</p>`) : cont
}

const lado = (b, ctx) => caja({ display: 'grid', 'grid-template-columns': b.reparto ?? '1fr 1fr', gap: `${b.gap ?? 40}px`, 'align-items': b.alinear ?? 'center' },
  [b.izquierda, b.derecha].map((c) => caja({ display: 'flex', 'flex-direction': 'column', 'justify-content': b.repartir ? 'space-between' : undefined, gap: `${b.gapInterno ?? 20}px`, 'min-width': 0 }, bloques(c, ctx))).join(''))

// Panel de color plano. «tono»: suave, oscuro o precaucion.
function panel(b, ctx) {
  const tonos = { suave: [ctx.t.suave, false], oscuro: [ctx.t.profundo, true], precaucion: [ctx.t.precaucion ?? '#FFF6E5', false] }
  const [fondo, oscuro] = tonos[b.tono ?? 'suave']
  const antes = ctx.oscuro
  ctx.oscuro = oscuro
  const dentro = caja({ display: 'flex', 'flex-direction': 'column', gap: `${b.gap ?? 12}px`, padding: b.relleno ?? '24px 28px', background: fondo, 'border-radius': ctx.mascara(b.radio ?? 32) }, bloques(b.bloques, ctx), 'data-caja="1"')
  ctx.oscuro = antes
  return dentro
}

const lista = (b, ctx) => `<ul style="${css({ margin: 0, padding: 0, 'list-style': 'none', display: 'grid', 'grid-template-columns': `repeat(${b.columnas ?? 1}, minmax(0, 1fr))`, gap: `${b.gap ?? 10}px 28px` })}">` +
  b.items.map((i) => `<li style="${css({ display: 'flex', gap: '12px', 'align-items': 'flex-start', 'font-size': `${b.tam ?? ctx.cuerpo}px`, 'line-height': 1.45, color: ctx.oscuro ? ctx.t.sobreOscuro : ctx.t.gris })}">${icono(b.icono ?? 'visto', ctx.oscuro ? ctx.t.menta : ctx.t.marca, 20, 2)}<span style="flex: 1 1 0; min-width: 0; text-wrap: pretty">${texto(i, ctx)}</span></li>`).join('') + '</ul>'

// El ancho va en cada <th>: Claude Design descarta <colgroup> y repartiría las columnas por igual.
const tabla = (b, ctx) => `<table style="${css({ width: '100%', 'border-collapse': 'collapse', 'table-layout': 'fixed', 'font-size': `${b.tam ?? 14}px`, 'line-height': 1.42, color: ctx.t.gris })}">` +
  `<thead><tr>${b.encabezado.map((c, k) => `<th style="${css({ width: `${(b.anchos ?? b.encabezado.map(() => 100 / b.encabezado.length))[k]}%`, 'text-align': 'left', padding: '0 14px 10px 0', 'font-size': '12px', 'letter-spacing': '.08em', 'text-transform': 'uppercase', 'font-weight': 700, color: ctx.t.marca, 'vertical-align': 'bottom' })}">${texto(c, ctx)}</th>`).join('')}</tr></thead><tbody>` +
  b.filas.map((f) => `<tr>${f.map((c, k) => `<td style="${css({ padding: `${b.aire ?? 10}px 14px ${b.aire ?? 10}px 0`, 'border-top': `1px solid ${ctx.t.linea}`, 'vertical-align': 'top', 'font-weight': k === 0 ? 600 : 400, color: k === 0 ? ctx.t.profundo : ctx.t.gris, 'text-wrap': 'pretty' })}">${texto(c, ctx)}</td>`).join('')}</tr>`).join('') + '</tbody></table>'

const frase = (b, ctx) => `<blockquote style="${css({ margin: 0, 'font-size': `${b.tam ?? 24}px`, 'line-height': 1.3, 'font-weight': b.peso ?? 300, 'letter-spacing': '-.01em', color: ctx.oscuro ? '#FFFFFF' : ctx.t.profundo, 'text-wrap': 'balance' })}">${texto(b.texto, ctx)}</blockquote>`

const palabras = (b, ctx) => caja({ display: 'flex', 'flex-wrap': 'wrap', gap: '10px' }, b.items.map((i) => `<span style="${css({ 'font-size': `${b.tam ?? 16}px`, 'line-height': 1.2, padding: '.55em 1em', 'border-radius': '999px', border: `1px solid ${ctx.oscuro ? 'rgba(255,255,255,.55)' : ctx.t.marca}`, color: ctx.oscuro ? '#FFFFFF' : ctx.t.profundo, 'white-space': 'nowrap' })}">${texto(i, ctx)}</span>`).join(''))

// Recorrido de la visita: un nodo por página; el actual va lleno. Es el «camino» de la campaña.
function camino(b, ctx) {
  const c = ctx.oscuro ? ctx.t.menta : ctx.t.marca
  return caja({ display: 'flex', 'align-items': 'center', width: '100%' }, Array.from({ length: b.total }, (_, k) => {
    const actual = k + 1 === b.actual
    const nodo = `<span aria-hidden="true" style="${css({ width: actual ? '14px' : '8px', height: actual ? '14px' : '8px', 'border-radius': '999px', flex: '0 0 auto', 'box-sizing': 'border-box', background: k + 1 <= b.actual ? c : 'transparent', border: `1.5px solid ${c}` })}"></span>`
    return nodo + (k + 1 < b.total ? `<span aria-hidden="true" style="${css({ height: '1.5px', flex: '1 1 0', background: c, opacity: k + 1 < b.actual ? 1 : 0.3 })}"></span>` : '')
  }).join(''))
}

// Titulación en escalones: la altura de cada barra es proporcional a la dosis.
function escalera(b, ctx) {
  const o = ctx.oscuro, tope = Math.max(...b.items.map((i) => i.v)), alto = b.alto ?? 120
  const columnas = { display: 'grid', 'grid-template-columns': `repeat(${b.items.length}, minmax(0, 1fr))`, gap: '6px' }
  // Barras y rótulos van en filas separadas: un rótulo largo nunca levanta su barra.
  return caja({ display: 'flex', 'flex-direction': 'column', gap: '6px' },
    caja({ ...columnas, 'align-items': 'end' }, b.items.map((i) => caja({ display: 'flex', 'flex-direction': 'column', gap: '6px' },
      `<span style="${css({ 'font-size': `${b.tam ?? 20}px`, 'line-height': 1.1, 'font-weight': 600, 'letter-spacing': '-.01em', 'white-space': 'nowrap', color: o ? '#FFFFFF' : ctx.t.profundo })}">${texto(i.n, ctx)}</span>` +
      caja({ height: `${Math.round((alto * i.v) / tope)}px`, background: b.fondo ?? ctx.t.escala ?? ctx.t.marca, 'border-radius': '10px 2px 2px 2px' }, '', 'aria-hidden="true"'))).join('')) +
    caja({ ...columnas, 'min-height': b.lineas ? `${b.lineas * 1.3 * (b.tamTexto ?? 13)}px` : undefined }, b.items.map((i) => `<span style="${css({ 'font-size': `${b.tamTexto ?? 13}px`, 'line-height': 1.3, color: o ? ctx.t.sobreOscuro : ctx.t.gris })}">${texto(i.d, ctx)}</span>`).join('')))
}

// Un título y lo que le pertenece: viajan juntos aunque la página reparta el aire.
const grupo = (b, ctx) => caja({ display: 'flex', 'flex-direction': 'column', gap: `${b.gap ?? 10}px`, 'min-width': 0 }, bloques(b.bloques, ctx))

const separador = (b) => caja({ height: `${b.alto ?? 8}px`, flex: '0 0 auto' }, '')

const legalBloque = (b, ctx) => `<p data-legal="1" style="${css({ margin: 0, 'font-size': `${ctx.minimo}px`, 'line-height': 1.42, color: ctx.oscuro ? ctx.t.sobreOscuro : ctx.t.gris })}">${texto(ctx.legal(b.clave ?? 'prescriptor'), ctx)}</p>`
const referencias = (b, ctx) => `<p data-referencias="1" style="${css({ margin: 0, 'font-size': `${ctx.minimo}px`, 'line-height': 1.42, color: ctx.oscuro ? ctx.t.sobreOscuro : ctx.t.gris })}">${ctx.referencias().map((r, k) => `<strong style="font-weight: 600">${k + 1}.</strong> ${cita(r)}`).join(' ')}</p>`
const logotipo = (b, ctx) => logo(ctx, ctx.oscuro, b.ancho ?? 132)

const TIPOS = { legal: legalBloque, referencias, logotipo, titulo, parrafo, filas, cifras, pasos, foto, lado, panel, lista, tabla, frase, palabras, camino, escalera, grupo, separador }

export function bloques(lista_, ctx) {
  return (lista_ ?? []).map((b) => {
    if (!TIPOS[b.tipo]) throw new Error(`No existe el bloque «${b.tipo}». Disponibles: ${Object.keys(TIPOS).join(', ')}`)
    return TIPOS[b.tipo](b, ctx)
  }).join('')
}

const logo = (ctx, blanco, ancho) => caja({ width: `${ancho}px`, height: `${Math.round(ancho / 4.53)}px`, flex: 'none' }, imagen(blanco ? 'logoBlanco' : 'logo', ctx, { ancho: '100%', alto: '100%', encaje: 'contain' }))

export function pieza(p, ctx) {
  const F = FORMATOS[p.formato]
  const wa = p.formato === 'whatsapp'
  ctx.oscuro = Boolean(p.oscuro)
  // Dirección de arte propia del producto: la maqueta compone la página entera.
  if (p.maqueta) {
    const hacer = ctx.direccion?.[p.maqueta]
    if (!hacer) throw new Error(`La dirección de arte del producto no tiene la maqueta «${p.maqueta}» (${p.archivo})`)
    const pies = []
    const kit = {
      F, t: (s) => texto(s, ctx), css, img: (id, o) => imagen(id, ctx, o), logo: (blanco, ancho = 132) => logo(ctx, blanco, ancho), bloques: (l) => bloques(l, ctx),
      // El pie se escribe al final, cuando ya se sabe qué referencias citó la página.
      pie(o = {}) { return `@@pie${pies.push(o) - 1}@@` },
    }
    const pie = (o) => {
        const refs = ctx.referencias(), l = p.legal === false ? '' : ctx.legal(p.legal ?? 'prescriptor')
        const e = css({ margin: 0, 'font-size': `${F.minimo}px`, 'line-height': 1.4, color: o.color ?? ctx.t.gris })
        return (refs.length ? `<p data-referencias="1" style="${e}">${refs.map((r, k) => `<strong style="font-weight: 600">${k + 1}.</strong> ${cita(r)}`).join(' ')}</p>` : '') + (l ? `<p data-legal="1" style="${e}; margin-top: ${o.gap ?? 5}px">${texto(l, ctx)}</p>` : '')
    }
    const dentro = hacer(p.datos ?? {}, kit, ctx).replace(/@@pie(\d+)@@/g, (_, n) => pie(pies[n]))
    return caja({ width: `${F.w}px`, height: `${F.h}px`, position: 'relative', overflow: 'hidden', 'box-sizing': 'border-box', background: p.fondo ? ctx.t[p.fondo] ?? p.fondo : '#FFFFFF', color: ctx.t.gris, 'font-family': "'Poppins', sans-serif" }, dentro)
  }
  const m = F.margen
  const sobre = Boolean(p.fondoImagen)

  // Folleto plegable: tres caras de ancho igual, cada una con su propio flujo.
  if (p.paneles) {
    const caras = p.paneles.map((c) => {
      ctx.oscuro = Boolean(c.oscuro)
      const fondo = c.fondo ? ctx.t[c.fondo] ?? c.fondo : ctx.oscuro ? ctx.t.degradado : '#FFFFFF'
      return caja({ position: 'relative', overflow: 'hidden', background: fondo, 'min-width': 0 },
        (c.fondoImagen ? caja({ position: 'absolute', inset: 0 }, imagen(c.fondoImagen, ctx, { sobre: true })) : '') +
        caja({ position: 'relative', height: '100%', 'box-sizing': 'border-box', padding: '44px 40px', display: 'flex', 'flex-direction': 'column', 'justify-content': c.alinear ?? 'space-between', gap: `${c.gap ?? 20}px` }, bloques(c.bloques, ctx), 'data-principal="1"'))
    }).join('')
    return caja({ width: `${F.w}px`, height: `${F.h}px`, position: 'relative', overflow: 'hidden', 'box-sizing': 'border-box', background: '#FFFFFF', display: 'grid', 'grid-template-columns': 'repeat(3, minmax(0, 1fr))', 'grid-template-rows': 'minmax(0, 1fr)', 'font-family': "'Poppins', sans-serif" }, caras)
  }

  const cab = p.sinCabecera ? '' : caja({ display: 'flex', 'justify-content': 'space-between', 'align-items': 'center', gap: '24px', flex: '0 0 auto' },
    logo(ctx, ctx.oscuro, wa ? 220 : 132) +
    `<span style="${css({ 'font-size': `${wa ? 24 : F.minimo}px`, 'font-weight': 600, 'letter-spacing': wa ? '.08em' : '.16em', 'text-transform': 'uppercase', color: ctx.oscuro ? '#FFFFFF' : ctx.t.marca, 'text-align': 'right' })}">${texto(p.rotulo ?? '', ctx)}</span>`)

  let cuerpo
  if (p.heroe) {
    // Banda superior: texto a la izquierda, imagen a sangre a la derecha.
    const antes = ctx.oscuro
    ctx.oscuro = true
    const h = p.heroe
    cuerpo = caja({ margin: `0 -${m}px`, display: 'grid', 'grid-template-columns': h.reparto ?? '1.15fr 1fr', height: `${h.alto ?? 330}px`, background: ctx.t.degradado, overflow: 'hidden', flex: '0 0 auto' },
      caja({ padding: `28px 28px 32px ${m}px`, display: 'flex', 'flex-direction': 'column', 'justify-content': 'space-between', gap: '20px', 'min-width': 0, 'min-height': 0 },
        logo(ctx, true, wa ? 220 : 132) + titulo({ nivel: 'h1', tam: 42, ...h.titulo }, ctx), 'data-caja="1"') +
      imagen(h.imagen, ctx, { alto: '100%' }))
    ctx.oscuro = antes
  }
  const principal = caja({ display: 'flex', 'flex-direction': 'column', 'justify-content': p.alinear ?? 'space-between', gap: `${p.gap ?? 24}px`, flex: '1 1 auto', 'min-height': 0 }, bloques(p.bloques, ctx), 'data-principal="1"')

  const refs = ctx.referencias()
  const pieColor = ctx.oscuro ? ctx.t.sobreOscuro : ctx.t.gris
  const legal = p.legal === false ? '' : ctx.legal(p.legal ?? 'prescriptor')
  const pie = caja({ display: 'flex', 'flex-direction': 'column', gap: wa ? '12px' : '6px', flex: '0 0 auto', 'border-top': `1px solid ${ctx.oscuro ? 'rgba(255,255,255,.28)' : ctx.t.linea}`, 'padding-top': wa ? '20px' : '10px' },
    (refs.length ? `<p data-referencias="1" style="${css({ margin: 0, 'font-size': `${F.minimo}px`, 'line-height': 1.4, color: pieColor })}">${refs.map((r, k) => `<strong style="font-weight: 600">${k + 1}.</strong> ${cita(r)}`).join(' ')}</p>` : '') +
    (legal ? `<p data-legal="1" style="${css({ margin: 0, 'font-size': `${F.minimo}px`, 'line-height': 1.4, color: pieColor })}">${texto(legal, ctx)}</p>` : ''))

  const interior = (p.heroe ? cuerpo : cab) + principal + pie
  const fondo = p.fondo ? ctx.t[p.fondo] ?? p.fondo : ctx.oscuro ? ctx.t.degradado : '#FFFFFF'
  return caja({ width: `${F.w}px`, height: `${F.h}px`, position: 'relative', overflow: 'hidden', 'box-sizing': 'border-box', background: fondo, 'font-family': "'Poppins', sans-serif" },
    (sobre ? caja({ position: 'absolute', left: 0, right: 0, top: 0, height: `${p.fondoAlto ?? F.h}px` }, imagen(p.fondoImagen, ctx, { sobre: true })) + (p.velo ? caja({ position: 'absolute', inset: 0, background: p.velo }, '', 'aria-hidden="true"') : '') : '') +
    caja({ position: 'relative', width: '100%', height: '100%', 'box-sizing': 'border-box', display: 'flex', 'flex-direction': 'column', gap: `${p.gapMarco ?? (wa ? 44 : 26)}px`, padding: `${p.heroe ? 0 : wa ? 72 : 40}px ${m}px ${wa ? 64 : 32}px` }, interior))
}
