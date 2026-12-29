/**
 * Los cuatro formatos de contenido, con la misma interfaz:
 *   leer(datos, ctx)      normaliza y limpia un borrador (puede estar incompleto)
 *   problemas(datos)      lo que impide publicar: [{ ruta, mensaje }]
 *   textos(datos)         [{ ruta, texto, html, max }] para IA, búsqueda y enlaces
 *   conTexto(datos, ruta, texto)  copia con un texto cambiado
 */
import { ErrorDeDocumento, enlaceSeguro, leerDocumento, mapearTextos, medioSeguro, problemasDeDocumento, recursosDeDocumento, textosDeDocumento } from '../../estudio/documento.js';
import { hojasDeFicha, leerFicha } from '../../estudio/ficha.js';
import { leerMonografia, problemasDeMonografia, textosCitables } from '../../estudio/monografia.js';
import { idsCitados, numerosEn } from '../../estudio/citas.js';
import { leerRuta, ponerRuta, recorrerTextos } from '../../estudio/rutas.js';
import { BLOCK_TYPES, readBlockData } from '../blocks.js';
import { AulaError, badRequest, str } from '../http.js';
import { sanitizeRichText } from '../richtext.js';
import { readLesson } from '../structure.js';
import { limpiarHtml } from './limpieza.js';

const obj = (v) => (v && typeof v === 'object' && !Array.isArray(v) ? v : {});
const texto = (v, max) => (typeof v === 'string' ? v.slice(0, max) : '');

/**
 * Un bloque a medio escribir se guarda sin validar del todo, pero nunca
 * con código: el HTML se limpia y las direcciones javascript: se vacían.
 */
export function sanear(v, clave = '', nivel = 0) {
  if (nivel > 40) return null;
  if (typeof v === 'string') {
    if (/html$/i.test(clave)) return sanitizeRichText(v) || '';
    // eslint-disable-next-line no-control-regex
    return /^[\s\u0000-\u001f]*(javascript|data|vbscript)\s*:/i.test(v) ? '' : v.slice(0, 200000);
  }
  if (Array.isArray(v)) return v.slice(0, 2000).map((x) => sanear(x, clave, nivel + 1));
  if (v && typeof v === 'object') {
    return Object.fromEntries(Object.entries(v).filter(([k]) => !['__proto__', 'constructor', 'prototype'].includes(k)).map(([k, x]) => [k, sanear(x, k, nivel + 1)]));
  }
  return typeof v === 'number' || typeof v === 'boolean' ? v : null;
}

const mensajeDe = (e) => (e instanceof AulaError ? { mensaje: e.message, campo: e.extra?.field ?? e.field ?? null } : null);

/** Las indicaciones de una plantilla («Escribe aquí…») que nadie reemplazó. */
const sinEscribir = (textos) => textos.filter((t) => /(^|>|\s)Escribe aquí\s/.test(t.texto)).map((t) => {
  const plano = t.texto.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
  return { ruta: t.ruta, mensaje: `Falta escribir: «${plano.length > 90 ? `${plano.slice(0, 90).replace(/\s+\S*$/, '')}…` : plano}».` };
});

// ── Clase del aula ──────────────────────────────────────────
const clase = {
  leer(datos) {
    const d = obj(datos);
    const l = readLesson({ ...d, title: d.title });
    const bloques = Array.isArray(d.bloques) ? d.bloques : [];
    if (bloques.length > 200) throw badRequest('Una clase admite como máximo 200 bloques.');
    const vistos = new Set();
    return {
      title: l.title, subtitle: l.subtitle || '', isRequired: l.isRequired, completionRule: l.completionRule,
      minSeconds: l.minSeconds, durationMinutes: l.durationMinutes ?? null,
      bloques: bloques.map((b, i) => {
        if (!BLOCK_TYPES[b?.type]) throw badRequest(`El bloque ${i + 1} tiene un tipo que no existe.`, { field: `bloques.${i}` });
        const id = Number.isSafeInteger(b.id) && b.id > 0 && !vistos.has(b.id) ? b.id : null;
        if (id) vistos.add(id);
        let data;
        try { data = readBlockData(b.type, b.data).data; } catch (e) { if (!mensajeDe(e)) throw e; data = sanear(obj(b.data)); }
        // La clave estable del borrador: une el bloque nuevo con su versión.
        const clave = /^[\w-]{1,40}$/.test(b.clave || '') ? b.clave : null;
        return { id, ...(clave ? { clave } : {}), type: b.type, allowDownload: b.allowDownload === true, data };
      }),
    };
  },
  problemas(d) {
    const p = [];
    if (!d.bloques.length) p.push({ ruta: 'bloques', mensaje: 'La clase no tiene contenido.' });
    d.bloques.forEach((b, i) => {
      try { readBlockData(b.type, b.data); } catch (e) {
        const m = mensajeDe(e); if (!m) throw e;
        p.push({ ruta: `bloques.${i}${m.campo ? `.data.${m.campo}` : ''}`, mensaje: `Bloque ${i + 1} (${BLOCK_TYPES[b.type].label}): ${m.mensaje}` });
      }
    });
    d.bloques.forEach((b, i) => {
      // Su autorización es un dato interno y la clase se guarda tal cual la leen los estudiantes.
      if (b.type === 'documento' && (b.data?.bloques || []).some((x) => x.tipo === 'testimonio')) p.push({ ruta: `bloques.${i}`, mensaje: `Bloque ${i + 1}: los testimonios van en las páginas del sitio, no en una clase.` });
    });
    if (d.completionRule === 'video' && !d.bloques.some((b) => b.type === 'video')) p.push({ ruta: 'completionRule', mensaje: 'La clase se completa al ver un video, pero no tiene ninguno.' });
    p.push(...sinEscribir(clase.textos(d)));
    return p;
  },
  textos(d) {
    const salida = [{ ruta: 'title', texto: d.title, html: false, max: 160 }];
    if (d.subtitle) salida.push({ ruta: 'subtitle', texto: d.subtitle, html: false, max: 300 });
    d.bloques.forEach((b, i) => {
      if (b.type === 'documento') textosDeDocumento(b.data).forEach((t) => salida.push({ ...t, ruta: `bloques.${i}.data.${t.ruta}` }));
      else recorrerTextos(b.data, (t, info) => salida.push({ texto: t, ...info, ruta: `bloques.${i}.data.${info.ruta}`, max: 20000 }));
    });
    return salida;
  },
  /**
   * Para comparar versiones: los párrafos de la sección, y de su documento solo
   * lo que no está en ellos. Así, abrir una sección en el editor (que le crea
   * su documento) no se ve como texto agregado.
   */
  textosParaComparar(d) {
    const salida = clase.textos({ ...d, bloques: d.bloques.map((b) => (b.type === 'experiencia' ? { ...b, data: { ...b.data, secciones: (b.data.secciones || []).map(({ documento: _d, ...s }) => s) } } : b)) });
    d.bloques.forEach((b, i) => {
      if (b.type !== 'experiencia') return;
      (b.data.secciones || []).forEach((s, k) => {
        if (!s.documento) return;
        const parrafos = (s.parrafos || []).join('\n');
        recorrerTextos(s.documento, (t, info) => { if (!parrafos.includes(t.trim())) salida.push({ texto: t, ...info, ruta: `bloques.${i}.data.secciones.${k}.documento.${info.ruta}` }); });
      });
    });
    return salida;
  },
  referenciasCitadas: (d) => idsCitados(d.bloques.filter((b) => b.type === 'documento').flatMap((b) => textosDeDocumento(b.data).map((t) => t.texto))),
  fuentes: (d) => d.bloques.flatMap((b) => (b.type === 'experiencia' ? (b.data.referencias || []).map((r) => ({ cita: r.cita, url: r.url || '' })) : [])),
};

// ── Documento (artículos, guías, landings) ──────────────────
const documento = {
  leer(datos) {
    const d = obj(datos);
    try {
      const doc = leerDocumento(d, { limpiar: limpiarHtml });
      return {
        ...doc,
        resumen: texto(d.resumen, 600), portada: medioSeguro(obj(d.portada).src) ? { src: medioSeguro(d.portada.src), alt: texto(d.portada.alt, 300) } : null,
        autor: texto(d.autor, 160), revisor: texto(d.revisor, 160), revisorUrl: enlaceSeguro(d.revisorUrl),
        relacionados: (Array.isArray(d.relacionados) ? d.relacionados : []).slice(0, 12).map((r) => ({ titulo: texto(r?.titulo, 200), url: enlaceSeguro(r?.url) })).filter((r) => r.titulo && r.url),
        // Fuentes de la lista que el texto no cita con número.
        bibliografia: [...new Set((Array.isArray(d.bibliografia) ? d.bibliografia : []).map(Number).filter((n) => Number.isSafeInteger(n) && n > 0))].slice(0, 200),
      };
    } catch (e) {
      if (e instanceof ErrorDeDocumento) throw badRequest(e.message, { field: e.field });
      throw e;
    }
  },
  problemas(d) {
    const p = [...problemasDeDocumento(d), ...sinEscribir(textosDeDocumento(d))];
    if (d.portada && !d.portada.alt.trim()) p.push({ ruta: 'portada.alt', mensaje: 'Describe la imagen de portada.' });
    return p;
  },
  textos: (d) => [...(d.resumen ? [{ ruta: 'resumen', texto: d.resumen, html: false, max: 600 }] : []), ...textosDeDocumento(d)],
  referenciasCitadas: (d) => [...new Set([...idsCitados(textosDeDocumento(d).map((t) => t.texto)), ...(d.bibliografia || [])])],
  fuentes: () => [],
};

// ── Monografía del vademécum ────────────────────────────────
const monografia = {
  leer: (datos) => leerMonografia(obj(datos)),
  problemas: (d) => problemasDeMonografia(d, { numerosEn }),
  textos(d) {
    const salida = [];
    const { referencias, enlaces, slug, vias, marcas, ...lectura } = d;
    recorrerTextos(lectura, (t, info) => salida.push({ texto: t, ...info, max: 8000 }));
    return salida;
  },
  referenciasCitadas: (d) => [...new Set(d.referencias.map((r) => r.refId).filter(Boolean))],
  fuentes: (d) => d.referencias.map((r) => ({ cita: r.texto, url: r.url || '' })),
  citables: textosCitables,
};

// ── Ficha: textos de una página con diseño propio ───────────
const ETIQUETA = /<[a-z!/]/i;
/** Los textos de una ficha llegan a HTML ya armado (el prerender del sitio): solo lleva etiquetas lo que ya las llevaba, y limpias. */
function sinCodigoNuevo(datos, base) {
  let d = datos;
  for (const h of hojasDeFicha(datos)) {
    const antes = leerRuta(base, h.ruta);
    if (typeof h.texto !== 'string' || h.texto === antes || !ETIQUETA.test(h.texto)) continue;
    if (!ETIQUETA.test(antes || '')) throw badRequest('Este texto no admite etiquetas HTML: escribe solo el texto.', { code: 'campo_protegido', field: h.ruta });
    d = ponerRuta(d, h.ruta, sanitizeRichText(h.texto));
  }
  return d;
}
const ficha = {
  // La forma sale del original (una lista vaciada puede volver a llenarse); los datos de venta se comparan con el borrador vigente.
  leer(datos, { base, original = base, comercial = false }) {
    const r = leerFicha(datos, original, { comercial: true });
    if (!comercial) {
      const venta = (d) => new Map(hojasDeFicha(d).filter((h) => h.clase === 'comercial').map((h) => [h.ruta, h.texto]));
      const [antes, ahora] = [venta(base), venta(r.datos)];
      for (const k of new Set([...antes.keys(), ...ahora.keys()])) if (antes.get(k) !== ahora.get(k)) r.rechazados.push(k);
    }
    if (r.rechazados.length) {
      throw badRequest(`Este cambio no se permite desde aquí: ${r.rechazados.slice(0, 3).join(', ')}. ${comercial ? 'Es un dato técnico de la página.' : 'Los datos técnicos no se editan; precios y condiciones de venta exigen un permiso aparte.'}`, { code: 'campo_protegido', field: r.rechazados[0] });
    }
    return sinCodigoNuevo(r.datos, original);
  },
  problemas: () => [],
  textos: (d) => hojasDeFicha(d).filter((h) => h.clase === 'texto' && typeof h.texto === 'string' && h.texto.trim()).map((h) => ({ ruta: h.ruta, texto: h.texto, html: /<[a-z][^>]*>/i.test(h.texto), max: 20000 })),
  referenciasCitadas: () => [],
  fuentes(d) {
    const salida = [];
    const ver = (v, k) => {
      if (Array.isArray(v)) v.forEach((x) => { if (/^(referencias|fuentes|bibliografia)$/i.test(k)) salida.push(typeof x === 'string' ? { cita: x, url: (x.match(/https?:\/\/\S+/) || [''])[0] } : { cita: x?.texto || x?.cita || x?.titulo || '', url: x?.url || x?.href || '' }); else ver(x, k); });
      else if (v && typeof v === 'object') Object.entries(v).forEach(([kk, x]) => ver(x, kk));
    };
    ver(d, '');
    return salida.filter((r) => r.cita);
  },
};

export const FORMATOS = { clase, documento, monografia, ficha };
export const conTexto = (formato, datos, ruta, nuevo) => ponerRuta(datos, ruta, nuevo);

/** Cambia varios textos a la vez y vuelve a limpiar. */
export function conTextos(formato, datos, cambios, ctx) {
  let d = datos;
  for (const c of cambios) d = ponerRuta(d, c.ruta, c.texto);
  return FORMATOS[formato].leer(d, ctx);
}

/** Direcciones que usa un contenido, para revisar enlaces rotos. */
export function enlacesDe(formato, datos) {
  const urls = new Set(FORMATOS[formato].fuentes(datos).map((r) => r.url).filter(Boolean));
  const deDoc = (doc) => { const r = recursosDeDocumento(doc); r.enlaces.forEach((u) => urls.add(u)); };
  if (formato === 'documento') { deDoc(datos); datos.relacionados.forEach((r) => urls.add(r.url)); }
  else {
    const ver = (v, k = '') => {
      if (typeof v === 'string') {
        if (/^(url|href)$/i.test(k) && enlaceSeguro(v)) urls.add(enlaceSeguro(v));
        for (const m of v.matchAll(/href="([^"]+)"/g)) if (enlaceSeguro(m[1])) urls.add(m[1].replace(/&amp;/g, '&'));
      } else if (Array.isArray(v)) v.forEach((x) => ver(x, k));
      else if (v && typeof v === 'object') Object.entries(v).forEach(([kk, x]) => ver(x, kk));
    };
    ver(formato === 'monografia' ? { ...datos, e: datos.enlaces.map(([, url]) => ({ url })) } : datos);
  }
  return [...urls].filter((u) => /^https?:|^\//i.test(u));
}

export function leerSeo(entrada) {
  const s = obj(entrada);
  const canonica = texto(s.canonica, 500).trim();
  if (canonica && !/^(https:\/\/(www\.)?edvanta\.co)?\/[^\s]*$/i.test(canonica)) throw badRequest('La dirección canónica debe ser una página de Edvanta.', { field: 'seo.canonica' });
  return {
    titulo: str(s.titulo, 'seo.titulo', 'El título para buscadores', { max: 160, optional: true }) || '',
    descripcion: str(s.descripcion, 'seo.descripcion', 'La descripción para buscadores', { max: 400, optional: true }) || '',
    palabraClave: texto(s.palabraClave, 120).trim(),
    imagen: medioSeguro(s.imagen),
    canonica,
    indexar: s.indexar !== false,
  };
}
export { mapearTextos };
