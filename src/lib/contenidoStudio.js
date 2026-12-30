/**
 * ============================================================
 *  contenidoStudio.js — Lo publicado en Edvanta Studio, en el sitio
 *
 *  La página se pinta siempre con lo que trae el sitio; lo publicado en
 *  Studio llega después y lo reemplaza. Si la API tarda, falla o no tiene
 *  nada, todo sigue como estaba y sin avisos.
 *
 *  Lo que ya estaba publicado cuando se compiló el sitio viene dentro del
 *  propio HTML (#edvanta-studio, scripts/lib/contenido-studio.mjs): esa
 *  página se pinta bien desde el primer momento.
 *
 *  No importa nada de src/studio: el editor no viaja en el paquete público.
 * ============================================================
 */
import { useEffect, useMemo, useState } from 'react';
import { apiUrl } from '../config/api';
import { definirSeoPublicado } from '../utils/seo';
import { aplicarCambios, relacionesDe } from './studio/fichas.js';

const ESPERA_MS = 1500;
const VIGENCIA_MS = 60_000;
const memoria = new Map();
const enCurso = new Map();

const claveDe = (tipo, slug) => (tipo && slug ? `${tipo}/${String(slug).replace(/^\/+/, '')}` : null);

/** «medio:<clave>» de la biblioteca → dirección pública. */
export const urlDeMedio = (src) => (/^medio:/.test(String(src || '')) ? apiUrl(`/api/contenido/medio/${src.slice(6)}`) : src || '');

let leido = false;
function embebido() {
  if (leido || typeof document === 'undefined') return;
  leido = true;
  try {
    const c = JSON.parse(document.getElementById('edvanta-studio')?.textContent || 'null');
    // Vence de inmediato: se muestra ya y se consulta si hay algo más nuevo.
    if (c?.tipo && c.slug) memoria.set(/^\/p\//.test(c.ruta) ? claveDe('p', c.slug) : claveDe(c.tipo, c.slug), { valor: c, hasta: 0 });
  } catch { /* sin contenido incrustado */ }
}

async function pedir(ruta) {
  const corte = new AbortController();
  const reloj = setTimeout(() => corte.abort(), ESPERA_MS);
  try {
    // no-cache: quien acaba de publicar y abre su página ve el cambio, no la copia de hace un minuto.
    const r = await fetch(apiUrl(ruta), { signal: corte.signal, credentials: 'omit', cache: 'no-cache' });
    return r.ok ? await r.json() : null;
  } catch { return null; } finally { clearTimeout(reloj); }
}

/** Lo publicado de una página, o null. Nunca lanza. El tipo «p» busca por dirección: /p/<slug>. */
export async function leerPublicado(tipo, slug) {
  embebido();
  const clave = claveDe(tipo, slug);
  if (!clave) return null;
  const guardado = memoria.get(clave);
  if (guardado && guardado.hasta > Date.now()) return guardado.valor;
  if (!enCurso.has(clave)) {
    enCurso.set(clave, pedir(`/api/contenido/${clave.split('/').map(encodeURIComponent).join('/')}`).then((r) => {
      enCurso.delete(clave);
      // Sin respuesta válida se conserva lo que ya se mostraba.
      if (!r || !('contenido' in r)) { memoria.set(clave, { valor: guardado?.valor ?? null, hasta: Date.now() + VIGENCIA_MS }); return guardado?.valor ?? null; }
      const c = r.contenido && (tipo === 'p' || r.contenido.tipo === tipo) ? r.contenido : null;
      const valor = c && guardado?.valor?.publicadoEn === c.publicadoEn && JSON.stringify(guardado.valor.enlazadoDesde) === JSON.stringify(c.enlazadoDesde) ? guardado.valor : c;
      memoria.set(clave, { valor, hasta: Date.now() + VIGENCIA_MS });
      return valor;
    }));
  }
  return enCurso.get(clave);
}

/** { contenido, listo }: `listo` es falso solo mientras se espera la primera respuesta. */
export function usePublicado(tipo, slug) {
  embebido();
  const clave = claveDe(tipo, slug);
  const inicial = () => { const m = clave ? memoria.get(clave) : null; return { clave, contenido: m?.valor ?? null, listo: !clave || Boolean(m) }; };
  const [estado, setEstado] = useState(inicial);
  useEffect(() => {
    if (!clave) return undefined;
    let vivo = true;
    leerPublicado(tipo, slug).then((contenido) => {
      if (vivo) setEstado((e) => (e.clave === clave && e.listo && e.contenido === contenido ? e : { clave, contenido, listo: true }));
    });
    return () => { vivo = false; };
  }, [clave]); // eslint-disable-line react-hooks/exhaustive-deps
  return estado.clave === clave ? estado : inicial();
}

/**
 * Los textos de una página con diseño propio. `slug` es su dirección sin la
 * primera barra («comunidades/hipotiroidismo»); `original`, el objeto del
 * código. Devuelve el mismo objeto mientras no haya nada publicado.
 */
export function useFicha(tipo, slug, original) {
  const { contenido } = usePublicado(tipo, original ? slug : null);
  return useMemo(() => {
    if (!original || contenido?.formato !== 'ficha') return original;
    definirSeoPublicado(contenido.ruta, { ...contenido.seo, imagen: urlDeMedio(contenido.seo?.imagen) });
    return aplicarCambios(original, contenido.cambios);
  }, [original, contenido]);
}

/** Las relaciones publicadas de una ficha, para el bloque «Relacionado». */
export function useRelaciones(tipo, slug) {
  const { contenido } = usePublicado(tipo, slug);
  return useMemo(() => (contenido ? relacionesDe(contenido) : []), [contenido]);
}

let redirecciones = null;
/** A dónde se movió una dirección que ya no existe, o null. */
export async function direccionMovida(ruta) {
  redirecciones ??= pedir('/api/contenido/redirecciones').then((r) => new Map((r?.redirecciones || []).map((x) => [x.desde, x.hacia])));
  return (await redirecciones).get(String(ruta).replace(/(.)\/+$/, '$1')) || null;
}

/** La dirección nueva de una página que ya no existe: undefined mientras se busca, null si no se movió. */
export function useDireccionMovida(ruta) {
  const [r, setR] = useState(null);
  useEffect(() => {
    if (!ruta) return undefined;
    let vivo = true;
    direccionMovida(ruta).then((a) => { if (vivo) setR({ ruta, a }); });
    return () => { vivo = false; };
  }, [ruta]);
  return r && r.ruta === ruta ? r.a : undefined;
}

// Una consulta compartida por todas las tarjetas, sin descargar los textos de cada guía.
let indicePortadas;
export function portadasPublicadas() {
  if (!indicePortadas || indicePortadas.hasta < Date.now()) {
    const promesa = pedir('/api/contenido?tipo=guia').then(r => {
      const mapa = new Map();
      for (const c of r?.contenidos || []) {
        if (c.formato === 'ficha' && c.ruta?.startsWith('/guia/') && c.portada?.src) {
          mapa.set(c.ruta.slice(6), c.portada.src);
        }
      }
      return mapa;
    });
    indicePortadas = { hasta: Date.now() + VIGENCIA_MS, promesa };
  }
  return indicePortadas.promesa;
}

/** Para pruebas. */
export function olvidarContenido() { indicePortadas = null; memoria.clear(); enCurso.clear(); redirecciones = null; leido = false; }
