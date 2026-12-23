/**
 * ============================================================
 *  sellar-fechas.mjs — Guarda cuándo cambió cada grupo de páginas
 *
 *  Las páginas fijas, las herramientas y las guías no tienen una fecha
 *  propia en sus datos: su texto vive en los scripts y los archivos de
 *  src/data. La fecha honesta es la del último commit que los tocó, y
 *  eso lo sabe git.
 *
 *  El problema: el build de producción trabaja sobre un checkout sin
 *  historia, así que allí git no puede responder y las direcciones
 *  volvían al mapa del sitio sin lastmod. Por eso la fecha se sella
 *  aquí, donde sí hay historia, y queda guardada en el repositorio.
 *
 *  Cuándo ejecutarlo: después de cambiar el texto de las páginas fijas,
 *  de las herramientas o de las guías, antes de publicar.
 *
 *      node scripts/sellar-fechas.mjs
 *
 *  Escribe src/data/fechasDeFuentes.json con la fecha de cada grupo.
 * ============================================================
 */
import { writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { GRUPOS, fechaDeFuentes } from './lib/fecha-de-fuentes.mjs';

const raiz = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const destino = path.join(raiz, 'src', 'data', 'fechasDeFuentes.json');

const fechas = {};
for (const [grupo, archivos] of Object.entries(GRUPOS)) {
  const fecha = fechaDeFuentes(archivos, { sinSello: true });
  if (!fecha) {
    console.error(`No se pudo leer la fecha de «${grupo}»: ¿hay historia de git aquí?`);
    process.exit(1);
  }
  fechas[grupo] = fecha;
}

writeFileSync(destino, `${JSON.stringify(fechas, null, 2)}\n`);
for (const [grupo, fecha] of Object.entries(fechas)) console.log(`${grupo}: ${fecha}`);
console.log(`Sellado en ${path.relative(raiz, destino)}`);
