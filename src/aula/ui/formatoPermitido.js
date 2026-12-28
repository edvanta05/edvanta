/**
 * Formato de texto que el Aula conserva (docs/docs-edvanta/CONTRATO.md,
 * punto 3.2). Lo usan el sanitizador del navegador (RichText.jsx) y el
 * editor de Edvanta Docs, para que lo que se escribe sea exactamente lo
 * que se ve. El servidor aplica la misma lista (api/lib/aula/richtext.js).
 *
 * Solo funciones puras: nada de DOM ni de React.
 */

/** Fuentes que se pueden elegir. `valor` es el nombre tal como va en el CSS. */
export const FUENTES = [
  { valor: 'Manrope', etiqueta: 'Manrope' },
  { valor: 'Source Serif 4', etiqueta: 'Source Serif 4' },
  { valor: 'Georgia', etiqueta: 'Georgia' },
  { valor: 'Arial', etiqueta: 'Arial' },
  { valor: 'Verdana', etiqueta: 'Verdana' },
  { valor: 'Times New Roman', etiqueta: 'Times New Roman' },
  { valor: 'Courier New', etiqueta: 'Courier New' },
  { valor: 'monospace', etiqueta: 'Monoespaciada' },
  { valor: 'serif', etiqueta: 'Con serifa' },
  { valor: 'sans-serif', etiqueta: 'Sin serifa' },
];

const FUENTE_POR_NOMBRE = new Map(FUENTES.map((f) => [f.valor.toLowerCase(), f.valor]));

/** Tamaños de letra del menú (px). Se acepta cualquier entero entre 10 y 72. */
export const TAMANOS = [10, 11, 12, 13, 14, 16, 18, 20, 22, 24, 28, 32, 36, 40, 48, 56, 64, 72];
export const TAMANO_MIN = 10;
export const TAMANO_MAX = 72;

const HEX = /^#(?:[0-9a-f]{3}|[0-9a-f]{6})$/i;
const RGB = /^rgba?\(\s*(\d{1,3})\s*,\s*(\d{1,3})\s*,\s*(\d{1,3})\s*(?:,\s*(0|1|0?\.\d{1,3}|1\.0+)\s*)?\)$/i;

/** Color válido (#rgb, #rrggbb, rgb(…), rgba(…)) normalizado, o null. */
export function colorPermitido(valor) {
  const v = String(valor ?? '').trim();
  if (HEX.test(v)) return v.toLowerCase();
  const m = RGB.exec(v);
  if (!m) return null;
  if ([m[1], m[2], m[3]].some((n) => Number(n) > 255)) return null;
  const canales = `${Number(m[1])}, ${Number(m[2])}, ${Number(m[3])}`;
  return m[4] !== undefined ? `rgba(${canales}, ${Number(m[4])})` : `rgb(${canales})`;
}

/** Tamaño de letra válido ('18px'), o null. */
export function tamanoPermitido(valor) {
  const m = /^(\d{1,2})px$/i.exec(String(valor ?? '').trim());
  if (!m) return null;
  const n = Number(m[1]);
  return n >= TAMANO_MIN && n <= TAMANO_MAX ? `${n}px` : null;
}

/** Nombre canónico de una fuente de la lista (con o sin comillas), o null. */
export function fuentePermitida(valor) {
  const v = String(valor ?? '').trim().replace(/^(['"])(.*)\1$/, '$2').trim();
  return FUENTE_POR_NOMBRE.get(v.toLowerCase()) || null;
}

/** Cómo se escribe una fuente en CSS: con comillas si lleva espacios o cifras. */
export function fuenteCss(nombre) {
  return /[\s\d]/.test(nombre) ? `"${nombre}"` : nombre;
}

export const ALINEACIONES = ['left', 'center', 'right', 'justify'];
export const alineacionPermitida = (valor) => {
  const v = String(valor ?? '').trim().toLowerCase();
  return ALINEACIONES.includes(v) ? v : null;
};

const pixeles = (valor) => (/^\d{1,5}px$/i.test(String(valor ?? '').trim()) ? String(valor).trim().toLowerCase() : null);

const ALINEAR = { 'text-align': alineacionPermitida };

/**
 * Propiedades CSS permitidas por etiqueta y cómo se valida cada valor.
 * Lo que no está aquí se descarta.
 */
export const ESTILOS_POR_ETIQUETA = {
  p: ALINEAR,
  h2: ALINEAR,
  h3: ALINEAR,
  h4: ALINEAR,
  li: ALINEAR,
  th: { ...ALINEAR, 'background-color': colorPermitido },
  td: { ...ALINEAR, 'background-color': colorPermitido },
  span: {
    color: colorPermitido,
    'background-color': colorPermitido,
    'font-size': tamanoPermitido,
    'font-family': (v) => {
      const f = fuentePermitida(v);
      return f ? fuenteCss(f) : null;
    },
  },
  mark: {
    'background-color': colorPermitido,
    color: (v) => (String(v ?? '').trim().toLowerCase() === 'inherit' ? 'inherit' : null),
  },
  col: { width: pixeles, 'min-width': pixeles },
  table: { width: pixeles, 'min-width': pixeles },
};

/** Divide «a: b; c: d» en pares, respetando los paréntesis de rgb(…). */
function declaraciones(estilo) {
  const out = [];
  let actual = '';
  let nivel = 0;
  for (const ch of String(estilo || '')) {
    if (ch === '(') nivel += 1;
    if (ch === ')') nivel = Math.max(0, nivel - 1);
    if (ch === ';' && nivel === 0) { out.push(actual); actual = ''; continue; }
    actual += ch;
  }
  out.push(actual);
  return out
    .map((d) => {
      const i = d.indexOf(':');
      if (i < 0) return null;
      return [d.slice(0, i).trim().toLowerCase(), d.slice(i + 1).trim()];
    })
    .filter((d) => d && d[0] && d[1]);
}

const PELIGROSO = /url\s*\(|expression\s*\(|javascript:|[\\<>]|@import|!important/i;

/**
 * Filtra el atributo style de una etiqueta: deja solo las propiedades
 * permitidas, con su valor normalizado. Devuelve '' si no queda nada.
 */
export function filtrarEstilo(etiqueta, estilo) {
  const reglas = ESTILOS_POR_ETIQUETA[String(etiqueta || '').toLowerCase()];
  if (!reglas || !estilo) return '';
  const vistos = new Map();
  for (const [prop, valor] of declaraciones(estilo)) {
    if (PELIGROSO.test(valor)) continue;
    const validar = reglas[prop];
    if (!validar) continue;
    const limpio = validar(valor);
    if (limpio) vistos.set(prop, limpio);
  }
  return [...vistos].map(([p, v]) => `${p}: ${v}`).join('; ');
}

/** Valores de data-type que cada etiqueta puede llevar. */
export const DATA_TYPE_POR_ETIQUETA = {
  ul: ['taskList'],
  li: ['taskItem'],
  div: ['details-content'],
};

/** Paletas del editor: colores de Edvanta con contraste AA sobre blanco. */
export const PALETA_TEXTO = [
  { valor: '#14233f', nombre: 'Tinta' },
  { valor: '#082e86', nombre: 'Azul Edvanta' },
  { valor: '#031d5c', nombre: 'Azul profundo' },
  { valor: '#0f7480', nombre: 'Turquesa' },
  { valor: '#5e51a8', nombre: 'Lavanda oscuro' },
  { valor: '#4a5a73', nombre: 'Gris' },
  { valor: '#b42318', nombre: 'Rojo' },
  { valor: '#8a5300', nombre: 'Ámbar' },
  { valor: '#1f666c', nombre: 'Verde azulado' },
  { valor: '#6b3fa0', nombre: 'Violeta' },
];

export const PALETA_RESALTADO = [
  { valor: '#fff1b8', nombre: 'Amarillo' },
  { valor: '#ddf3f2', nombre: 'Aqua' },
  { valor: '#eee8fc', nombre: 'Lavanda' },
  { valor: '#e8eefb', nombre: 'Azul claro' },
  { valor: '#fee4e2', nombre: 'Rosa' },
  { valor: '#ffe8cc', nombre: 'Durazno' },
  { valor: '#e9f4f5', nombre: 'Menta' },
  { valor: '#f0f3f8', nombre: 'Gris claro' },
];

export const PALETA_CELDA = [
  { valor: '#f7f9fc', nombre: 'Blanco digital' },
  { valor: '#e8eefb', nombre: 'Azul claro' },
  { valor: '#ddf3f2', nombre: 'Aqua' },
  { valor: '#eee8fc', nombre: 'Lavanda' },
  { valor: '#fff1d6', nombre: 'Ámbar claro' },
  { valor: '#fee4e2', nombre: 'Rosa' },
  { valor: '#f0f3f8', nombre: 'Gris claro' },
  { valor: '#082e86', nombre: 'Azul Edvanta' },
];
