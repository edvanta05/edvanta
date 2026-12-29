/**
 * ============================================================
 *  ficha.js — Textos editables de una página con diseño propio
 *
 *  Una comunidad, una herramienta o una ruta de Edvanta Contigo tienen su
 *  diseño en el código. Studio cambia sus TEXTOS, no su estructura: se
 *  parte del objeto original (`base`) y solo se aceptan cambios en hojas
 *  de texto. Identificadores, direcciones y claves técnicas no se tocan;
 *  precios y enlaces comerciales exigen un permiso aparte.
 * ============================================================
 */
import { enlaceSeguro } from './documento.js';

const TECNICA = /^(id|slug|tipo|kind|icono|icon|clave|key|codigo|color|tono|formato|imagen|image|img|src|foto|video|videoId|poster|portada|componente|categoria|category|cluster|marca|estado|activo|fecha|date|orden|ancho|alto|class|className|lang|idioma)$/i;
const COMERCIAL = /(precio|price|costo|valor_?cop|valor_?usd|moneda|currency|descuento|discount|oferta|cupon|hotmart|checkout|comision|afiliad|sku|producto|plan_?id)/i;
const ENLACE = /^(url|href|to|ruta|link|enlace|cta_?url|destino)$/i;

/** 'texto' | 'enlace' | 'comercial' | null (no se edita) */
export function claseDeClave(clave, valor) {
  if (COMERCIAL.test(clave)) return 'comercial';
  if (TECNICA.test(clave)) return null;
  if (typeof valor === 'number' || typeof valor === 'boolean') return null;
  if (ENLACE.test(clave)) return 'enlace';
  if (typeof valor === 'string' && /^(https?:\/\/|\/[a-z0-9])/i.test(valor) && !/\s/.test(valor)) return 'enlace';
  return 'texto';
}

const esObj = (v) => v && typeof v === 'object' && !Array.isArray(v);

/**
 * Reconstruye la ficha sobre su base. `rechazados` dice qué se ignoró.
 * Una lista de textos puede crecer o encoger; una de objetos conserva su
 * cantidad (los elementos llevan ids y rutas que el código espera).
 */
export function leerFicha(entrada, base, { comercial = false, enlaces = true } = {}) {
  const rechazados = [];
  const distinto = (a, b) => JSON.stringify(a ?? null) !== JSON.stringify(b ?? null);
  const ver = (nuevo, viejo, ruta, clave, zona, fija = false) => {
    const clase = claseDeClave(clave, viejo);
    const area = zona === 'comercial' || clase === 'comercial' ? 'comercial' : clase;
    if (Array.isArray(viejo)) {
      if (!Array.isArray(nuevo)) { if (nuevo !== undefined) rechazados.push(ruta); return viejo; }
      if (viejo.length && viejo.every((x) => typeof x === 'string')) {
        if (area === null || (area === 'comercial' && !comercial)) { if (distinto(nuevo, viejo)) rechazados.push(ruta); return viejo; }
        // Un par [dato, texto] o las opciones de una pregunta: su cantidad la espera el código.
        if ((fija || clave === 'opciones') && (nuevo.length !== viejo.length || nuevo.some((x) => typeof x !== 'string' || !x.trim()))) { rechazados.push(ruta); return viejo; }
        return nuevo.filter((x) => typeof x === 'string').slice(0, 80).map((t) => (area === 'enlace' ? enlaceSeguro(t) : t.slice(0, 8000))).filter((t) => t.trim());
      }
      if (nuevo.length !== viejo.length) rechazados.push(ruta);
      const pares = viejo.every(Array.isArray);
      return viejo.map((x, i) => ver(nuevo[i], x, `${ruta}.${i}`, clave, area === 'comercial' ? 'comercial' : zona, pares));
    }
    if (esObj(viejo)) {
      if (!esObj(nuevo)) { if (nuevo !== undefined) rechazados.push(ruta); return viejo; }
      return Object.fromEntries(Object.entries(viejo).map(([k, v]) => [k, ver(nuevo[k], v, ruta ? `${ruta}.${k}` : k, k, area === 'comercial' ? 'comercial' : zona)]));
    }
    if (nuevo === undefined || nuevo === viejo) return viejo;
    if (area === null || (area === 'comercial' && !comercial) || (area === 'enlace' && !enlaces)) { rechazados.push(ruta); return viejo; }
    if (typeof viejo === 'number') { const n = Number(nuevo); if (nuevo === '' || !Number.isFinite(n) || n < 0) { rechazados.push(ruta); return viejo; } return n; }
    if (typeof viejo !== 'string' || typeof nuevo !== 'string') { rechazados.push(ruta); return viejo; }
    if (area === 'enlace') { const u = enlaceSeguro(nuevo); if (!u) { rechazados.push(ruta); return viejo; } return u; }
    return nuevo.slice(0, 20000);
  };
  return { datos: ver(entrada, base, '', '', null), rechazados };
}

/** Las hojas editables, para armar el formulario y para la IA. */
export function hojasDeFicha(datos) {
  const salida = [];
  const ver = (v, ruta, clave, zona) => {
    const clase = zona === 'comercial' ? 'comercial' : claseDeClave(clave, v);
    if (Array.isArray(v)) v.forEach((x, i) => ver(x, ruta ? `${ruta}.${i}` : String(i), clave, clase === 'comercial' ? 'comercial' : zona));
    else if (esObj(v)) Object.entries(v).forEach(([k, x]) => ver(x, ruta ? `${ruta}.${k}` : k, k, clase === 'comercial' && ruta ? 'comercial' : zona));
    else if (clase && v !== null && v !== undefined && (typeof v === 'string' || clase === 'comercial')) salida.push({ ruta, clave, clase, texto: v });
  };
  ver(datos, '', '', null);
  return salida;
}
