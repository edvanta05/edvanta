/**
 * ============================================================
 *  documento.js — El documento del editor universal
 *
 *  { v: 1, bloques: [{ id, tipo, datos }] }
 *
 *  `leerDocumento` normaliza y recorta (nunca lanza por algo incompleto:
 *  un borrador puede estarlo); `problemasDeDocumento` dice qué falta para
 *  publicar. El HTML con formato se limpia con la función `limpiar` que
 *  entrega quien llama: sanitize-html en el servidor, DOMPurify en el
 *  navegador. Aquí no hay dependencias.
 * ============================================================
 */
import { BLOQUES, datosNuevos } from './bloques.js';

export const VERSION_DOCUMENTO = 1;
export const MAX_BLOQUES = 300;

export class ErrorDeDocumento extends Error {
  constructor(message, field = 'bloques') { super(message); this.field = field; }
}

const esObjeto = (v) => v && typeof v === 'object' && !Array.isArray(v);
const cadena = (v, max) => (typeof v === 'string' ? v : typeof v === 'number' ? String(v) : '').replace(/\r\n?/g, '\n').slice(0, max);
let semilla = 0;
export const nuevoId = () => {
  semilla = (semilla + 1) % 1e6;
  return `b${Date.now().toString(36)}${semilla.toString(36)}${Math.floor(Math.random() * 1296).toString(36)}`;
};

/** Enlace seguro: web, correo, teléfono, ancla o ruta del sitio. */
export function enlaceSeguro(v) {
  const t = cadena(v, 2048).trim();
  if (/^(https?:\/\/[^\s]+|mailto:[^\s]+|tel:[+\d\s()-]+|#[\w-]+)$/i.test(t)) return t;
  return /^\/(?!\/)[^\s\\]*$/.test(t) ? t : '';
}
/** Archivo: de la biblioteca (medio:<clave>) o una ruta del propio sitio. */
export function medioSeguro(v) {
  const t = cadena(v, 1024).trim();
  if (/^medio:[0-9a-f-]{36}$/i.test(t)) return t.toLowerCase();
  return /^\/(?!\/)[^\s\\]*$/.test(t) && !t.startsWith('/api/') ? t : '';
}
export function videoDe(url) {
  const t = String(url || '');
  const yt = /^https:\/\/(?:www\.|m\.)?(?:youtube\.com\/(?:watch\?(?:[^#]*&)?v=|embed\/|shorts\/|live\/)|youtu\.be\/|youtube-nocookie\.com\/embed\/)([\w-]{11})(?:[?&#/]|$)/i.exec(t);
  if (yt) return { proveedor: 'youtube', id: yt[1], src: `https://www.youtube-nocookie.com/embed/${yt[1]}` };
  const vi = /^https:\/\/(?:www\.|player\.)?vimeo\.com\/(?:video\/)?(\d{5,12})(?:[/?#]|$)/i.exec(t);
  return vi ? { proveedor: 'vimeo', id: vi[1], src: `https://player.vimeo.com/video/${vi[1]}` } : null;
}

function leerCampo(c, v, limpiar) {
  switch (c.clase) {
    case 'texto': return cadena(v, c.max || 500).replace(/\s*\n\s*/g, ' ');
    case 'largo': return cadena(v, c.max || 4000);
    case 'html': return limpiar(cadena(v, 200000));
    case 'enlace': return enlaceSeguro(v);
    case 'medio': return medioSeguro(v);
    case 'si': return v === true;
    case 'opcion': return c.opciones.some(([k]) => k === String(v)) ? String(v) : c.defecto;
    case 'numero': {
      if (v === '' || v === null || v === undefined) return null;
      let n = Number(v);
      if (!Number.isFinite(n)) return null;
      if (c.entero) n = Math.round(n);
      return Math.min(c.max ?? n, Math.max(c.min ?? n, n));
    }
    case 'textos': return (Array.isArray(v) ? v : []).slice(0, c.maximo).map((t) => cadena(t, c.max || 500).replace(/\s*\n\s*/g, ' '));
    case 'filas': return (Array.isArray(v) ? v : []).slice(0, c.maximo).filter(Array.isArray).map((f) => f.slice(0, 10).map((t) => cadena(t, c.max || 1500)));
    case 'lista': return (Array.isArray(v) ? v : []).slice(0, c.maximo).filter(esObjeto).map((x) => leerCampos(c.de, x, limpiar));
    default: return null;
  }
}
const leerCampos = (campos, datos, limpiar) => Object.fromEntries(campos.map((c) => [c.campo, leerCampo(c, datos?.[c.campo], limpiar)]));

export function leerDocumento(entrada, { limpiar } = {}) {
  if (typeof limpiar !== 'function') throw new Error('leerDocumento necesita la función que limpia el HTML.');
  const bloques = Array.isArray(entrada?.bloques) ? entrada.bloques : [];
  if (bloques.length > MAX_BLOQUES) throw new ErrorDeDocumento(`Un contenido admite como máximo ${MAX_BLOQUES} bloques. Divídelo en varios.`);
  const ids = new Set();
  return {
    v: VERSION_DOCUMENTO,
    bloques: bloques.map((b, i) => {
      const def = BLOQUES[b?.tipo];
      if (!def) throw new ErrorDeDocumento(`El bloque ${i + 1} tiene un tipo que no existe.`, `bloques.${i}.tipo`);
      let id = /^[\w-]{1,40}$/.test(b.id || '') && !ids.has(b.id) ? b.id : nuevoId();
      while (ids.has(id)) id = nuevoId();
      ids.add(id);
      const datos = leerCampos(def.campos, b.datos, limpiar);
      if (b.tipo === 'tabla') {
        const n = Math.max(1, datos.columnas.length);
        datos.filas = datos.filas.map((f) => Array.from({ length: n }, (_, k) => f[k] ?? ''));
      }
      return { id, tipo: b.tipo, datos };
    }),
  };
}

const vacioHtml = (h) => !String(h || '').replace(/<[^>]*>/g, '').replace(/&nbsp;/g, ' ').trim();

function faltantes(campos, datos, ruta, salida) {
  for (const c of campos) {
    const v = datos?.[c.campo];
    const donde = `${ruta}.${c.campo}`;
    if (c.clase === 'lista') {
      if (c.obligatorio && (v?.length || 0) < (c.minimo || 1)) salida.push({ ruta: donde, mensaje: `«${c.etiqueta}» necesita al menos ${c.minimo || 1}.` });
      (v || []).forEach((x, i) => faltantes(c.de, x, `${donde}.${i}`, salida));
    } else if (c.clase === 'textos') {
      if (c.obligatorio && (v || []).filter((t) => t.trim()).length < (c.minimo || 1)) salida.push({ ruta: donde, mensaje: `«${c.etiqueta}» necesita al menos ${c.minimo || 1}.` });
    } else if (c.clase === 'filas') {
      if (c.obligatorio && !(v || []).some((f) => f.some((t) => t.trim()))) salida.push({ ruta: donde, mensaje: 'La tabla no tiene datos.' });
    } else if (c.obligatorio) {
      const falta = c.clase === 'html' ? vacioHtml(v) : v === null || v === undefined || String(v).trim() === '';
      if (falta) salida.push({ ruta: donde, mensaje: `Falta «${c.etiqueta}».` });
    }
  }
}

/** Lo que impide publicar: [{ ruta, mensaje }]. */
export function problemasDeDocumento(doc) {
  const salida = [];
  if (!doc?.bloques?.length) return [{ ruta: 'bloques', mensaje: 'El contenido está vacío.' }];
  doc.bloques.forEach((b, i) => {
    const def = BLOQUES[b.tipo];
    const propios = [];
    faltantes(def.campos, b.datos, `bloques.${i}.datos`, propios);
    const d = b.datos;
    if (b.tipo === 'video' && d.url && !videoDe(d.url)) propios.push({ ruta: `bloques.${i}.datos.url`, mensaje: 'Usa un enlace de YouTube o Vimeo.' });
    if (b.tipo === 'pregunta' && !d.opciones.some((o) => o.correcta)) propios.push({ ruta: `bloques.${i}.datos.opciones`, mensaje: 'Marca al menos una opción correcta.' });
    if (b.tipo === 'hero' && d.src && !d.alt) propios.push({ ruta: `bloques.${i}.datos.alt`, mensaje: 'Describe la imagen de la portada.' });
    if (b.tipo === 'hero' && Boolean(d.boton) !== Boolean(d.url)) propios.push({ ruta: `bloques.${i}.datos.url`, mensaje: 'El botón necesita texto y enlace.' });
    if (b.tipo === 'flujo') {
      const claves = d.nodos.map((n) => n.id);
      if (new Set(claves).size !== claves.length) propios.push({ ruta: `bloques.${i}.datos.nodos`, mensaje: 'Hay dos pasos con la misma clave.' });
      if (d.conexiones.some((c) => !claves.includes(c.de) || !claves.includes(c.a))) propios.push({ ruta: `bloques.${i}.datos.conexiones`, mensaje: 'Una conexión usa una clave que no existe.' });
    }
    salida.push(...propios.map((p) => ({ ...p, mensaje: `Bloque ${i + 1} (${def.etiqueta}): ${p.mensaje}` })));
  });
  return salida;
}

const RECORRIBLES = new Set(['texto', 'largo', 'html']);
/**
 * Recorre los textos en el orden en que se leen. `fn(texto, info)` puede
 * devolver otro texto (se usa para numerar citas y aplicar propuestas).
 */
export function mapearTextos(doc, fn) {
  const deCampos = (campos, datos, ruta) => Object.fromEntries(campos.map((c) => {
    const v = datos[c.campo];
    const r = `${ruta}.${c.campo}`;
    if (c.interno || c.codigo) return [c.campo, v];
    if (RECORRIBLES.has(c.clase)) return [c.campo, v ? fn(v, { ruta: r, html: c.clase === 'html', max: c.max || 200000 }) ?? v : v];
    if (c.clase === 'textos') return [c.campo, v.map((t, i) => (t ? fn(t, { ruta: `${r}.${i}`, html: false, max: c.max || 500 }) ?? t : t))];
    if (c.clase === 'filas') return [c.campo, v.map((f, i) => f.map((t, j) => (t ? fn(t, { ruta: `${r}.${i}.${j}`, html: false, max: c.max || 1500 }) ?? t : t)))];
    if (c.clase === 'lista') return [c.campo, v.map((x, i) => deCampos(c.de, x, `${r}.${i}`))];
    return [c.campo, v];
  }));
  return { ...doc, bloques: doc.bloques.map((b, i) => {
    // En un diagrama, las claves de los pasos no son texto.
    if (b.tipo === 'flujo') {
      const d = deCampos(BLOQUES.flujo.campos, b.datos, `bloques.${i}.datos`);
      return { ...b, datos: { ...d, nodos: d.nodos.map((n, k) => ({ ...n, id: b.datos.nodos[k].id })), conexiones: d.conexiones.map((n, k) => ({ ...n, de: b.datos.conexiones[k].de, a: b.datos.conexiones[k].a })) } };
    }
    return { ...b, datos: deCampos(BLOQUES[b.tipo].campos, b.datos, `bloques.${i}.datos`) };
  }) };
}

export function textosDeDocumento(doc) {
  const salida = [];
  mapearTextos(doc, (texto, info) => { if (!/\.nodos\.\d+\.id$|\.conexiones\.\d+\.(de|a)$/.test(info.ruta)) salida.push({ ...info, texto }); return texto; });
  return salida;
}

/** Direcciones y archivos que usa el documento. */
export function recursosDeDocumento(doc) {
  const enlaces = new Set();
  const medios = new Set();
  const ver = (campos, datos) => campos.forEach((c) => {
    const v = datos[c.campo];
    if (c.clase === 'enlace' && v) enlaces.add(v);
    if (c.clase === 'medio' && v) medios.add(v);
    if (c.clase === 'html' && v) for (const m of v.matchAll(/href="([^"]+)"/g)) enlaces.add(m[1].replace(/&amp;/g, '&'));
    if (c.clase === 'lista') v.forEach((x) => ver(c.de, x));
  });
  doc.bloques.forEach((b) => ver(BLOQUES[b.tipo].campos, b.datos));
  return { enlaces: [...enlaces], medios: [...medios] };
}

export const componentesDe = (doc) => doc.bloques.filter((b) => b.tipo === 'componente').map((b) => b.datos.plantillaId).filter(Boolean);
/** Pone los bloques de cada componente en su lugar. */
export function expandirComponentes(doc, porId) {
  return { ...doc, bloques: doc.bloques.flatMap((b) => (b.tipo === 'componente' ? (porId.get(b.datos.plantillaId)?.bloques || []).map((x) => ({ ...x, id: `${b.id}-${x.id}`.slice(0, 40) })) : [b])) };
}

export const bloqueNuevo = (tipo) => ({ id: nuevoId(), tipo, datos: datosNuevos(tipo) });
