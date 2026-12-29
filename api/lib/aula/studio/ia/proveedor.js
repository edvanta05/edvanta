/**
 * La IA de Studio, sin atarse a un proveedor. Un proveedor es:
 *
 *   { nombre, completar({ modelo, sistema, mensajes, esquema, maxTokens, signal }) }
 *     → { json, uso: [{ modelo, entrada, salida, cacheLeida, cacheEscrita }], modelo }
 *
 * `uso` es una lista porque una petición puede cobrarse en más de un modelo.
 * Si falla, lanza ErrorDeIA con el uso que sí se cobró.
 */
import { AulaError } from '../../http.js';
import { proveedorAnthropic } from './anthropic.js';
import { ErrorDeIA } from './error.js';

export { ErrorDeIA };

/** Modelos que se pueden elegir y su precio de lista en USD por millón de tokens (diciembre de 2026). */
export const MODELOS = {
  'claude-opus-5-6': { nombre: 'Claude Opus 5.6', entrada: 4, salida: 20, nota: 'Recomendado. Exige retención de datos de 30 días en la cuenta de Anthropic.' },
  'claude-opus-5-5': { nombre: 'Claude Opus 5.5', entrada: 4, salida: 20, nota: 'Para cuentas sin retención de datos.' },
  'claude-sonnet-5-6': { nombre: 'Claude Sonnet 5.6', entrada: 2, salida: 10, nota: 'La mitad del costo.' },
  'claude-haiku-5-5': { nombre: 'Claude Haiku 5.5', entrada: 0.1, salida: 0.5, nota: 'El más económico; menos preciso en textos científicos.' },
};
export const MODELO_POR_DEFECTO = 'claude-opus-5-6';

export function costoDe(uso, precios = MODELOS) {
  return (uso || []).reduce((s, u) => {
    // Un modelo de respaldo que no está en la tabla se cobra como el más caro conocido: nunca de menos.
    const p = precios[u.modelo] || MODELOS[u.modelo] || Object.values(MODELOS).reduce((a, b) => (b.salida > a.salida ? b : a));
    return s + ((u.entrada || 0) + (u.cacheEscrita || 0) * 1.25 + (u.cacheLeida || 0) * 0.1) * p.entrada / 1e6 + (u.salida || 0) * p.salida / 1e6;
  }, 0);
}
export const totalDe = (uso) => (uso || []).reduce((s, u) => ({ entrada: s.entrada + (u.entrada || 0) + (u.cacheLeida || 0) + (u.cacheEscrita || 0), salida: s.salida + (u.salida || 0) }), { entrada: 0, salida: 0 });

let compartido = null;
/** El proveedor vigente, o null si el servidor no tiene clave. `inyectado` solo llega en pruebas y en el entorno local. */
export function proveedorDe(inyectado = null) {
  if (inyectado) {
    if (inyectado.simulado && process.env.NODE_ENV === 'production') throw new Error('El proveedor de IA simulado no se usa en producción.');
    return inyectado;
  }
  if (!process.env.ANTHROPIC_API_KEY) return null;
  compartido ||= proveedorAnthropic();
  return compartido;
}
export function exigirProveedor(inyectado) {
  const p = proveedorDe(inyectado);
  if (!p) throw new AulaError(503, 'ia_sin_configurar', 'La IA de Studio no está configurada: falta la clave de Anthropic en el servidor.');
  return p;
}
