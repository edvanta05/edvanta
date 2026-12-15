/**
 * Convierte las imágenes de la carpeta de Drive «Edvanta - Imágenes del
 * sitio» en los archivos livianos que usa la web (15-dic-2026).
 *
 *   node scripts/importar-imagenes-drive.mjs --origen=<carpeta> --inventario=<tsv> [--seco]
 *
 * <carpeta> contiene los originales, con el id de Drive por nombre
 * (<id>.jpg), en cualquier subcarpeta. <tsv> es el inventario de la carpeta
 * de Drive: carpeta, título, id y tipo, separados por tabulador. Los
 * originales no se guardan en el repositorio: pesan 19 MB.
 *
 * Qué produce (todo en WebP, calidad 78):
 *  - public/img/portadas/<clave>.webp        800×1200  portada de guía o kit
 *  - public/img/portadas/<clave>-400.webp    400×600   la misma, para tarjetas
 *  - public/img/comunidades/<slug>.webp      440×440   foto de la comunidad
 *  - public/img/comunidades/<slug>-cabecera.webp 1200×600 cabecera de artículos
 *  - public/img/temas/<tema>.webp            1200×600  cabecera por tema
 *  - public/img/fotos/<nombre>.webp y -800   fotos de las páginas principales
 *
 * Las tarjetas de tema llegan cuadradas y pequeñas (438–487 px). Para la
 * cabecera se centran sobre un fondo con los mismos tonos de sus esquinas
 * y se funden los bordes: no se estira ni se recorta el objeto.
 */
import { createRequire } from 'node:module';
import { mkdirSync, readdirSync, readFileSync, statSync } from 'node:fs';
import path from 'node:path';

const require = createRequire(path.resolve('api/package.json'));
const sharp = require('sharp');

const arg = (n) => process.argv.find((a) => a.startsWith(`--${n}=`))?.split('=').slice(1).join('=');
const origen = arg('origen');
const inventario = arg('inventario');
const seco = process.argv.includes('--seco');
if (!origen || !inventario) {
  console.error('Uso: node scripts/importar-imagenes-drive.mjs --origen=<carpeta> --inventario=<tsv> [--seco]');
  process.exit(1);
}

const WEBP = { quality: 78, effort: 6 };
const slug = (t) => t.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

/** Portada de Drive → clave del archivo. Las guías usan su slug de /guia/. */
export const PORTADAS = {
  'Aprende a comer antiinflamatorio': 'alimentacion-antiinflamatoria',
  'Aprende a comer con hipertiroidismo y Graves': 'aprende-a-comer-con-hipertiroidismo-y-graves',
  'Aprende a comer con hipotiroidismo': 'aprende-a-comer-con-hipotiroidismo',
  'Aseguramiento de calidad con IA': 'claude-aseguramiento-de-calidad-farmaceutica',
  'Atención farmacéutica en fibrosis quística': 'atencion-farmaceutica-fibrosis-quistica',
  'Atención farmacéutica en hipertensión arterial': 'atencion-farmaceutica-hipertension-arterial',
  'Automatiza tareas farmacéuticas con IA': 'claude-automatizacion-de-tareas-farmaceuticas',
  'Caída del cabello y tiroides': 'caida-del-cabello-y-tiroides',
  'Colección Bienestar Tiroideo desde 0': 'coleccion-bienestar-tiroideo',
  'Control de calidad con IA': 'claude-control-de-calidad-farmaceutica',
  'Curso Autocuidado de la tiroides': 'curso-autocuidado-de-la-tiroides',
  'Cómo superar el insomnio en enfermedades tiroideas': 'insomnio-y-tiroides',
  'Cómo tomar la levotiroxina correctamente': 'como-tomar-la-levotiroxina-correctamente',
  'Desinflama tu estómago': 'desinflama-tu-estomago-21-dias',
  'Diario de emociones en el hipertiroidismo': 'diario-de-emociones-hipertiroidismo',
  'Diario de emociones en el hipotiroidismo': 'diario-de-emociones-hipotiroidismo',
  'Entrevista farmacéutica avanzada': 'entrevista-farmaceutica-avanzada',
  'Farmacia asistencial con IA': 'claude-farmacia-asistencial',
  'Farmacocinética clínica aplicada': 'farmacocinetica-clinica-aplicada',
  'Gestión integral de la farmacoterapia': 'fundamentos-gestion-integral-farmacoterapia',
  'Guía completa de ayunos': 'guia-completa-de-ayunos',
  'Guía de probióticos': 'guia-de-probioticos',
  'Guía definitiva de hipertiroidismo': 'guia-definitiva-hipertiroidismo',
  'Guía definitiva de hipotiroidismo': 'guia-definitiva-hipotiroidismo',
  'Jugos digestivos para tu tiroides': 'jugos-digestivos-para-tu-tiroides',
  'Kit Atención farmacéutica Pro': 'kit-atencion-farmaceutica',
  'Kit Calidad clínica y seguridad del paciente': 'kit-calidad-clinica',
  'Kit Calidad, auditoría y mejora continua': 'kit-calidad-auditoria',
  'Kit Empleabilidad FarmaSalud': 'kit-empleabilidad-farmasalud',
  'Kit Indicadores y dashboards Pro': 'kit-indicadores-dashboards',
  'Kit Sistema de calidad farmacéutica 360': 'kit-calidad-farmaceutica',
  'Levotiroxina sin sorpresas': 'levotiroxina-sin-sorpresas',
  'Maneja los síntomas de la tiroides': 'maneja-los-sintomas-de-la-tiroides',
  'Método LinkedIn': 'metodo-linkedin-edutin',
  'Nutrir tu tiroides Tiroiditis de Hashimoto': 'nutrir-tu-tiroides-hashimoto',
  'Pharmacotherapy Workup': 'pharmacotherapy-workup-cipolle-strand-morley',
  'Plan de cuidados farmacoterapéutico': 'plan-de-cuidados-farmacoterapeutico',
  'Problemas farmacoterapéuticos Casos IESA': 'problemas-farmacoterapeuticos-iesa',
  'Problemas farmacoterapéuticos': 'problemas-farmacoterapeuticos',
  'Recién diagnosticada con hipotiroidismo': 'guia-recien-diagnosticados-hipotiroidismo',
  'Sana tu metabolismo': 'sana-tu-metabolismo',
  'Seguridad del medicamento': 'seguridad-del-medicamento',
  'Stewardship farmacéutico PROA': 'stewardship-farmaceutico-proa',
  'Terapia de reemplazo enzimático TRE': 'terapia-de-reemplazo-enzimatico',
  'Yodoterapia I-131': 'guia-yodoterapia-i-131',
};

/** Foto principal de Drive → nombre del archivo. Tres vienen repetidas con otro título: se guarda una sola. */
const FOTOS = {
  'Comunidades - grupo de apoyo en el celular': 'grupo-de-apoyo-en-el-celular',
  'Edvanta Contigo - hero': 'contigo-madre-e-hija-con-tableta',
  'Edvanta Contigo - taller para instituciones': 'taller-educativo-con-pacientes',
  'Empleo farmacéutico': 'empleo-farmaceutico',
  'Estudio en línea': 'estudio-en-linea',
  'Farmacia clínica - químico farmacéutico': 'farmacia-clinica-quimica-farmaceutica',
  'Inicio profesionales - estudiante con laptop': 'profesionales-estudiando-con-laptop',
  'Instituciones - capacitación de equipo': 'capacitacion-de-equipo-de-farmacia',
  'Presión arterial en casa': 'presion-arterial-en-casa',
  'Comunidades - cuidadores (hija y mamá)': 'cuidadores-hija-y-mama',
};

const filas = readFileSync(inventario, 'utf8').trim().split('\n').map((l) => l.split('\t'));
const archivos = new Map();
(function recorrer(dir) {
  for (const n of readdirSync(dir)) {
    const p = path.join(dir, n);
    if (statSync(p).isDirectory()) recorrer(p);
    else if (/\.jpe?g$/i.test(n)) archivos.set(n.replace(/\.jpe?g$/i, ''), p);
  }
})(origen);

// Las portadas vienen repartidas en subcarpetas por marca; el resto, en la carpeta misma.
const de = (carpeta, conSubcarpetas = false) => filas
  .filter(([c]) => c.endsWith(carpeta) || (conSubcarpetas && c.includes(`${carpeta} / `)))
  .map(([, titulo, id]) => ({ titulo: titulo.replace(/\.jpe?g$/i, ''), archivo: archivos.get(id) }));

let total = 0;
let cuenta = 0;
async function guardar(img, destino) {
  const buf = await img.webp(WEBP).toBuffer();
  total += buf.length;
  cuenta += 1;
  if (!seco) {
    mkdirSync(path.dirname(destino), { recursive: true });
    await sharp(buf).toFile(destino);
  }
  console.log(`${String(Math.round(buf.length / 1024)).padStart(4)} KB  ${destino}`);
}

async function esquina(src, left, top, n) {
  const { data } = await sharp(src).extract({ left, top, width: n, height: n }).resize(1, 1).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  return [data[0], data[1], data[2]];
}

/** Cabecera 1200×600 desde una tarjeta cuadrada, sin estirar el objeto. */
async function cabeceraDeTarjeta(src, W = 1200, H = 600, fundido = 110) {
  const m = await sharp(src).metadata();
  const n = Math.round(m.width * 0.06);
  const e = [await esquina(src, 0, 0, n), await esquina(src, m.width - n, 0, n), await esquina(src, 0, m.height - n, n), await esquina(src, m.width - n, m.height - n, n)];
  const fondo = await sharp(Buffer.from(e.flat()), { raw: { width: 2, height: 2, channels: 3 } }).resize(W, H, { kernel: 'cubic', fit: 'fill' }).blur(30).png().toBuffer();
  const mascara = Buffer.from(`<svg width="${H}" height="${H}"><defs><linearGradient id="g" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset="${fundido / H}" stop-color="#fff" stop-opacity="1"/><stop offset="${1 - fundido / H}" stop-color="#fff" stop-opacity="1"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient></defs><rect width="100%" height="100%" fill="url(#g)"/></svg>`);
  const tarjeta = await sharp(src).resize(H, H, { kernel: 'lanczos3' }).sharpen({ sigma: 0.6 }).ensureAlpha().composite([{ input: mascara, blend: 'dest-in' }]).png().toBuffer();
  return sharp(fondo).composite([{ input: tarjeta, left: (W - H) / 2, top: 0 }]);
}

const falta = (que, t) => { console.error(`FALTA ${que}: ${t}`); process.exitCode = 1; };

// 1. Portadas de guías, ebooks y kits (2:3).
for (const { titulo, archivo } of de('05 Portadas fotográficas - versión final', true)) {
  const nombre = titulo.replace(/^Portada - /, '');
  if (/^00 Vista general/.test(nombre)) continue;
  const clave = PORTADAS[nombre];
  if (!clave || !archivo) { falta('portada', nombre); continue; }
  await guardar(sharp(archivo).resize(800, 1200, { fit: 'cover' }), `public/img/portadas/${clave}.webp`);
  await guardar(sharp(archivo).resize(400, 600, { fit: 'cover' }), `public/img/portadas/${clave}-400.webp`);
}

// 2. Comunidades de pacientes: foto cuadrada y cabecera con el diseño de cursos.
for (const { titulo, archivo } of de('02 Comunidades de pacientes - fotos')) {
  if (!archivo) { falta('foto de comunidad', titulo); continue; }
  if (/cuidadores/.test(titulo)) continue; // va con las fotos principales
  await guardar(sharp(archivo).resize(440, 440, { fit: 'cover', withoutEnlargement: true }), `public/img/comunidades/${slug(titulo.replace(/^Comunidad - /, ''))}.webp`);
}
for (const { titulo, archivo } of de('03 Portadas de guías por comunidad - diseño cursos')) {
  if (!archivo) { falta('cabecera de comunidad', titulo); continue; }
  await guardar(
    sharp(archivo).resize(1200, 600, { fit: 'cover', position: 'top', kernel: 'lanczos3' }).sharpen({ sigma: 0.8 }),
    `public/img/comunidades/${slug(titulo.replace(/^Portada guía - /, ''))}-cabecera.webp`,
  );
}

// 3. Tarjetas de cursos y temas → cabeceras 1200×600.
for (const { titulo, archivo } of de('05 Tarjetas de cursos y temas')) {
  if (!archivo) { falta('tarjeta', titulo); continue; }
  await guardar(await cabeceraDeTarjeta(archivo), `public/img/temas/${slug(titulo.replace(/^Tarjeta - /, ''))}.webp`);
}

// 4. Fotos de las páginas principales.
const fotos = [...de('01 Fotos principales del sitio'), ...de('02 Comunidades de pacientes - fotos').filter((f) => /cuidadores/.test(f.titulo))];
for (const { titulo, archivo } of fotos) {
  const nombre = FOTOS[titulo];
  if (!nombre) continue; // título repetido de otra foto
  if (!archivo) { falta('foto', titulo); continue; }
  await guardar(sharp(archivo).resize({ width: 1440, withoutEnlargement: true }), `public/img/fotos/${nombre}.webp`);
  await guardar(sharp(archivo).resize({ width: 800, withoutEnlargement: true }), `public/img/fotos/${nombre}-800.webp`);
}

console.log(`\n${cuenta} archivos, ${(total / 1024 / 1024).toFixed(2)} MB${seco ? ' (en seco: no se escribió nada)' : ''}`);
