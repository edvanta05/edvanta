/**
 * ============================================================
 *  validar.js — Lo que la IA propone no entra hasta pasar por aquí
 *
 *  RECHAZA (no llega a verse como cambio): citas, DOI, PMID, registros,
 *  enlaces o autores que no estaban; citas que se pierden; textos fuera
 *  de lugar, demasiado largos o que rompen el contenido.
 *  SEÑALA (llega con aviso): cifras, dosis, unidades, normas y negaciones
 *  distintas. No es un juicio clínico: es para que nadie los pase por alto.
 * ============================================================
 */
import { idsCitados, numerosEn } from '../../../estudio/citas.js';
import { leerDocumento, problemasDeDocumento, textosDeDocumento } from '../../../estudio/documento.js';
import { leerRuta } from '../../../estudio/rutas.js';
import { leerSeo, conTextos, FORMATOS } from '../formatos.js';
import { limpiarHtml, textoPlano } from '../limpieza.js';
import { BLOQUES_DE_IA } from './agentes.js';

// ── Qué se envía ────────────────────────────────────────────
/** Datos de una persona: ese texto no sale del servidor. */
const PERSONAL = [/[\w.+-]+@[\w-]+\.\w[\w.-]*/, /(?:\+?57[\s-]?)?\b3\d{2}[\s.-]?\d{3}[\s.-]?\d{4}\b/, /\b(?:c\.\s?c\.|cc|c[eé]dula|historia cl[ií]nica)\s*(?:n[.ºo°]*\s*)?:?\s*\d[\d.]{5,}/i];
export const tieneDatosPersonales = (t) => PERSONAL.some((r) => r.test(String(t || '')));
// Citas, créditos, claves internas y direcciones: no son redacción.
const AJENAS = /(^|\.)(referencias|bibliografia|credito|enlaces)(\.|$)|\.(tone|variante|dibujo|ruta|ubicacion|fuente)$/;

/** Los textos que un agente puede leer y cambiar. */
export function textosParaIA(formato, datos) {
  const testimonios = new Set();
  const marcar = (doc, pre) => (doc?.bloques || []).forEach((b, i) => { if (b.tipo === 'testimonio') testimonios.add(`${pre}bloques.${i}.`); });
  if (formato === 'documento') marcar(datos, '');
  if (formato === 'clase') datos.bloques.forEach((b, i) => { if (b.type === 'documento') marcar(b.data, `bloques.${i}.data.`); });
  const textos = []; let reservados = 0;
  for (const t of FORMATOS[formato].textos(datos)) {
    if (!t.texto.trim() || AJENAS.test(t.ruta)) continue;
    if ([...testimonios].some((p) => t.ruta.startsWith(p)) || tieneDatosPersonales(t.texto)) { reservados += 1; continue; }
    textos.push(t);
  }
  return { textos, reservados };
}

// ── Comparar un texto con otro ──────────────────────────────
const UNIDAD = '(?:mc?g|µg|ug|ng|kg|g|m[lL]|µ[lL]|d[lL]|[lL]|UI|U|mEq|mmol|mol|M|%|°C|mmHg|cm|mm|m²|kcal|horas?|h|min(?:utos)?|d[ií]as?|semanas?|mes(?:es)?|a[nñ]os?|veces|tabletas?|gotas|dosis)(?:\\/(?:kg|d[ií]a|h|min|mL|dL|L|m²|dosis))*';
const CIFRA = new RegExp(`(\\d+(?:[.,]\\d+)*)(?:\\s?(${UNIDAD})(?![\\p{L}\\d]))?`, 'gu');
const NORMA = /(?:resoluci[oó]n|decreto|ley|circular|acuerdo|norma|NTC|ISO|ICH|directiva|reglamento|art[ií]culo)\b[^\d.;\n]{0,25}\d[\w./-]*/gi;
const NEGACION = /(?<!\p{L})(?:no|nunca|jam[aá]s|sin|contraindicad[oa]s?|evit(?:e|es|ar)|suspend(?:a|as|er)|prohibid[oa]s?|excepto|salvo)(?!\p{L})/giu;
const DOI = /10\.\d{4,9}\/[^\s"<>)\]]+/gi;
const IDENT = /(?:PMID:?\s*\d+|PMC\d{4,}|NCT\d{8}|ISBN[:\s]*[\dX-]{10,})/gi;
const URL_ = /(?:https?:\/\/|www\.)[^\s"'<>)\]]+/gi;
const HREF = /(?:href|src)="([^"]*)"/gi;
const AUTORES = /\bet\s+al\b\.?|\(\p{Lu}[\p{L}'-]+(?:\s(?:y|e|&|and)\s\p{Lu}[\p{L}'-]+)?(?:\sy\scol(?:s|aboradores)?\.?)?,?\s(?:19|20)\d{2}[a-z]?\)/gu;

const todo = (t, r) => (String(t).match(r) || []).map((x) => x.toLowerCase().replace(/[.,;]+$/, ''));
const lectura = (t) => textoPlano(t).replace(/\[@\d+\]|\[\d{1,3}(?:\s*[-–,]\s*\d{1,3})*\]/g, ' ');
const resta = (a, b) => { const r = [...b]; return a.filter((x) => { const i = r.indexOf(x); if (i < 0) return true; r.splice(i, 1); return false; }); };
const cifras = (t) => [...lectura(t).matchAll(CIFRA)].map((m) => `${m[1].replace(/,/g, '.')}${m[2] ? ` ${m[2]}` : ''}`);
const enTexto = (l) => [...new Set(l)].slice(0, 4).join(', ');

/** Motivos para no aceptar `despues` en lugar de `antes`. `todoElContenido`: lo que ya estaba escrito en alguna parte. */
export function motivosDeRechazo(antes, despues, { todoElContenido = antes } = {}) {
  const m = [];
  const citasA = new Set(idsCitados([antes])); const citasB = new Set(idsCitados([despues]));
  const numA = new Set(numerosEn(antes)); const numB = new Set(numerosEn(despues));
  const nuevas = [...citasB].filter((x) => !citasA.has(x)).map((x) => `[@${x}]`).concat([...numB].filter((x) => !numA.has(x)).map((x) => `[${x}]`));
  const perdidas = [...citasA].filter((x) => !citasB.has(x)).map((x) => `[@${x}]`).concat([...numA].filter((x) => !numB.has(x)).map((x) => `[${x}]`));
  if (nuevas.length) m.push(`Agregaba una cita que no estaba: ${enTexto(nuevas)}.`);
  if (perdidas.length) m.push(`Quitaba una cita: ${enTexto(perdidas)}.`);
  const base = String(todoElContenido).toLowerCase();
  const inventados = (r, nombre) => { const x = todo(despues, r).filter((y) => !base.includes(y)); if (x.length) m.push(`Agregaba ${nombre} que no estaba: ${enTexto(x)}.`); };
  inventados(DOI, 'un DOI'); inventados(IDENT, 'un identificador'); inventados(URL_, 'una dirección');
  const enlaces = (t) => [...String(t).matchAll(HREF)].map((x) => x[1].toLowerCase());
  const otros = enlaces(despues).filter((h) => !enlaces(antes).includes(h));
  if (otros.length && !m.some((x) => x.includes('dirección'))) m.push(`Agregaba un enlace que no estaba: ${enTexto(otros)}.`);
  if (resta(todo(despues, AUTORES), todo(antes, AUTORES)).length) m.push('Agregaba autores de un estudio que no estaban.');
  return m;
}

/** Lo que una persona debe mirar con cuidado antes de aprobar. */
export function senales(antes, despues) {
  const s = [];
  const a = lectura(antes); const b = lectura(despues);
  const salen = resta(cifras(antes), cifras(despues)); const entran = resta(cifras(despues), cifras(antes));
  if (salen.length || entran.length) s.push({ tipo: 'cifra', mensaje: `Cambian cifras o dosis: ${salen.length ? `estaba ${enTexto(salen)}` : 'no estaba'}${entran.length ? `; ahora ${enTexto(entran)}` : ' y ya no está'}.` });
  const na = todo(a, NORMA); const nb = todo(b, NORMA);
  if (resta(na, nb).length || resta(nb, na).length) s.push({ tipo: 'norma', mensaje: `Cambia una norma citada: ${enTexto([...resta(na, nb), ...resta(nb, na)])}.` });
  const ga = todo(a, NEGACION); const gb = todo(b, NEGACION);
  if (resta(ga, gb).length || resta(gb, ga).length) s.push({ tipo: 'negacion', mensaje: 'Cambia una negación o una advertencia. Comprueba que diga lo mismo.' });
  if (a.length > 200 && b.length < a.length * 0.5) s.push({ tipo: 'recorte', mensaje: 'El texto quedó en menos de la mitad. Comprueba que no falte nada.' });
  const ea = [...String(antes).matchAll(HREF)].length; const eb = [...String(despues).matchAll(HREF)].length;
  if (eb < ea) s.push({ tipo: 'enlace', mensaje: 'Se quitó un enlace.' });
  return s;
}

// ── La respuesta completa ───────────────────────────────────
const str = (v, max) => (typeof v === 'string' ? v.trim().slice(0, max) : '');
const claves = (lista) => new Set(lista.map((p) => `${p.ruta}|${p.mensaje}`));
export const clavesDeBloque = (formato, datos) => (['documento', 'clase'].includes(formato) ? datos.bloques.map((b, i) => String(b.clave || b.id || `n${i}`)) : []);

/** Pone un bloque de documento después del que se indica (al final, si ya no está). */
export function conBloque(formato, datos, { bloque, despuesDe }, ctx) {
  const i = clavesDeBloque(formato, datos).indexOf(String(despuesDe));
  const nuevo = formato === 'clase' ? { id: null, clave: `ia-${bloque.id}`.slice(0, 40), type: 'documento', allowDownload: false, data: { v: 1, bloques: [bloque] } } : bloque;
  const bloques = [...datos.bloques]; bloques.splice(i < 0 ? bloques.length : i + 1, 0, nuevo);
  return FORMATOS[formato].leer({ ...datos, bloques }, ctx);
}

/**
 * De la respuesta del modelo a una propuesta que se puede mostrar.
 * Trabaja sobre una copia: `datos` no se toca.
 */
export function validarRespuesta({ formato, datos, seo = {}, textos, respuesta }) {
  const ctx = { base: datos, comercial: false };
  const r = respuesta && typeof respuesta === 'object' ? respuesta : {};
  const arr = (x) => (Array.isArray(x) ? x : []);
  const porRuta = new Map(textos.map((t) => [t.ruta, t]));
  const todoElContenido = JSON.stringify(datos).replace(/\\"/g, '"');
  const problemasAntes = claves(FORMATOS[formato].problemas(datos));
  const cambios = []; const descartados = []; const vistos = new Set();
  const fuera = (ruta, motivo, propuesto) => descartados.push({ ruta, motivo, propuesto: str(propuesto, 1500) });

  for (const c of arr(r.cambios).slice(0, 2000)) {
    const ruta = str(c?.ruta, 400); const t = porRuta.get(ruta); let despues = str(c?.texto, 200000);
    if (!t) { if (ruta) fuera(ruta, 'Señalaba un texto que no existe.', despues); continue; }
    if (vistos.has(ruta)) continue; vistos.add(ruta);
    if (!despues) { fuera(ruta, 'Dejaba el texto vacío.', ''); continue; }
    if (t.html) despues = limpiarHtml(despues);
    else if (/<\/?[a-z][^>]*>/i.test(despues) && !/<\/?[a-z][^>]*>/i.test(t.texto)) { fuera(ruta, 'Agregaba código a un texto simple.', despues); continue; }
    if (despues === t.texto.trim()) continue;
    if (t.max && despues.length > t.max) { fuera(ruta, `Quedaba más largo de lo permitido (${t.max} caracteres).`, despues); continue; }
    const no = motivosDeRechazo(t.texto, despues, { todoElContenido });
    if (tieneDatosPersonales(despues)) no.push('Agregaba datos de contacto o de una persona.');
    if (no.length) { fuera(ruta, no.join(' '), despues); continue; }
    // El formato tiene la última palabra: limpia, recorta y no admite problemas nuevos.
    let limpio;
    try {
      const nuevo = conTextos(formato, datos, [{ ruta, texto: despues }], ctx);
      limpio = leerRuta(nuevo, ruta);
      const peor = FORMATOS[formato].problemas(nuevo).find((p) => !problemasAntes.has(`${p.ruta}|${p.mensaje}`));
      if (peor) { fuera(ruta, `Rompía el contenido: ${peor.mensaje}`, despues); continue; }
    } catch (e) { fuera(ruta, e.status ? e.message : 'El formato no lo admite.', despues); continue; }
    if (typeof limpio !== 'string' || !limpio.trim() || limpio === t.texto) continue;
    cambios.push({ id: `c${cambios.length + 1}`, tipo: 'texto', ruta, html: t.html, antes: t.texto, despues: limpio, motivo: str(c.motivo, 600), alertas: senales(t.texto, limpio) });
  }

  if (r.seo && typeof r.seo === 'object') {
    const propuesto = leerSeo({ ...seo, ...Object.fromEntries(['titulo', 'descripcion', 'palabraClave'].map((k) => [k, str(r.seo[k], 1000)])) });
    const visible = `${todoElContenido} ${JSON.stringify(seo)}`;
    for (const k of ['titulo', 'descripcion', 'palabraClave']) {
      const antes = seo[k] || ''; const despues = propuesto[k] || '';
      if (!despues || despues === antes) continue;
      const no = motivosDeRechazo('', despues, { todoElContenido: visible });
      if (no.length) { fuera(`seo.${k}`, no.join(' '), despues); continue; }
      const sinRespaldo = cifras(despues).filter((x) => !lectura(todoElContenido).replace(/,/g, '.').includes(x.split(' ')[0]));
      cambios.push({ id: `s${k}`, tipo: 'seo', ruta: k, antes, despues, motivo: str(r.seo.motivo, 600), alertas: sinRespaldo.length ? [{ tipo: 'cifra', mensaje: `La página no dice ${enTexto(sinRespaldo)}.` }] : [] });
    }
  }

  arr(r.bloques).slice(0, 5).forEach((b, i) => {
    const donde = `bloque ${i + 1}`;
    if (!BLOQUES_DE_IA.includes(b?.tipo)) { fuera(donde, 'Proponía un tipo de bloque no admitido.', ''); return; }
    try {
      const doc = leerDocumento({ v: 1, bloques: [{ tipo: b.tipo, datos: b.datos }] }, { limpiar: limpiarHtml });
      const dichos = textosDeDocumento(doc).map((t) => t.texto); const junto = dichos.join('\n');
      const no = motivosDeRechazo(todoElContenido, junto, { todoElContenido }).filter((m) => !m.startsWith('Quitaba'));
      const mal = problemasDeDocumento(doc)[0];
      if (mal) no.push(mal.mensaje.replace(/^Bloque 1 /, ''));
      if (tieneDatosPersonales(junto)) no.push('Incluía datos de contacto o de una persona.');
      if (no.length) { fuera(donde, no.join(' '), junto); return; }
      const cuerpo = lectura(todoElContenido).replace(/,/g, '.');
      const sinRespaldo = cifras(junto).filter((x) => !cuerpo.includes(x.split(' ')[0]));
      const cambio = { id: `b${i + 1}`, tipo: 'bloque', bloque: doc.bloques[0], despuesDe: str(b.despuesDe, 60), motivo: str(b.motivo, 600), alertas: sinRespaldo.length ? [{ tipo: 'cifra', mensaje: `El texto no dice ${enTexto(sinRespaldo)}.` }] : [] };
      conBloque(formato, datos, cambio, ctx);
      cambios.push(cambio);
    } catch (e) { fuera(donde, e.message?.slice(0, 200) || 'El bloque no es válido.', ''); }
  });

  const FUENTES = ['pubmed', 'europepmc', 'crossref', 'clinicaltrials'];
  return {
    cambios, descartados,
    advertencias: arr(r.advertencias).slice(0, 40).map((a) => ({ ruta: porRuta.has(a?.ruta) ? a.ruta : null, mensaje: str(a?.mensaje, 1000), de: 'agente' })).filter((a) => a.mensaje),
    // Lo que se busca fuera tampoco lleva datos de nadie.
    busquedas: arr(r.busquedas).slice(0, 3).map((b) => ({ fuente: FUENTES.includes(b?.fuente) ? b.fuente : 'pubmed', consulta: str(b?.consulta, 200), para: str(b?.para, 400) })).filter((b) => b.consulta.length > 2 && !tieneDatosPersonales(b.consulta)),
  };
}
