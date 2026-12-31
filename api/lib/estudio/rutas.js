/** Leer y escribir por ruta («secciones.2.parrafos.0») y recorrer textos. */
const PROHIBIDAS = new Set(['__proto__', 'prototype', 'constructor']);
const partes = (r) => String(r).split('.');

export function leerRuta(obj, ruta) {
  return partes(ruta).reduce((o, k) => (o !== null && o !== undefined && !PROHIBIDAS.has(k) && Object.prototype.hasOwnProperty.call(o, k) ? o[k] : undefined), obj);
}

/** Copia con el valor cambiado; solo sobre rutas que ya existen. */
export function ponerRuta(obj, ruta, valor) {
  const ks = partes(ruta);
  if (ks.some((k) => PROHIBIDAS.has(k)) || leerRuta(obj, ruta) === undefined) return obj;
  // Se copia solo el camino: lo demás conserva su identidad (y puede tener funciones).
  const de = (o) => (Array.isArray(o) ? [...o] : { ...o });
  const copia = de(obj);
  let o = copia;
  for (const k of ks.slice(0, -1)) { o[k] = de(o[k]); o = o[k]; }
  o[ks[ks.length - 1]] = valor;
  return copia;
}

// Claves que nunca son texto de lectura.
const NO_TEXTO = new Set(['id', 'v', 'type', 'tipo', 'icono', 'tono', 'url', 'href', 'src', 'fileId', 'slug', 'estiloCitas', 'provider', 'videoId', 'embedUrl', 'hash', 'source', 'layout', 'size', 'despuesDe', 'marks', 'forma', 'voz', 'audio', 'actualizado', 'reviewedAt', 'revisor', 'revisorUrl', 'segundoRevisor', 'autor', 'atc', 'smiles', 'formula', 'grupo', 'latex', 'keywords', 'fuentes', 'licencia', 'pais', 'level']);

/** Recorre cada texto de lectura: fn(texto, { ruta, html }). */
export function recorrerTextos(valor, fn, { ruta = '', clave = '', excluir = NO_TEXTO } = {}) {
  if (typeof valor === 'string') { if (valor.trim()) fn(valor, { ruta, html: /html$/i.test(clave) }); return; }
  if (Array.isArray(valor)) { valor.forEach((x, i) => recorrerTextos(x, fn, { ruta: ruta ? `${ruta}.${i}` : String(i), clave, excluir })); return; }
  if (valor && typeof valor === 'object') {
    for (const [k, x] of Object.entries(valor)) {
      if (excluir.has(k)) continue;
      // Una sección escrita con el editor visual manda sobre sus párrafos.
      if (k === 'parrafos' && valor.documento) continue;
      recorrerTextos(x, fn, { ruta: ruta ? `${ruta}.${k}` : k, clave: k, excluir });
    }
  }
}
