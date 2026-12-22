/**
 * Crea una clase en texto con todas las piezas de la plantilla, listas para
 * escribir (docs/PLANTILLA-CLASE.md).
 *
 *   node scripts/nueva-clase.mjs <paquete> <archivo> "<título exacto de la clase>"
 *
 * Ejemplo: node scripts/nueva-clase.mjs farmacoterapia-diabetes-texto-1 dpp4 "Inhibidores de la DPP-4: …"
 *
 * Trae lo que ya existía en la versión anterior como punto de partida
 * (keywords y referencias por confirmar) y deja «ESCRIBIR» en cada texto que
 * falta. No inventa contenido: revisar-clases-texto.mjs no deja pasar una
 * clase con un «ESCRIBIR».
 */
import { existsSync, readdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const raiz = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const contenido = path.join(raiz, 'contenido', 'experiencias');
const [paquete, archivo, titulo] = process.argv.slice(2);
if (!paquete || !/^[a-z0-9-]+$/.test(archivo || '') || !titulo) {
  console.error('Uso: node scripts/nueva-clase.mjs <paquete> <archivo> "<título exacto de la clase>"');
  process.exit(2);
}
const destino = path.join(contenido, paquete, `${archivo}.mjs`);
if (existsSync(destino)) { console.error(`Ya existe ${destino}`); process.exit(1); }

let anterior = null;
for (const c of readdirSync(contenido)) {
  const indice = path.join(contenido, c, 'index.mjs');
  if (c === paquete || !existsSync(indice)) continue;
  try { anterior = (await import(pathToFileURL(indice).href)).CLASES.find((x) => x.titulo === titulo) || anterior; } catch { /* otra unidad a medio escribir */ }
}
if (!anterior) console.warn('Aviso: ninguna clase existente tiene ese título exacto. Revísalo antes de generar la migración.');

const X = 'ESCRIBIR';
const veces = (n, f) => Array.from({ length: n }, (_, i) => f(i));
const opciones = () => veces(3, (i) => ({ texto: X, correcta: i === 1, retro: X }));
const clase = {
  titulo,
  estiloCitas: 'vancouver',
  duracion: anterior?.duracion || 20,
  bienvenida: { texto: X },
  objetivo: X,
  gancho: { titulo: X, texto: X },
  ilustraciones: [
    { tipo: 'foto', despuesDe: 0, src: '/img/fotos/ESCRIBIR.webp', ancho: 1440, alto: 811, alt: X, pie: X },
    ...[1, 3].map((n) => ({ tipo: 'revista', despuesDe: n, src: '/img/clases/ESCRIBIR.webp', ancho: 1200, alto: 800, alt: X, pie: X, credito: { fuente: X, url: 'https://doi.org/ESCRIBIR', licencia: 'CC BY 4.0', cambios: X } })),
  ],
  activacion: veces(2, () => ({ pregunta: X, respuesta: X })),
  objetivos: veces(4, () => X),
  conceptos: veces(4, () => ({ icono: 'Pill', termino: X, definicion: X })),
  mapa: { centro: X, ramas: veces(4, () => ({ titulo: X, icono: 'Pill', nodos: veces(3, () => X) })) },
  secciones: veces(5, () => ({ titulo: X, parrafos: [X, X] })),
  figuras: [
    { tipo: 'esquema', despuesDe: 1, titulo: X, alt: X, nodos: veces(3, () => ({ dibujo: 'pancreas', titulo: X, efecto: X, texto: X })), resultado: X, fuente: X },
    { tipo: 'tabla', despuesDe: 3, titulo: X, alt: X, columnas: [X, X, X], filas: [[X, X, X]], nota: X },
    { tipo: 'clave', despuesDe: 4, variante: 'alerta', titulo: X, texto: X },
  ],
  pausas: [2, 4].map((n) => ({ despuesDe: n, objetivo: n / 2, pregunta: X, opciones: opciones() })),
  acciones: [
    { despuesDe: 3, titulo: X, texto: X, boton: 'Ver la monografía', ruta: '/vademecum/ESCRIBIR' },
    { titulo: X, texto: X, boton: 'Resolver el caso', ruta: '/casos-clinicos/diabetes-tipo-2' },
  ],
  ejemploResuelto: { titulo: X, enunciado: X, pasos: veces(4, () => ({ titulo: X, accion: X, porque: X })), conclusion: X },
  practica: { titulo: X, objetivo: [3], enunciado: X, preguntas: [X, X], pistas: [X, X], solucion: [X, X] },
  caso: { titulo: X, objetivo: [4], contexto: X, pregunta: X, opciones: [...opciones(), { texto: X, correcta: false, retro: X }] },
  errores: veces(4, () => ({ error: X, correccion: X })),
  comprueba: veces(5, (i) => ({ objetivo: Math.min(4, i + 1), pregunta: X, respuesta: X })),
  resumen: veces(4, () => X),
  // De la versión anterior, por confirmar: abre cada una antes de citarla.
  referencias: anterior?.referencias || veces(4, () => ({ cita: X, url: 'https://doi.org/ESCRIBIR' })),
  keywords: anterior?.keywords || [],
};

/** JSON con la forma de los demás archivos: claves sin comillas y comillas simples. */
const js = (v, n = 0) => {
  const s = '  '.repeat(n);
  if (typeof v === 'string') return `'${v.replaceAll('\\', '\\\\').replaceAll("'", "\\'")}'`;
  if (v === null || typeof v !== 'object') return String(v);
  const partes = Array.isArray(v) ? v.map((x) => js(x, n + 1)) : Object.entries(v).map(([k, x]) => `${k}: ${js(x, n + 1)}`);
  const linea = Array.isArray(v) ? `[${partes.join(', ')}]` : `{ ${partes.join(', ')} }`;
  if (linea.length < 110 && !linea.includes('\n')) return linea;
  return `${Array.isArray(v) ? '[' : '{'}\n${partes.map((p) => `${s}  ${p},`).join('\n')}\n${s}${Array.isArray(v) ? ']' : '}'}`;
};
writeFileSync(destino, `/**\n * Fuentes abiertas y leídas: ESCRIBIR (cuáles y en qué fecha).\n */\nexport default ${js(clase)};\n`);
console.log(`Creada ${path.relative(raiz, destino)}. Falta: escribirla, elegir sus imágenes de revista (docs/PLANTILLA-CLASE.md) y sumarla a index.mjs.`);
