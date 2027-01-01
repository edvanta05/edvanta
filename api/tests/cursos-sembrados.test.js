/**
 * Los cursos que montan las migraciones de contenido.
 *
 * Una migración de cientos de kilobytes no se puede dar por buena porque
 * «corra sin error»: podría haber creado los cursos vacíos. Y lo que de
 * verdad importa es que el Aula los pueda PUBLICAR, porque publicar arma
 * un snapshot y lo pasa por validateSnapshot; si ahí aparece un fallo,
 * el botón contesta «el curso aún no se puede publicar» y nos
 * enteraríamos con los cursos ya creados en producción.
 *
 * Así que aquí se construye el snapshot real de cada uno y se valida
 * igual que lo hace el botón.
 */
import { PGlite } from '@electric-sql/pglite';
import { pg_trgm } from '@electric-sql/pglite/contrib/pg_trgm';
import { pgcrypto } from '@electric-sql/pglite/contrib/pgcrypto';
import { unaccent } from '@electric-sql/pglite/contrib/unaccent';
import { uuid_ossp } from '@electric-sql/pglite/contrib/uuid_ossp';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { beforeAll, afterAll, describe, expect, it } from 'vitest';
import { cleanMigrationSql } from '../lib/sql-text.js';
import { fromPglite } from '../lib/aula/db.js';
import { avatarAsignado, esDeIngles } from '../lib/aula/avatares.js';
import { instrucciones } from '../lib/aula/avatar-ia.js';
import { sanitizeRichText } from '../lib/aula/richtext.js';
import { buildSnapshot, validateSnapshot } from '../lib/aula/snapshot.js';
import { publicarAprobados } from '../lib/aula/publicaciones.js';
import { REESCRITOS_SIN_REVISAR } from '../lib/revision-de-clases.js';

const dir = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'migrations');

/** Cada línea de cursos: su categoría y lo que debe haber quedado. */
const LINEAS = [
  { categoria: 'Calidad farmacéutica', cursos: 10, unidades: 50, clases: 338 },
  { categoria: 'Asuntos regulatorios', cursos: 10, unidades: 50, clases: 333 },
  { categoria: 'Asuntos regulatorios — productos especiales', cursos: 10, unidades: 50, clases: 336 },
  { categoria: 'Farmacología', cursos: 12, unidades: 60, clases: 405 },
  // 5 unidades + el anexo de fichas de medicamentos en cada curso.
  { categoria: 'Farmacoterapia', cursos: 4, unidades: 24, clases: 154 },
];

let pglite;
let db;

beforeAll(async () => {
  pglite = new PGlite({ extensions: { pg_trgm, pgcrypto, unaccent, uuid_ossp } });
  for (const f of readdirSync(dir).filter((x) => x.endsWith('.sql')).sort()) {
    await pglite.exec(cleanMigrationSql(readFileSync(path.join(dir, f), 'utf8')));
  }
  db = fromPglite(pglite);
}, 240_000);

afterAll(async () => { await pglite?.close(); });

describe.each(LINEAS)('cursos de $categoria', ({ categoria, cursos: nCursos, unidades, clases }) => {
  let cursos;

  beforeAll(async () => {
    // El título es lo que separa estas líneas de los cursos que ya
    // existían: «Asuntos Regulatorios Sanitarios ante INVIMA», de la
    // migración 034, comparte categoría con esta tanda y se colaba en la
    // cuenta. Los de estos archivos empiezan todos por «Curso de ».
    cursos = (await pglite.query(
      `SELECT id, title, status, duration_minutes FROM aula_courses
        WHERE category = $1 AND kind = 'edvanta' AND deleted_at IS NULL
          AND title LIKE 'Curso de %'
        ORDER BY id`,
      [categoria],
    )).rows;
  });

  it('están todos y en borrador', () => {
    expect(cursos).toHaveLength(nCursos);
    // Publicar es una decisión que se toma mirando el curso.
    expect(cursos.every((c) => c.status === 'borrador')).toBe(true);
  });

  it('la estructura es la que declara el archivo de origen', async () => {
    const ids = cursos.map((c) => c.id);
    const [{ m }] = (await pglite.query(
      'SELECT COUNT(*)::int AS m FROM aula_modules WHERE course_id = ANY($1)', [ids],
    )).rows;
    const [{ l }] = (await pglite.query(
      'SELECT COUNT(*)::int AS l FROM aula_lessons WHERE course_id = ANY($1)', [ids],
    )).rows;
    expect(m).toBe(unidades);
    expect(l).toBe(clases);
  });

  it('ninguna clase se queda hueca ni ningún módulo sin clases', async () => {
    const ids = cursos.map((c) => c.id);
    const [{ huecas }] = (await pglite.query(
      `SELECT COUNT(*)::int AS huecas FROM aula_lessons l
        WHERE l.course_id = ANY($1)
          AND (btrim(coalesce(l.title, '')) = '' OR btrim(coalesce(l.subtitle, '')) = ''
               OR NOT EXISTS (SELECT 1 FROM aula_lesson_blocks b WHERE b.lesson_id = l.id))`,
      [ids],
    )).rows;
    expect(huecas).toBe(0);

    const { rows: vacios } = await pglite.query(
      `SELECT m.title FROM aula_modules m
        WHERE m.course_id = ANY($1)
          AND NOT EXISTS (SELECT 1 FROM aula_lessons l WHERE l.module_id = m.id AND l.deleted_at IS NULL)`,
      [ids],
    );
    expect(vacios.map((r) => r.title)).toEqual([]);
  });

  it('los bloques están bien formados y solo apuntan a http(s)', async () => {
    const ids = cursos.map((c) => c.id);
    const [{ rotos }] = (await pglite.query(
      `SELECT COUNT(*)::int AS rotos
         FROM aula_lesson_blocks b JOIN aula_lessons l ON l.id = b.lesson_id
        WHERE l.course_id = ANY($1)
          AND ((b.type = 'video'  AND b.data->>'source' IS DISTINCT FROM 'sitio'
                AND (b.data->>'videoId' IS NULL OR b.data->>'provider' IS NULL))
            -- El video propio de la clase (326): un MP4 del sitio, sin proveedor.
            OR (b.type = 'video'  AND b.data->>'source' = 'sitio'
                AND coalesce(b.data->>'url', '') !~ '^/videos/clases/[a-z0-9-]+/[a-z0-9-]+\\.mp4$')
            OR (b.type = 'enlace' AND (b.data->>'url' IS NULL OR b.data->>'title' IS NULL))
            OR (b.type = 'texto'  AND btrim(coalesce(b.data->>'html', '')) = ''))`,
      [ids],
    )).rows;
    expect(rotos).toBe(0);

    // Aquí es donde se colaría un javascript: si alguien edita el origen.
    const [{ raros }] = (await pglite.query(
      `SELECT COUNT(*)::int AS raros
         FROM aula_lesson_blocks b JOIN aula_lessons l ON l.id = b.lesson_id
        WHERE l.course_id = ANY($1) AND b.type IN ('enlace', 'video')
          AND NOT (b.type = 'video' AND b.data->>'source' IS NOT DISTINCT FROM 'sitio')
          AND b.data->>'url' !~* '^https?://'`,
      [ids],
    )).rows;
    expect(raros).toBe(0);
  });

  it('todos pasan la validación de publicar', async () => {
    const fallos = [];
    for (const c of cursos) {
      const snapshot = await buildSnapshot(db, c.id);
      const { errors } = validateSnapshot(snapshot, { status: 'borrador', kind: 'edvanta' });
      if (errors.length) fallos.push(`${c.title}: ${errors.slice(0, 3).map((e) => e.message).join(' | ')}`);
    }
    expect(fallos).toEqual([]);
  }, 240_000);
});

// Escuela de Habilidades Blandas (075): un área propia, cuatro etiquetas
// finas, y dos títulos que empiezan por «Curso para», por eso va aparte.
const INGLES = 'Curso de Inglés A1 para Químicos Farmacéuticos'; // 344: en borrador, aparte
describe('cursos de la Escuela de Habilidades Blandas', () => {
  let cursos;

  beforeAll(async () => {
    cursos = (await pglite.query(
      `SELECT id, title, status, category FROM aula_courses
        WHERE area = 'Habilidades Blandas' AND kind = 'edvanta' AND deleted_at IS NULL AND title <> $1
        ORDER BY id`,
      [INGLES],
    )).rows;
  });

  it('están los diez, en borrador y con sus cuatro etiquetas finas', () => {
    expect(cursos).toHaveLength(10);
    expect(cursos.every((c) => c.status === 'borrador')).toBe(true);
    expect([...new Set(cursos.map((c) => c.category))].sort()).toEqual([
      'Comunicación interpersonal', 'Liderazgo y relaciones laborales', 'Oratoria y presentaciones', 'Servicio al paciente',
    ]);
  });

  it('cuatro unidades y ocho clases en texto por curso, ninguna hueca', async () => {
    const { rows } = await pglite.query(
      `SELECT c.id,
              (SELECT COUNT(*)::int FROM aula_modules m WHERE m.course_id = c.id) AS unidades,
              (SELECT COUNT(*)::int FROM aula_lessons l WHERE l.course_id = c.id) AS clases,
              (SELECT COUNT(*)::int FROM aula_lessons l WHERE l.course_id = c.id
                  AND NOT EXISTS (SELECT 1 FROM aula_lesson_blocks b WHERE b.lesson_id = l.id AND b.type = 'texto')) AS sin_texto
         FROM aula_courses c WHERE c.id = ANY($1)`,
      [cursos.map((c) => c.id)],
    );
    expect(rows).toHaveLength(10);
    for (const r of rows) {
      expect(r.unidades).toBe(4);
      expect(r.clases).toBe(8);
      expect(r.sin_texto).toBe(0);
    }
  });

  it('lo que se ve no trae marcas de trabajo', async () => {
    const { rows } = await pglite.query(
      `SELECT l.title FROM aula_lesson_blocks b
         JOIN aula_lessons l ON l.id = b.lesson_id
         JOIN aula_courses c ON c.id = l.course_id
        WHERE c.area = 'Habilidades Blandas' AND b.data::text ~* $1`,
      ['por confirmar|\\[pendiente|pendiente de revisi'],
    );
    expect(rows).toEqual([]);
  });

  it('todos pasan la validación de publicar', async () => {
    const fallos = [];
    for (const c of cursos) {
      const snapshot = await buildSnapshot(db, c.id);
      const { errors } = validateSnapshot(snapshot, { status: 'borrador', kind: 'edvanta' });
      if (errors.length) fallos.push(`${c.title}: ${errors.slice(0, 3).map((e) => e.message).join(' | ')}`);
    }
    expect(fallos).toEqual([]);
  }, 240_000);
});

// Escuela de Marketing y Comunicación Farmacéutica (250): cinco cursos de
// cuatro unidades y tres clases. Las clases escritas con la plantilla
// llegan en las migraciones 251 en adelante. El sexto, de marketing con
// inteligencia artificial (338), tiene ocho clases y se queda en borrador
// hasta que Karla lo apruebe.
const CON_IA = 'Curso de Marketing Farmacéutico con Inteligencia Artificial';
describe('cursos de la Escuela de Marketing y Comunicación Farmacéutica', () => {
  let cursos;

  beforeAll(async () => {
    cursos = (await pglite.query(
      `SELECT id, title, status, category, certificate_price FROM aula_courses
        WHERE area = 'Marketing Farmacéutico' AND kind = 'edvanta' AND deleted_at IS NULL AND title <> $1
        ORDER BY id`,
      [CON_IA],
    )).rows;
  });

  it('están los cinco, en borrador, con su categoría y su certificado', () => {
    expect(cursos.map((c) => c.title)).toEqual([
      'Curso de Fundamentos del Marketing Farmacéutico',
      'Curso de Publicidad y Promoción Ética de Medicamentos',
      'Curso de Visita Médica y Comunicación Basada en Evidencia',
      'Curso de Marketing Digital Farmacéutico',
      'Curso de Marketing en Droguerías y Farmacias',
    ]);
    expect(cursos.every((c) => c.status === 'borrador' && c.category === 'Marketing farmacéutico')).toBe(true);
    // Precio por nivel (migración 294): básico 60.000, intermedio 80.000.
    expect(cursos.map((c) => c.certificate_price)).toEqual([60000, 80000, 80000, 80000, 60000]);
  });

  it('cuatro unidades y doce clases por curso, ninguna hueca', async () => {
    const { rows } = await pglite.query(
      `SELECT c.id,
              (SELECT COUNT(*)::int FROM aula_modules m WHERE m.course_id = c.id) AS unidades,
              (SELECT COUNT(*)::int FROM aula_lessons l WHERE l.course_id = c.id) AS clases,
              (SELECT COUNT(*)::int FROM aula_lessons l WHERE l.course_id = c.id
                  AND NOT EXISTS (SELECT 1 FROM aula_lesson_blocks b WHERE b.lesson_id = l.id AND b.deleted_at IS NULL)) AS huecas
         FROM aula_courses c WHERE c.id = ANY($1)`,
      [cursos.map((c) => c.id)],
    );
    expect(rows).toHaveLength(5);
    for (const r of rows) {
      expect(r.unidades).toBe(4);
      expect(r.clases).toBe(12);
      expect(r.huecas).toBe(0);
    }
  });

  it('todos pasan la validación de publicar', async () => {
    const fallos = [];
    for (const c of cursos) {
      const snapshot = await buildSnapshot(db, c.id);
      const { errors } = validateSnapshot(snapshot, { status: 'borrador', kind: 'edvanta' });
      if (errors.length) fallos.push(`${c.title}: ${errors.slice(0, 3).map((e) => e.message).join(' | ')}`);
    }
    expect(fallos).toEqual([]);
  }, 240_000);
});

describe('las categorías con las que se agrupan', () => {
  it('cada curso profesional cae en una, y solo en una', async () => {
    const { rows } = await pglite.query(
      `SELECT area, COUNT(*)::int AS n FROM aula_courses
        WHERE kind = 'edvanta' AND deleted_at IS NULL
        GROUP BY area ORDER BY area NULLS LAST`,
    );
    const porArea = Object.fromEntries(rows.map((r) => [r.area ?? '(sin área)', r.n]));

    // Una por escuela con cursos propios: si aparece otra, alguien creó
    // una categoría nueva sin decidir dónde encaja.
    const areas = rows.map((r) => r.area).filter(Boolean).sort();
    // Las dos últimas son de los cursos por producto (277): siguen en
    // borrador y no tienen escuela. Al publicarlos van a la página para
    // instituciones y a «Mi tratamiento» (docs/cursos-de-producto/DISENO.md).
    expect(areas).toEqual(['Asuntos Regulatorios', 'Calidad', 'Farmacología', 'Habilidades Blandas', 'Marketing Farmacéutico', 'Mi Tratamiento', 'Visita Médica por Producto']);

    expect(porArea['Calidad']).toBe(15);               // 10 sembrados + 4 anteriores + manipulación de alimentos (161)
    expect(porArea['Asuntos Regulatorios']).toBe(21);  // 10 + 10 + el que ya existía
    expect(porArea['Farmacología']).toBe(16);          // 12 de farmacología + 4 de farmacoterapia
    expect(porArea['Habilidades Blandas']).toBe(11);   // la escuela de la migración 075 y el de inglés (344)
    expect(porArea['Marketing Farmacéutico']).toBe(6); // los primeros cinco de la escuela (250) y el de inteligencia artificial (338)
    expect(porArea['Visita Médica por Producto']).toBe(9); // un curso por producto para visitadores (277)
    expect(porArea['Mi Tratamiento']).toBe(9);             // su curso hermano para pacientes (277)
    // Autocuidado de la tiroides se queda fuera a propósito: es para
    // pacientes, no formación profesional.
    expect(porArea['(sin área)']).toBe(1);
  });

  // Una portada mal puesta no da error: el curso sale con la imagen de
  // otro y nadie se entera hasta que lo ve un alumno.
  it('las portadas apuntan a un archivo que existe, y ninguna se repite', async () => {
    const { rows } = await pglite.query(
      `SELECT title, cover_url FROM aula_courses
        WHERE kind = 'edvanta' AND deleted_at IS NULL AND cover_url LIKE '/img/%'
        ORDER BY title`,
    );
    expect(rows.length).toBeGreaterThanOrEqual(19);

    const publico = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', '..', 'public');
    for (const { title, cover_url: url } of rows) {
      expect(existsSync(path.join(publico, url)), `${title} → falta ${url}`).toBe(true);
    }
    // Dos cursos con la misma portada casi siempre es un copiar y pegar.
    const urls = rows.map((r) => r.cover_url);
    expect(new Set(urls).size).toBe(urls.length);
  });

  it('asigna las 76 portadas editoriales (53 de la 118 y 23 de la 329) a sus cursos', async () => {
    const { rows } = await pglite.query(
      `SELECT title, cover_url FROM aula_courses
        WHERE kind = 'edvanta' AND deleted_at IS NULL
          AND cover_url LIKE '/img/cursos/portadas-2026/%'
        ORDER BY title`,
    );

    expect(rows).toHaveLength(76);
    expect(new Set(rows.map((r) => r.cover_url)).size).toBe(76);
  });

  it('los de farmacología y farmacoterapia tienen portada', async () => {
    const { rows } = await pglite.query(
      `SELECT title FROM aula_courses
        WHERE kind = 'edvanta' AND deleted_at IS NULL AND area = 'Farmacología'
          AND cover_url IS NULL AND cover_file_id IS NULL
        ORDER BY title`,
    );
    // Esta línea está completa; si vuelve a aparecer alguna sin portada,
    // es que se creó un curso nuevo y se quedó con el hueco gris.
    expect(rows.map((r) => r.title)).toEqual([]);
  });

  it('ningún curso con categoría conocida se queda sin área', async () => {
    const { rows } = await pglite.query(
      `SELECT title, category FROM aula_courses
        WHERE kind = 'edvanta' AND deleted_at IS NULL AND area IS NULL
          AND (category LIKE 'Calidad%' OR category LIKE 'Asuntos regulatorios%'
               OR category = 'Farmacología' OR category = 'Servicio farmacéutico')`,
    );
    expect(rows).toEqual([]);
  });
});

describe('farmacoterapia: lo que se ve no trae marcas de trabajo', () => {
  it('ningún bloque dice «por confirmar» ni «pendiente de revisión»', async () => {
    const { rows } = await pglite.query(
      `SELECT l.title, b.type FROM aula_lesson_blocks b
         JOIN aula_lessons l ON l.id = b.lesson_id
         JOIN aula_courses c ON c.id = l.course_id
        WHERE c.category = 'Farmacoterapia'
          AND b.data::text ~* $1`,
      ['por confirmar|\\[pendiente|revisado por: \\['],
    );
    expect(rows).toEqual([]);
  });

  it('las fichas de medicamentos se consultan, pero no son obligatorias', async () => {
    const { rows } = await pglite.query(
      `SELECT l.is_required, count(*)::int AS n FROM aula_lessons l
         JOIN aula_modules m ON m.id = l.module_id
         JOIN aula_courses c ON c.id = l.course_id
        WHERE c.category = 'Farmacoterapia' AND m.title = 'Anexo. Fichas de medicamentos'
        GROUP BY l.is_required`,
    );
    expect(rows).toEqual([{ is_required: false, n: 18 }]);
  });
});

describe('gestión de calidad con las normas ISO vigentes (188, 190 y 191)', () => {
  it('la unidad 3 y su quiz citan ISO 9001:2026, sin duplicados', async () => {
    const { rows } = await pglite.query(
      `SELECT m.title AS unidad, a.title AS quiz
         FROM aula_assessments a
         JOIN aula_modules m ON m.id = a.module_id
         JOIN aula_courses c ON c.id = a.course_id
        WHERE c.kind = 'edvanta' AND c.title = 'Curso de Gestión de Calidad Farmacéutica'
          AND c.deleted_at IS NULL AND a.deleted_at IS NULL
          AND a.title LIKE 'Evaluación de la Unidad 3 %'`,
    );
    expect(rows).toEqual([{
      unidad: 'Unidad 3. Modelos de sistema de gestión de calidad: ICH Q10 e ISO 9001:2026',
      quiz: 'Evaluación de la Unidad 3 · Modelos de sistema de gestión de calidad: ICH Q10 e ISO 9001:2026',
    }]);

    const { rows: viejos } = await pglite.query(
      `SELECT 'quiz' AS tipo, a.title AS nombre FROM aula_assessments a
         JOIN aula_courses c ON c.id = a.course_id
        WHERE c.title = 'Curso de Gestión de Calidad Farmacéutica' AND a.deleted_at IS NULL AND a.title LIKE '%9001:2015%'
       UNION ALL
       SELECT 'banco', b.name FROM aula_question_banks b
         JOIN aula_courses c ON c.id = b.course_id
        WHERE c.title = 'Curso de Gestión de Calidad Farmacéutica' AND b.deleted_at IS NULL AND b.name LIKE '%9001:2015%'`,
    );
    expect(viejos).toEqual([]);
  });

  it('las fuentes de sus actividades citan ISO 9000:2026 e ISO 9001:2026 (191)', async () => {
    const { rows } = await pglite.query(
      `SELECT a.title,
              a.support_html LIKE '%ISO 9000:2026 e ISO 9001:2026%' AS cita_2026,
              a.support_html LIKE '%9001:2015%' OR a.support_html LIKE '%9000:2015%' AS cita_2015
         FROM aula_activities a
         JOIN aula_courses c ON c.id = a.course_id
        WHERE c.kind = 'edvanta' AND c.title = 'Curso de Gestión de Calidad Farmacéutica'
          AND c.deleted_at IS NULL AND a.deleted_at IS NULL
        ORDER BY a.sort_order, a.id`,
    );
    expect(rows.filter((r) => r.cita_2026)).toHaveLength(5);
    expect(rows.filter((r) => r.cita_2015)).toEqual([]);
  });
});

// Va al final: publica de verdad, y lo de arriba revisa los borradores.
describe('publicación aprobada al arrancar', () => {
  it('publica todo el catálogo aprobado con el mismo camino del botón', async () => {
    // Desde 183 se aprueba el catálogo completo de Edvanta (antes eran 15:
    // 4 de farmacoterapia, 10 de habilidades blandas y manipulación de
    // alimentos). Todos deben pasar la validación del botón «Publicar».
    // La Escuela de Marketing (250) llega después de 183: su publicación
    // la aprueba 271, y sus textos siguen sin revisión editorial.
    // Los cursos por producto (277) no tienen aprobación: se quedan en
    // borrador hasta que Karla los revise.
    const POR_PRODUCTO = `COALESCE(area, '') IN ('Visita Médica por Producto', 'Mi Tratamiento')`;
    const [{ total }] = (await pglite.query(
      `SELECT count(*)::int AS total FROM aula_courses
        WHERE kind = 'edvanta' AND deleted_at IS NULL AND NOT ${POR_PRODUCTO} AND title NOT IN ($1, $2)`,
      [CON_IA, INGLES],
    )).rows;
    expect(total).toBeGreaterThanOrEqual(20);
    const hechos = await publicarAprobados(db);
    expect(hechos).toHaveLength(total);
    const { rows: porProducto } = await pglite.query(
      `SELECT status FROM aula_courses WHERE kind = 'edvanta' AND deleted_at IS NULL AND ${POR_PRODUCTO}`,
    );
    expect(porProducto).toHaveLength(18);
    expect(porProducto.every((r) => r.status === 'borrador')).toBe(true);
    const { rows: conError } = await pglite.query(
      'SELECT course_id, error FROM aula_publicaciones_aprobadas WHERE error IS NOT NULL',
    );
    expect(conError).toEqual([]);

    const { rows: marketing } = await pglite.query(
      `SELECT c.status, v.version_number, (v.snapshot->'totals'->>'lessons')::int AS clases, s.slug
         FROM aula_courses c
         JOIN aula_course_versions v ON v.id = c.current_version_id
         LEFT JOIN public_slugs s ON s.entity = 'aula' AND s.entity_id = c.id AND s.is_current
        WHERE c.kind = 'edvanta' AND c.area = 'Marketing Farmacéutico' AND c.deleted_at IS NULL AND c.title <> $1`,
      [CON_IA],
    );
    expect(marketing).toHaveLength(5);
    expect(marketing.every((r) => r.status === 'publicado' && r.version_number === 1 && r.clases === 12)).toBe(true);
    const { rows: [conIa] } = await pglite.query("SELECT status FROM aula_courses WHERE title = $1 AND kind = 'edvanta' AND deleted_at IS NULL", [CON_IA]);
    expect(conIa.status).toBe('borrador');
    // Su dirección es la que los marca sin revisar: si cambiara, sus clases
    // dirían «Verificada por Karla» sin que ella las haya leído.
    expect(marketing.filter((r) => !REESCRITOS_SIN_REVISAR.has(r.slug)).map((r) => r.slug)).toEqual([]);

    const { rows } = await pglite.query(
      `SELECT c.title, c.status, v.version_number, v.snapshot->'totals'->>'lessons' AS clases, p.error
         FROM aula_courses c
         JOIN aula_course_versions v ON v.id = c.current_version_id
         JOIN aula_publicaciones_aprobadas p ON p.course_id = c.id
        WHERE c.category = 'Farmacoterapia'
        ORDER BY c.id`,
    );
    expect(rows).toHaveLength(4);
    for (const r of rows) {
      expect(r.status).toBe('publicado');
      expect(r.version_number).toBe(1);
      expect(r.error).toBeNull();
    }
    expect(rows.reduce((n, r) => n + Number(r.clases), 0)).toBe(154);

    const { rows: blandas } = await pglite.query(
      `SELECT c.status, v.version_number, v.snapshot->'totals'->>'lessons' AS clases, p.error
         FROM aula_courses c
         JOIN aula_course_versions v ON v.id = c.current_version_id
         JOIN aula_publicaciones_aprobadas p ON p.course_id = c.id
        WHERE c.area = 'Habilidades Blandas'`,
    );
    expect(blandas).toHaveLength(10);
    for (const r of blandas) {
      expect(r.status).toBe('publicado');
      expect(r.version_number).toBe(1);
      expect(r.error).toBeNull();
    }
    expect(blandas.reduce((n, r) => n + Number(r.clases), 0)).toBe(80);

    const [{ n }] = (await pglite.query(
      "SELECT count(*)::int AS n FROM aula_audit_log WHERE action = 'curso.publicar'",
    )).rows;
    expect(n).toBe(total);
  }, 240_000);

  it('al volver a arrancar no publica nada otra vez', async () => {
    expect(await publicarAprobados(db)).toEqual([]);
    const [{ n }] = (await pglite.query(
      `SELECT count(*)::int AS n FROM aula_course_versions v
         JOIN aula_courses c ON c.id = v.course_id WHERE c.category = 'Farmacoterapia'`,
    )).rows;
    expect(n).toBe(4);
  });
});

describe('Auditoría de Calidad cita la edición vigente de ISO 19011', () => {
  it('ni las preguntas ni las actividades nombran la de 2018', async () => {
    const { rows } = await db.query(`
      SELECT q.config->>'source' AS texto, 'pregunta' AS donde
        FROM aula_questions q JOIN aula_question_banks b ON b.id = q.bank_id
        JOIN aula_courses c ON c.id = b.course_id
       WHERE c.title = 'Curso de Auditoría de Calidad Farmacéutica' AND q.config->>'source' LIKE '%19011%'
      UNION ALL
      SELECT a.support_html, 'actividad' FROM aula_activities a JOIN aula_courses c ON c.id = a.course_id
       WHERE c.title = 'Curso de Auditoría de Calidad Farmacéutica' AND a.support_html LIKE '%19011%'`);
    const preguntas = rows.filter((f) => f.donde === 'pregunta').map((f) => f.texto);
    expect(preguntas).toHaveLength(16);
    expect(rows.length).toBeGreaterThan(preguntas.length);
    expect(rows.filter((f) => /19011:2018/.test(f.texto))).toEqual([]);
    // Los numerales eran de la edición retirada: no se arrastran a la nueva.
    expect(preguntas.filter((t) => /19011:2026,? (cláusula|capítulo|anexo)/.test(t))).toEqual([]);
    expect(preguntas).toContain('ISO 19011:2026 (muestreo).');
    expect(preguntas).toContain('ISO 19011:2026.');
  });
});

// Inglés A1 (344): nace completo, en borrador y con su tutora virtual.
const SLUG_INGLES = 'curso-de-ingles-a1-para-quimicos-farmaceuticos';
describe('curso de inglés A1 para químicos farmacéuticos', () => {
  let curso;
  beforeAll(async () => {
    [curso] = (await pglite.query("SELECT id, status, certificate_price FROM aula_courses WHERE title = 'Curso de Inglés A1 para Químicos Farmacéuticos'")).rows;
  });

  it('se siembra en borrador, con 12 unidades y 72 clases con texto', async () => {
    expect(curso.status).toBe('borrador');
    const { rows: [n] } = await pglite.query(
      `SELECT (SELECT count(*)::int FROM aula_modules WHERE course_id = $1) AS unidades,
              (SELECT count(*)::int FROM aula_lessons WHERE course_id = $1) AS clases,
              (SELECT count(DISTINCT b.lesson_id)::int FROM aula_lesson_blocks b JOIN aula_lessons l ON l.id = b.lesson_id WHERE l.course_id = $1 AND b.type = 'texto') AS con_texto`, [curso.id]);
    expect(n).toEqual({ unidades: 12, clases: 72, con_texto: 72 });
  });

  it('el editor del aula no le quita nada al texto y no promete resultados', async () => {
    const { rows } = await pglite.query("SELECT b.data->>'html' AS html FROM aula_lesson_blocks b JOIN aula_lessons l ON l.id = b.lesson_id WHERE b.type NOT IN ('imagen', 'video') AND l.course_id = $1", [curso.id]);
    const etiquetas = (h) => (h.match(/<[a-z0-9]+/g) || []).length;
    for (const { html } of rows) {
      expect(etiquetas(sanitizeRichText(html))).toBe(etiquetas(html));
      expect(html).not.toMatch(/undefined|garantiz|\[object/i);
    }
  });

  it('se puede publicar', async () => {
    expect(validateSnapshot(await buildSnapshot(db, curso.id), { status: 'borrador', kind: 'edvanta' }).errors).toEqual([]);
  });

  it('su tutora es Megan y conversa en inglés sin fingir que oye', () => {
    const avatar = avatarAsignado(SLUG_INGLES);
    expect(avatar.nombre).toBe('Megan Collins');
    expect(esDeIngles(SLUG_INGLES)).toBe(true);
    const base = { avatar, curso: 'Inglés', clases: [] };
    expect(instrucciones({ ...base, deIngles: true })).toMatch(/Práctica de inglés[\s\S]*no los oyes/);
    expect(instrucciones(base)).not.toContain('Práctica de inglés');
  });
});
