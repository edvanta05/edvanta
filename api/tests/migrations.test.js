import { PGlite } from '@electric-sql/pglite';
import { pg_trgm } from '@electric-sql/pglite/contrib/pg_trgm';
import { pgcrypto } from '@electric-sql/pglite/contrib/pgcrypto';
import { unaccent } from '@electric-sql/pglite/contrib/unaccent';
import { uuid_ossp } from '@electric-sql/pglite/contrib/uuid_ossp';
import { readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { cleanMigrationSql } from '../lib/sql-text.js';
import { slugsDelGrafo } from '../lib/edvanta-catalog.js';
import { SQL_CURSO_PUBLICO, SQL_PORTADA_PUBLICA, temarioPublico } from '../routes/courses.js';
import { crearRutasPublicas } from '../routes/paginas-publicas.js';

const dir = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'migrations');

async function baseMigrada() {
  const db = new PGlite({ extensions: { pg_trgm, pgcrypto, unaccent, uuid_ossp } });
  const files = readdirSync(dir).filter((f) => f.endsWith('.sql')).sort();
  for (const file of files) {
    try {
      await db.exec(cleanMigrationSql(readFileSync(path.join(dir, file), 'utf8')));
    } catch (err) {
      throw new Error(`La migración ${file} falla: ${err.message}`);
    }
  }
  return { db, files };
}

describe('migraciones', () => {
  // Una sola base para todo el archivo. Aplicar las migraciones cuesta
  // varios megas de SQL —las de contenido pesan lo suyo— y levantar dos
  // Postgres en memoria para dos comprobaciones de lectura agotaba el
  // proceso: «Worker exited unexpectedly».
  let base;
  beforeAll(async () => { base = await baseMigrada(); }, 240_000);
  afterAll(async () => { await base?.db.close(); });

  it('la 273 corrige el enlace de cinco clases y aprueba la versión nueva de cada curso', async () => {
    const con = async (slug) => (await base.db.query(
      `SELECT DISTINCT l.course_id, l.id FROM aula_lesson_blocks b JOIN aula_lessons l ON l.id = b.lesson_id
        WHERE b.deleted_at IS NULL AND b.data::text LIKE $1`, [`%"/articulos/${slug}"%`])).rows;
    expect(await con('manejo-de-desviaciones')).toEqual([]);
    expect((await con('gestionar-no-conformidad')).length).toBeGreaterThanOrEqual(5);
    // Con los cursos publicados: se devuelve el enlace viejo a una clase y se vuelve a correr.
    const sql273 = cleanMigrationSql(readFileSync(path.join(dir, '273_enlace_a_articulo_inexistente.sql'), 'utf8'));
    await base.db.exec('BEGIN');
    try {
      const [{ course_id: curso, id: clase }] = await con('gestionar-no-conformidad');
      const { rows: [v] } = await base.db.query('SELECT current_version_id FROM aula_courses WHERE id = $1', [curso]);
      await base.db.query(`UPDATE aula_lesson_blocks SET data = replace(data::text, 'gestionar-no-conformidad', 'manejo-de-desviaciones')::jsonb WHERE lesson_id = $1`, [clase]);
      const filas = async () => (await base.db.query(`SELECT count(*)::int n FROM aula_republicaciones_aprobadas WHERE course_id = $1 AND nota LIKE '%273_%'`, [curso])).rows[0].n;
      const antes = await filas();
      await base.db.exec(sql273);
      expect(await con('manejo-de-desviaciones')).toEqual([]);
      expect(await filas()).toBe(antes + (v.current_version_id ? 1 : 0));
    } finally { await base.db.exec('ROLLBACK'); }
  });

  it('la 277 crea en borrador un curso para visitadores y uno para pacientes por producto', async () => {
    const { rows } = await base.db.query(
      `SELECT c.title, c.publico, c.area, c.status, c.kind, c.certificate_price,
              (SELECT count(*)::int FROM aula_modules m WHERE m.course_id = c.id AND m.deleted_at IS NULL) AS unidades,
              (SELECT count(*)::int FROM aula_lessons l WHERE l.course_id = c.id AND l.deleted_at IS NULL) AS clases
         FROM aula_courses c
        WHERE c.area IN ('Visita Médica por Producto', 'Mi Tratamiento') AND c.deleted_at IS NULL
        ORDER BY c.id`);
    const visita = rows.filter((r) => r.publico === 'profesionales');
    const pacientes = rows.filter((r) => r.publico === 'pacientes');
    expect(visita).toHaveLength(9);
    expect(pacientes).toHaveLength(9);
    expect(rows.every((r) => r.status === 'borrador' && r.kind === 'edvanta')).toBe(true);
    expect(visita.every((r) => r.area === 'Visita Médica por Producto' && r.unidades === 4 && r.clases === 12)).toBe(true);
    // Precio por nivel (migración 294): básico 60.000; intermedio y avanzado 80.000.
    expect(visita.every((r) => [60000, 80000].includes(r.certificate_price))).toBe(true);
    expect(visita.filter((r) => r.certificate_price === 60000).map((r) => r.title).sort()).toEqual(['Curso de cosméticos para visitadores médicos', 'Curso de vitamina D para visitadores médicos']);
    expect(pacientes.every((r) => r.area === 'Mi Tratamiento' && r.unidades === 3 && r.clases === 9 && r.certificate_price === null)).toBe(true);
    expect(rows.map((r) => r.title)).toContain('Curso de liraglutida para visitadores médicos');
    expect(rows.map((r) => r.title)).toContain('Curso de liraglutida para pacientes');
    // Ningún curso por producto lleva una marca comercial en el título.
    expect(rows.filter((r) => /LIRATIDA|LIRATIDE|XDermal|Metaprol|SunVita|Longride|Impilo|Adimod|Relax Elixir/i.test(r.title))).toEqual([]);
    // Es idempotente: volver a correrla no duplica nada.
    await base.db.exec(cleanMigrationSql(readFileSync(path.join(dir, '277_cursos_de_producto.sql'), 'utf8')));
    const { rows: [{ n }] } = await base.db.query(`SELECT count(*)::int n FROM aula_courses WHERE area IN ('Visita Médica por Producto', 'Mi Tratamiento') AND deleted_at IS NULL`);
    expect(n).toBe(18);
  });

  it('la unidad 1 del curso de liraglutida para visitadores llega con sus clases escritas (278)', async () => {
    const { rows } = await base.db.query(`
      SELECT l.title, l.sort_order, b.data->>'estiloCitas' AS citas,
             jsonb_array_length(b.data->'referencias') AS referencias,
             jsonb_array_length(b.data->'ilustraciones') AS imagenes
        FROM aula_courses c
        JOIN aula_modules m ON m.course_id = c.id AND m.sort_order = 0
        JOIN aula_lessons l ON l.module_id = m.id AND l.deleted_at IS NULL
        LEFT JOIN aula_lesson_blocks b ON b.lesson_id = l.id AND b.type = 'experiencia' AND b.deleted_at IS NULL
       WHERE c.title = 'Curso de liraglutida para visitadores médicos' AND c.deleted_at IS NULL
       ORDER BY l.sort_order`);
    expect(rows.map((r) => r.title)).toEqual([
      'Introducción al curso: por qué la liraglutida exige un visitador bien formado',
      'Diabetes tipo 2 y obesidad: la carga que ve el médico',
      'El efecto incretina y el receptor de GLP-1',
    ]);
    expect(rows.every((r) => r.citas === 'vancouver' && r.referencias >= 4 && r.imagenes >= 2)).toBe(true);
  });

  it('la unidad 2 del curso de liraglutida para visitadores llega con sus clases escritas (279)', async () => {
    const { rows } = await base.db.query(`
      SELECT l.title, b.data->>'estiloCitas' AS citas,
             jsonb_array_length(b.data->'referencias') AS referencias,
             jsonb_array_length(b.data->'ilustraciones') AS imagenes
        FROM aula_courses c
        JOIN aula_modules m ON m.course_id = c.id AND m.sort_order = 1
        JOIN aula_lessons l ON l.module_id = m.id AND l.deleted_at IS NULL
        LEFT JOIN aula_lesson_blocks b ON b.lesson_id = l.id AND b.type = 'experiencia' AND b.deleted_at IS NULL
       WHERE c.title = 'Curso de liraglutida para visitadores médicos' AND c.deleted_at IS NULL
       ORDER BY l.sort_order`);
    expect(rows.map((r) => r.title)).toEqual([
      'Farmacología de la liraglutida: de la molécula al efecto',
      'Dos indicaciones, dos esquemas: posología y titulación',
      'La pluma, la cadena de frío y la técnica de inyección',
    ]);
    expect(rows.every((r) => r.citas === 'vancouver' && r.referencias >= 4 && r.imagenes >= 2)).toBe(true);
  });

  it('la 292 reemplaza los videos retirados y los DOI sin registrar', async () => {
    const con = async (texto) => (await base.db.query(
      `SELECT DISTINCT lesson_id, type FROM aula_lesson_blocks WHERE deleted_at IS NULL AND position($1 IN data::text) > 0`, [texto])).rows;
    const viejos = ['jsJtInFEU1M', 'GMuRFKpWDXE', 'sPEFrjmK38I', '10.1590/S0120-41572012000100005', '10.1590/S0120-41572014000500018',
      '10.1590/S0120-41572014000400011', 'doi.org/10.2196/25868', 'Curso ICH – Clase', 'Pharmacology of Olaparib: mechanism'];
    for (const v of viejos) expect(await con(v), v).toEqual([]);
    // Bloques de video y clases que además lo citan en sus referencias.
    for (const [id, videos, citas] of [['vJVL4aME2Gc', 1, 1], ['In2RyYOBgn4', 3, 2], ['vwZ07CX7ZKU', 1, 1]]) {
      const filas = await con(id);
      expect(filas.filter((f) => f.type === 'video'), id).toHaveLength(videos);
      expect(filas.filter((f) => f.type === 'experiencia'), id).toHaveLength(citas);
    }
    for (const [url, clases] of [['/23235785/', 2], ['/24968047/', 1], ['/25504247/', 1], ['/PMC8386376/', 1]]) {
      expect((await con(url)).length, url).toBeGreaterThanOrEqual(clases);
    }
  });

  it('Pharmarket queda una sola vez, con su grupo de visita (304)', async () => {
    const { rows } = await base.db.query(`
      SELECT c.status, (SELECT count(*)::int FROM aula_groups g
               WHERE g.company_id = c.id AND g.name = 'Fuerza de visita médica' AND g.deleted_at IS NULL) AS grupos
        FROM aula_companies c WHERE lower(c.name) LIKE 'pharmarket%' AND c.deleted_at IS NULL`);
    expect(rows).toEqual([{ status: 'activa', grupos: 1 }]);
  });

  it('quita el BOM que dejan algunos editores de Windows', () => {
    expect(cleanMigrationSql('﻿-- hola\nSELECT 1;')).toBe('-- hola\nSELECT 1;');
    expect(cleanMigrationSql('SELECT 1;')).toBe('SELECT 1;');
  });

  // Reproduce el arranque de producción: todas las migraciones, en orden,
  // limpiadas igual que lo hace lib/migrate.js. Si una falla, baseMigrada
  // lanza con el nombre del archivo y el migrador real se detendría ahí.
  it('aplica todas las migraciones en orden sobre una base vacía', () => {
    const aplicadas = readdirSync(dir).filter((f) => f.endsWith('.sql')).sort();
    expect(aplicadas).toEqual(base.files);
  });

  // La ficha pública de un curso se consulta desde fuera del aula, con el
  // pool global, así que no la cubren las pruebas del aula. Lo que puede
  // romperse en silencio es el nombre de una columna: si alguien renombra
  // una, esto falla aquí y no en producción.
  it('las consultas públicas de curso casan con el esquema', async () => {
    expect((await base.db.query(SQL_CURSO_PUBLICO, [1])).rows).toEqual([]);
    expect((await base.db.query(SQL_PORTADA_PUBLICA, [1])).rows).toEqual([]);
  });

  it('la unidad 1 del curso de interferón alfa-2b en colirio para visitadores llega con sus clases escritas (290)', async () => {
    const { rows } = await base.db.query(`
      SELECT l.title, b.data->>'estiloCitas' AS citas,
             jsonb_array_length(b.data->'referencias') AS referencias,
             jsonb_array_length(b.data->'ilustraciones') AS imagenes
        FROM aula_courses c
        JOIN aula_modules m ON m.course_id = c.id AND m.sort_order = 0
        JOIN aula_lessons l ON l.module_id = m.id AND l.deleted_at IS NULL
        LEFT JOIN aula_lesson_blocks b ON b.lesson_id = l.id AND b.type = 'experiencia' AND b.deleted_at IS NULL
       WHERE c.title = 'Curso de interferón alfa-2b en colirio para visitadores médicos' AND c.deleted_at IS NULL
       ORDER BY l.sort_order`);
    expect(rows.map((r) => r.title)).toEqual([
      'Introducción al curso: la neoplasia escamosa de la superficie ocular',
      'Diagnóstico: clínica, citología y tomografía de coherencia óptica',
      'Opciones de tratamiento: cirugía y quimioterapia tópica',
    ]);
    expect(rows.every((r) => r.citas === 'vancouver' && r.referencias >= 4 && r.imagenes >= 2)).toBe(true);
  });

  it('la unidad 2 del curso de interferón alfa-2b en colirio para visitadores llega con sus clases escritas (291)', async () => {
    const { rows } = await base.db.query(`
      SELECT l.title, b.data->>'estiloCitas' AS citas,
             jsonb_array_length(b.data->'referencias') AS referencias,
             jsonb_array_length(b.data->'ilustraciones') AS imagenes
        FROM aula_courses c
        JOIN aula_modules m ON m.course_id = c.id AND m.sort_order = 1
        JOIN aula_lessons l ON l.module_id = m.id AND l.deleted_at IS NULL
        LEFT JOIN aula_lesson_blocks b ON b.lesson_id = l.id AND b.type = 'experiencia' AND b.deleted_at IS NULL
       WHERE c.title = 'Curso de interferón alfa-2b en colirio para visitadores médicos' AND c.deleted_at IS NULL
       ORDER BY l.sort_order`);
    expect(rows.map((r) => r.title)).toEqual([
      'Farmacología del interferón alfa-2b',
      'La preparación magistral oftálmica: elaboración, estabilidad y conservación',
      'Esquemas de uso descritos en la literatura',
    ]);
    expect(rows.every((r) => r.citas === 'vancouver' && r.referencias >= 4 && r.imagenes >= 2)).toBe(true);
  });

  it('la unidad 3 del curso de interferón alfa-2b en colirio para visitadores llega con sus clases escritas (292)', async () => {
    const { rows } = await base.db.query(`
      SELECT l.title, b.data->>'estiloCitas' AS citas,
             jsonb_array_length(b.data->'referencias') AS referencias,
             jsonb_array_length(b.data->'ilustraciones') AS imagenes
        FROM aula_courses c
        JOIN aula_modules m ON m.course_id = c.id AND m.sort_order = 2
        JOIN aula_lessons l ON l.module_id = m.id AND l.deleted_at IS NULL
        LEFT JOIN aula_lesson_blocks b ON b.lesson_id = l.id AND b.type = 'experiencia' AND b.deleted_at IS NULL
       WHERE c.title = 'Curso de interferón alfa-2b en colirio para visitadores médicos' AND c.deleted_at IS NULL
       ORDER BY l.sort_order`);
    expect(rows.map((r) => r.title)).toEqual([
      'La evidencia clínica del interferón tópico',
      'Interferón frente a mitomicina C y 5-fluorouracilo',
      'Seguridad, tolerancia y farmacovigilancia',
    ]);
    expect(rows.every((r) => r.citas === 'vancouver' && r.referencias >= 4 && r.imagenes >= 2)).toBe(true);
  });

  it('la unidad 4 del curso de interferón alfa-2b en colirio para visitadores llega con sus clases escritas (293)', async () => {
    const { rows } = await base.db.query(`
      SELECT l.title, b.data->>'estiloCitas' AS citas,
             jsonb_array_length(b.data->'referencias') AS referencias,
             jsonb_array_length(b.data->'ilustraciones') AS imagenes
        FROM aula_courses c
        JOIN aula_modules m ON m.course_id = c.id AND m.sort_order = 3
        JOIN aula_lessons l ON l.module_id = m.id AND l.deleted_at IS NULL
        LEFT JOIN aula_lesson_blocks b ON b.lesson_id = l.id AND b.type = 'experiencia' AND b.deleted_at IS NULL
       WHERE c.title = 'Curso de interferón alfa-2b en colirio para visitadores médicos' AND c.deleted_at IS NULL
       ORDER BY l.sort_order`);
    expect(rows.map((r) => r.title)).toEqual([
      'Preparaciones magistrales: qué permite y qué prohíbe la norma colombiana',
      'Preguntas frecuentes del oftalmólogo',
      'Proyecto final: plan de visita científica para el interferón en colirio',
    ]);
    expect(rows.every((r) => r.citas === 'vancouver' && r.referencias >= 4 && r.imagenes >= 2)).toBe(true);
  });

  // ── Direcciones de carreras, rutas y competencias (060) ─────

  const slugsDe = async (tabla) => new Set((await base.db.query(`SELECT slug FROM ${tabla}`)).rows.map((r) => r.slug));

  it('carreras, rutas y competencias quedan con su nombre en español y el viejo en el historial', async () => {
    const carreras = await slugsDe('careers');
    const rutas = await slugsDe('learning_paths');
    const competencias = await slugsDe('skills');
    for (const s of ['aseguramiento-de-calidad', 'control-de-calidad', 'datos-para-la-industria-farmaceutica', 'investigacion-y-desarrollo']) expect(carreras.has(s), s).toBe(true);
    for (const s of ['aseguramiento-calidad', 'datos-farma', 'inteligencia-artificial-farma']) expect(carreras.has(s), s).toBe(false);
    for (const s of ['aseguramiento-de-calidad-desde-cero', 'asuntos-regulatorios', 'datos-para-la-industria-farmaceutica']) expect(rutas.has(s), s).toBe(true);
    for (const s of ['quality-assurance-desde-cero', 'regulatory-affairs', 'data-y-pharma']) expect(rutas.has(s), s).toBe(false);
    for (const s of ['buenas-practicas-de-manufactura', 'resultados-fuera-de-especificacion-oos-y-oot', 'hoja-de-vida-profesional', 'control-de-cambios']) expect(competencias.has(s), s).toBe(true);
    for (const s of ['bpm-gmp', 'oos-oot', 'cv-profesional', 'change-control']) expect(competencias.has(s), s).toBe(false);

    // Cada nombre viejo apunta a su registro, que hoy tiene el nuevo.
    const { rows } = await base.db.query(
      `SELECT a.tipo, a.anterior, COALESCE(c.slug, p.slug, s.slug) AS actual FROM slugs_anteriores a
         LEFT JOIN careers c ON a.tipo = 'carrera' AND c.id = a.entidad_id
         LEFT JOIN learning_paths p ON a.tipo = 'ruta' AND p.id = a.entidad_id
         LEFT JOIN skills s ON a.tipo = 'competencia' AND s.id = a.entidad_id`,
    );
    const de = Object.fromEntries(rows.map((r) => [`${r.tipo}:${r.anterior}`, r.actual]));
    expect(de['carrera:aseguramiento-calidad']).toBe('aseguramiento-de-calidad');
    expect(de['ruta:regulatory-affairs']).toBe('asuntos-regulatorios');
    expect(de['competencia:bpm-gmp']).toBe('buenas-practicas-de-manufactura');
    expect(de['competencia:change-control']).toBe('control-de-cambios');
    expect(rows.every((r) => r.actual)).toBe(true);
    // Los nombres visibles también: en español y con tildes.
    const ruta = (await base.db.query(`SELECT name, seo_title FROM learning_paths WHERE slug = 'aseguramiento-de-calidad-desde-cero'`)).rows[0];
    expect(ruta).toEqual({ name: 'Aseguramiento de calidad desde cero', seo_title: 'Ruta de aseguramiento de calidad desde cero | Edvanta' });
  });

  it('las descripciones de competencias quedan con tildes (074)', async () => {
    const { rows } = await base.db.query(
      "SELECT slug, description FROM skills WHERE slug IN ('asuntos-regulatorios', 'sistemas-de-gestion-de-calidad', 'six-sigma', 'medical-affairs') ORDER BY slug",
    );
    expect(rows.map((r) => r.description)).toEqual([
      'Gestión del cumplimiento regulatorio durante el ciclo de vida del producto.',
      'Intercambio científico y estrategia médica basada en evidencia.',
      'Diseño, mantenimiento y mejora de un sistema de gestión de calidad.',
      'Reducción de variabilidad y resolución de problemas basada en datos.',
    ]);
    // Ninguna descripción publicada conserva las formas sin tilde más comunes.
    const { rows: sinTilde } = await base.db.query(
      "SELECT slug FROM skills WHERE status = 'published' AND description ~ '(Gestion |gestion |cion[ ,.]|Diseno|Analisis|calculo|cientifico|medica |farmaceutica[.])'",
    );
    expect(sinTilde).toEqual([]);
  });

  it('el grafo de recomendaciones solo usa nombres que existen en la base', async () => {
    const grafo = slugsDelGrafo();
    const existen = { carreras: await slugsDe('careers'), rutas: await slugsDe('learning_paths'), competencias: await slugsDe('skills') };
    for (const [tipo, lista] of Object.entries(grafo)) {
      expect(lista.length, tipo).toBeGreaterThan(0);
      expect(lista.filter((s) => !existen[tipo].has(s)), tipo).toEqual([]);
    }
  });

  it('las páginas de carrera, ruta y competencia: 200 con su título, 301 desde el nombre viejo, 404 si no existe', async () => {
    const plantilla = '<!doctype html><html><head><title>Edvanta</title><meta name="description" content="x" /><link rel="canonical" href="https://edvanta.co/" /></head><body><div id="root"></div></body></html>';
    const app = express();
    app.use('/api', crearRutasPublicas({ db: base.db, sitio: 'https://edvanta.test', obtenerPlantilla: async () => plantilla }));
    const server = await new Promise((resolve) => { const s = app.listen(0, '127.0.0.1', () => resolve(s)); });
    const pedir = (ruta) => fetch(`http://127.0.0.1:${server.address().port}/api${ruta}`, { redirect: 'manual' });
    try {
      const viejo = await pedir('/paginas/carreras/aseguramiento-calidad?utm_source=x');
      expect(viejo.status).toBe(301);
      expect(viejo.headers.get('location')).toBe('https://edvanta.test/carreras/aseguramiento-de-calidad?utm_source=x');
      expect((await pedir('/paginas/rutas/quality-assurance-desde-cero')).headers.get('location'))
        .toBe('https://edvanta.test/rutas/aseguramiento-de-calidad-desde-cero');
      expect((await pedir('/paginas/competencias/bpm-gmp')).headers.get('location'))
        .toBe('https://edvanta.test/competencias/buenas-practicas-de-manufactura');
      expect((await pedir('/paginas/competencias/Control-De-Cambios')).headers.get('location'))
        .toBe('https://edvanta.test/competencias/control-de-cambios');

      const carrera = await pedir('/paginas/carreras/aseguramiento-de-calidad');
      expect(carrera.status).toBe(200);
      const html = await carrera.text();
      expect(html).toContain('<title>Carrera en aseguramiento de calidad farmacéutica | Edvanta</title>');
      expect(html).toContain('<link rel="canonical" href="https://edvanta.test/carreras/aseguramiento-de-calidad"');
      expect(html).toContain('<h1>Aseguramiento de calidad</h1>');
      expect(html).toContain('"@type":"BreadcrumbList"');
      const competencia = await (await pedir('/paginas/competencias/buenas-practicas-de-manufactura')).text();
      // Con «: carreras, cursos y rutas» pasaría de 60 caracteres: queda el nombre con la marca.
      expect(competencia).toContain('<title>Buenas Prácticas de Manufactura (BPM/GMP) | Edvanta</title>');
      // Las rutas fijas del sitio (sin ficha en la base) también tienen página.
      const fija = await pedir('/paginas/rutas/calidad-y-auditoria');
      expect(fija.status).toBe(200);
      expect(await fija.text()).toContain('<li>Comprender sistemas de gestión</li>');

      // El contenido va escrito en el HTML, con enlaces a las páginas vecinas
      // del grafo, para quien no ejecuta JavaScript.
      expect(html).toContain('<h2>Qué hace</h2>');
      expect(html).toContain('<li>Administrar procedimientos y registros</li>');
      expect(html).toContain('<h2>Competencias clave</h2>');
      expect(html).toContain('<a href="/competencias/buenas-practicas-de-manufactura">');
      expect(competencia).toContain('<h2>Carreras que la requieren</h2>');
      expect(competencia).toContain('<a href="/carreras/aseguramiento-de-calidad">Aseguramiento de calidad</a>');

      const nada = await pedir('/paginas/carreras/no-existe');
      expect(nada.status).toBe(404);
      expect(await nada.text()).toContain('noindex');

      const sitemap = await (await pedir('/sitemap-profesional.xml')).text();
      expect(sitemap).toContain('<loc>https://edvanta.test/carreras/aseguramiento-de-calidad</loc>');
      expect(sitemap).toContain('<loc>https://edvanta.test/competencias/buenas-practicas-de-manufactura</loc>');
      expect(sitemap).toContain('<loc>https://edvanta.test/rutas/calidad-y-auditoria</loc>');
      expect(sitemap).not.toMatch(/aseguramiento-calidad<|bpm-gmp|regulatory-affairs/);

      const tabla = await (await pedir('/direcciones')).json();
      expect(tabla.data).toContainEqual(expect.objectContaining({
        entidad: 'competencia', antigua: '/competencias/bpm-gmp', nueva: '/competencias/buenas-practicas-de-manufactura',
      }));
    } finally {
      await new Promise((resolve) => server.close(resolve));
    }
  });

  // ── Sin afiches «Curso GRATIS» (062) ────────────────────────
  it('los cursos que apuntaban a un afiche pasan a la portada real de Edutin', async () => {
    await base.db.exec(`
      INSERT INTO courses (title, slug, image_url) VALUES
        ('Gestión de calidad', 'prueba-afiche-calidad', '/img/cursos/gestion-de-calidad.webp'),
        ('Lean Six Sigma', 'prueba-afiche-lss', '/img/cursos/posters/lean-six-sigma.jpg'),
        ('Otro afiche', 'prueba-afiche-otro', '/img/cursos/posters/otro.webp'),
        ('Con su portada', 'prueba-portada-propia', '/img/cursos/edutin/12938.jpg');
    `);
    await base.db.exec(cleanMigrationSql(readFileSync(path.join(dir, '062_cursos_sin_afiches.sql'), 'utf8')));
    const { rows } = await base.db.query(`SELECT slug, image_url FROM courses WHERE slug LIKE 'prueba-%' ORDER BY slug`);
    expect(Object.fromEntries(rows.map((r) => [r.slug, r.image_url]))).toEqual({
      'prueba-afiche-calidad': '/img/cursos/edutin/12938.jpg',
      'prueba-afiche-lss': '/img/cursos/edutin/12588.jpg',
      'prueba-afiche-otro': null,
      'prueba-portada-propia': '/img/cursos/edutin/12938.jpg',
    });
    await base.db.exec(`DELETE FROM courses WHERE slug LIKE 'prueba-%'`);
  });

  it('los cuatro cursos propios de ficha corta quedan con descripción, público y resultados (117)', async () => {
    const titulos = [
      'Central de Mezclas: Preparaciones Estériles, BPE y Gestión de la Calidad',
      'Validaciones y Calificaciones en la Industria Farmacéutica',
      'Asuntos Regulatorios Sanitarios ante INVIMA',
      'Autocuidado de la tiroides',
    ];
    const { rows } = await base.db.query(
      `SELECT title, description_html, audience, prerequisites, learning_outcomes
         FROM aula_courses WHERE kind = 'edvanta' AND deleted_at IS NULL AND title = ANY($1)`,
      [titulos],
    );
    expect(rows.map((r) => r.title).sort()).toEqual([...titulos].sort());
    for (const r of rows) {
      expect(r.description_html.length, r.title).toBeGreaterThan(400);
      expect(r.audience.length, r.title).toBeGreaterThan(60);
      expect(r.prerequisites.length, r.title).toBeGreaterThan(20);
      // El de la tiroides ya traía 4 resultados (033): la migración no los pisa.
      expect(r.learning_outcomes.length, r.title).toBeGreaterThanOrEqual(4);
    }
  });
});

describe('ficha pública de curso · temario', () => {
  it('numera los módulos y enseña títulos y duraciones, nunca el contenido', () => {
    const temario = temarioPublico({
      modules: [
        {
          id: 7,
          title: 'Fundamentos',
          lessons: [
            {
              id: 11,
              title: 'Qué son las BPM',
              durationMinutes: 12,
              isRequired: true,
              blocks: [{ type: 'video', data: { videoId: 'secreto' } }, { type: 'texto', data: { html: '<p>x</p>' } }],
            },
            { id: 12, title: 'Lectura complementaria', durationMinutes: 0, isRequired: false, blocks: [] },
          ],
        },
      ],
    });

    expect(temario).toEqual([{
      id: 7,
      numero: 1,
      title: 'Fundamentos',
      lessons: [
        { id: 11, title: 'Qué son las BPM', durationMinutes: 12, isRequired: true, hasVideo: true },
        { id: 12, title: 'Lectura complementaria', durationMinutes: null, isRequired: false, hasVideo: false },
      ],
    }]);
    // El contenido de la clase no viaja: solo se dice que hay video.
    expect(JSON.stringify(temario)).not.toContain('secreto');
  });

  it('aguanta un snapshot vacío o mal formado sin reventar', () => {
    expect(temarioPublico(null)).toEqual([]);
    expect(temarioPublico({})).toEqual([]);
    expect(temarioPublico({ modules: [{ id: 1, title: 'Sin clases' }] }))
      .toEqual([{ id: 1, numero: 1, title: 'Sin clases', lessons: [] }]);
  });
});
