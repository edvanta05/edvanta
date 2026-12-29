/**
 * Cuántas páginas del sitio se convierten a Edvanta Studio sin perder nada.
 *
 *   node scripts/medir-catalogo-studio.mjs            resumen en pantalla
 *   node scripts/medir-catalogo-studio.mjs --escribir también docs/studio/medicion-del-catalogo.md
 *
 * Usa los mismos conversores que el editor (src/studio/catalogo) y las
 * mismas reglas de lectura que la API: si algo no coincide, se nombra aquí
 * y Studio se niega a traerlo.
 */
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { indiceDeArticulos } from '../src/studio/catalogo/articulos.js';
import { indiceDelVademecum } from '../src/studio/catalogo/vademecum.js';
import { fichasDe, TIPOS_CON_FICHAS } from '../src/studio/catalogo/fichas.js';
import { leerDocumento, problemasDeDocumento } from '../api/lib/estudio/documento.js';
import { hojasDeFicha, leerFicha } from '../api/lib/estudio/ficha.js';
import { problemasDeMonografia } from '../api/lib/estudio/monografia.js';
import { numerosEn } from '../api/lib/estudio/citas.js';
import { limpiarHtml } from '../api/lib/aula/studio/limpieza.js';

const raiz = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const VER = process.argv.includes('--ver');
const filas = [];

async function medir(nombre, lista, comprobar) {
  const f = { nombre, total: lista.length, bien: 0, incompletas: 0, negadas: [] };
  for (const x of lista) {
    try {
      const cuerpo = await x.cargar();
      const problemas = comprobar(cuerpo);
      if (problemas?.length) { f.incompletas += 1; if (VER) console.log('  por completar', x.ruta, problemas[0].mensaje); }
      f.bien += 1;
    } catch (e) { f.negadas.push(`${x.ruta}: ${e.message}`); }
  }
  filas.push(f);
}

const articulos = await indiceDeArticulos(async (ruta) => readFileSync(path.join(raiz, 'public', decodeURIComponent(ruta)), 'utf8'));
await medir('Artículos', articulos, ({ datos }) => {
  const doc = leerDocumento(datos, { limpiar: limpiarHtml });
  if (doc.bloques.length !== datos.bloques.length) throw new Error('la API descarta bloques');
  datos.bloques.forEach((b, i) => {
    const plano = (v) => JSON.stringify(v).replace(/<[^>]+>/g, '').replace(/&[a-z]+;|&#\d+;|["'<>&\s\\]/g, '');
    if (plano(b.datos) !== plano(Object.fromEntries(Object.keys(b.datos).map((k) => [k, doc.bloques[i].datos[k]])))) throw new Error(`la API cambia el bloque ${i + 1} (${b.tipo})`);
  });
  return problemasDeDocumento(doc);
});
await medir('Vademécum', await indiceDelVademecum(), ({ datos }) => problemasDeMonografia(datos, { numerosEn }));
for (const tipo of TIPOS_CON_FICHAS.filter((t) => t !== 'ruta')) {
  await medir(`Fichas: ${tipo}`, await fichasDe(tipo), ({ datos }) => {
    if (!hojasDeFicha(datos).length) throw new Error('sin textos editables');
    const r = leerFicha(datos, datos);
    if (JSON.stringify(r.datos) !== JSON.stringify(datos)) throw new Error('la ida y vuelta cambia los datos');
    return [];
  });
}

const contarMd = (d) => readdirSync(d, { withFileTypes: true }).reduce((n, x) => n + (x.isDirectory() ? contarMd(path.join(d, x.name)) : Number(x.name.endsWith('.md'))), 0);
const archivos = contarMd(path.join(raiz, 'public/articulos'));
const tabla = ['| Contenido | Páginas | Se traen completas | Con algo por completar antes de publicar | No se traen |', '| --- | ---: | ---: | ---: | ---: |',
  ...filas.map((f) => `| ${f.nombre} | ${f.total} | ${f.bien} | ${f.incompletas} | ${f.negadas.length} |`)].join('\n');
console.log(tabla);
for (const f of filas) for (const n of f.negadas) console.log(`- ${n}`);

if (process.argv.includes('--escribir')) {
  writeFileSync(path.join(raiz, 'docs/studio/medicion-del-catalogo.md'), `# Medición del catálogo en Edvanta Studio

Se genera con \`node scripts/medir-catalogo-studio.mjs --escribir\`. Convierte **todas** las páginas con el mismo código que usa el editor y compara el resultado con el original: palabras, enlaces e imágenes en los artículos; el objeto completo en el vademécum y en las fichas.

${tabla}

En \`public/articulos\` hay ${archivos} archivos .md; ${articulos.length} son páginas del sitio. Los otros ${archivos - articulos.length} (índices, compendios, notas de autores) no tienen dirección pública y no aparecen en Studio.

«Con algo por completar» son páginas que se traen enteras, pero cuyo original incumple una regla de publicación de Studio (por ejemplo, una imagen sin texto alternativo). Se pueden editar; Studio pide completarlas antes de publicar.

Las rutas de aprendizaje no se miden aquí: viven en la base de datos del sitio.

${filas.some((f) => f.negadas.length) ? `## Las que no se traen\n\nStudio las rechaza con un mensaje claro y el sitio queda igual.\n\n${filas.flatMap((f) => f.negadas).map((n) => `- ${n}`).join('\n')}\n` : 'Ninguna página se rechaza.\n'}`);
}
