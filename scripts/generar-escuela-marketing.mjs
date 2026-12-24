/**
 * Siembra los cinco primeros cursos de la Escuela de Marketing y Comunicación
 * Farmacéutica a partir de scripts/datos/escuela-marketing.mjs:
 *
 *   api/migrations/250_cursos_escuela_marketing.sql   cursos, unidades y clases
 *   docs/temarios/<curso>.md                          títulos exactos de la plataforma
 *
 *   node scripts/generar-escuela-marketing.mjs
 *
 * Los cursos se crean en BORRADOR, con certificado de COP 60.000 como los demás
 * cursos para profesionales (la primera unidad queda abierta). Los publica la
 * dirección académica cuando lea las clases. Las clases escritas con la
 * plantilla llegan en sus propias migraciones (generar-migracion-experiencias).
 * No editar la migración a mano: se corrigen los datos y se vuelve a generar.
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { AREA, CATEGORIA, CURSOS, MINUTOS_POR_CLASE } from './datos/escuela-marketing.mjs';

const raiz = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const MIGRACION = '250_cursos_escuela_marketing.sql';
const T = 'mk';
const txt = (s) => { if (String(s).includes(`$${T}`)) throw new Error('El texto contiene la etiqueta de cadena'); return `$${T}t$${s}$${T}t$`; };
const json = (o) => `$${T}j$${JSON.stringify(o)}$${T}j$::jsonb`;
const arr = (xs) => `ARRAY[${xs.map((x) => txt(x)).join(', ')}]::text[]`;
const esc = (s) => String(s).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');

const titulos = new Set();
for (const c of CURSOS) {
  if (titulos.has(c.title)) throw new Error(`Curso repetido: ${c.title}`);
  titulos.add(c.title);
  const clases = c.unidades.flatMap((u) => u.clases.map((x) => x.titulo));
  const rep = clases.find((t, i) => clases.indexOf(t) !== i);
  if (rep) throw new Error(`Clase repetida en ${c.title}: ${rep}`);
}

const descripcion = (c, minutos) => {
  const temario = c.unidades.map((u) => `<li><strong>${esc(u.titulo)}</strong>: ${u.clases.map((x) => esc(x.titulo.replace(/^Introducción al curso: /, ''))).join('; ')}.</li>`).join('');
  return `<p>${esc(c.short)}</p>`
    + `<h2>Objetivo</h2><p>${esc(c.objective)}</p>`
    + `<h2>Para quién es</h2><p>${esc(c.audience)}</p>`
    + `<h2>Cómo está organizado</h2><p>Cuatro unidades de tres clases (${Math.round(minutos / 60)} horas). Cada clase abre con un caso, enseña con lectura citada, imágenes de artículos científicos, diagramas y tablas, y cierra con un ejemplo resuelto, una práctica con pistas, un caso para decidir y tarjetas de repaso. La última clase es el proyecto final.</p>`
    + `<h2>Temario</h2><ul>${temario}</ul>`
    + '<h2>Parte de una ruta</h2><p>Es uno de los cinco cursos con los que abre la Escuela de Marketing y Comunicación Farmacéutica de Edvanta: Fundamentos, Publicidad y Promoción Ética, Visita Médica, Marketing Digital y Marketing en Droguerías. Se pueden tomar por separado; el orden sugerido empieza por Fundamentos.</p>';
};

const sql = [`-- ============================================================
--  ${MIGRACION} — Escuela de Marketing y Comunicación Farmacéutica
--
--  Generado por scripts/generar-escuela-marketing.mjs a partir de
--  scripts/datos/escuela-marketing.mjs. No editar a mano.
--
--  Los cinco primeros cursos de la escuela (docs/escuela-marketing/DISENO.md):
${CURSOS.map((c) => `--    · ${c.title}`).join('\n')}
--  Cada uno: 4 unidades, 12 clases y ${12 * MINUTOS_POR_CLASE} minutos.
--
--  Área: ${AREA}; categoría: ${CATEGORIA}. Se crean en BORRADOR, con
--  certificado de COP 60.000 (la primera unidad queda abierta). Cada clase
--  lleva su objetivo como adelanto; las clases escritas con la plantilla
--  (docs/PLANTILLA-CLASE.md) llegan en las migraciones 251 en adelante y
--  reemplazan ese adelanto. Idempotente: si un curso ya existe, no lo toca.
-- ============================================================
`];

const temarios = [];
CURSOS.forEach((c, n) => {
  const minutos = c.unidades.reduce((s, u) => s + u.clases.length * MINUTOS_POR_CLASE, 0);
  const tag = `${T}${String(n + 1).padStart(2, '0')}`;
  sql.push(`
-- ─── ${c.title} ───
DO $${tag}$
DECLARE
  v_curso  BIGINT;
  v_unidad BIGINT;
  v_clase  BIGINT;
BEGIN
  IF EXISTS (SELECT 1 FROM aula_courses WHERE title = ${txt(c.title)} AND deleted_at IS NULL) THEN
    RETURN;
  END IF;

  INSERT INTO aula_courses
    (kind, title, short_description, description_html, category, area, level, tags,
     objective, learning_outcomes, audience, duration_minutes, author_name, status, modality, cover_url, publico, certificate_price)
  VALUES ('edvanta', ${txt(c.title)}, ${txt(c.short)},
          ${txt(descripcion(c, minutos))},
          ${txt(CATEGORIA)}, ${txt(AREA)}, '${c.level}', ${arr(c.tags)},
          ${txt(c.objective)},
          ${arr(c.outcomes)},
          ${txt(c.audience)},
          ${minutos}, 'Edvanta', 'borrador', 'asincronica', NULL, 'profesionales', 60000)
  RETURNING id INTO v_curso;
`);
  const md = [`# Temario: ${c.title}\n`, `Títulos exactos de la plataforma (migración ${MIGRACION}, generados desde \`scripts/datos/escuela-marketing.mjs\`). La dirección pública se asigna al publicar el curso.\n`];
  let k = 0;
  c.unidades.forEach((u, ui) => {
    sql.push(`
  INSERT INTO aula_modules (course_id, title, sort_order)
  VALUES (v_curso, ${txt(u.titulo)}, ${ui})
  RETURNING id INTO v_unidad;`);
    md.push(`\n## ${u.titulo}\n`);
    u.clases.forEach((cl, ci) => {
      k += 1;
      md.push(`${k}. ${cl.titulo} — \`por asignar al publicar\``);
      sql.push(`
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, ${txt(cl.titulo)}, 'Unidad ${ui + 1} · Clase ${ui + 1}.${ci + 1}', ${ci}, 'manual', ${MINUTOS_POR_CLASE}, TRUE)
  RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'destacado', 0, ${json({ tone: 'info', title: 'En esta clase', html: `<p>${esc(cl.objetivo)}</p>` })});
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
  VALUES (v_clase, 'texto', 1, ${json({ html: `<p><strong>Al terminar podrás:</strong> ${esc(cl.objetivo.charAt(0).toLowerCase() + cl.objetivo.slice(1))}</p><p>El texto completo de esta clase se está escribiendo con la plantilla de clases de Edvanta: caso inicial, lectura citada, imágenes de artículos científicos, práctica y repaso.</p>` })});`);
    });
  });
  sql.push(`
END $${tag}$;
`);
  temarios.push([c, `${md.join('\n')}\n`]);
});

writeFileSync(path.join(raiz, 'api', 'migrations', MIGRACION), sql.join(''), 'utf8');
mkdirSync(path.join(raiz, 'docs', 'temarios'), { recursive: true });
const slug = (s) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/^curso de /, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
for (const [c, md] of temarios) writeFileSync(path.join(raiz, 'docs', 'temarios', `${slug(c.title)}.md`), md, 'utf8');
console.log(`Escrita api/migrations/${MIGRACION}: ${CURSOS.length} cursos, ${CURSOS.reduce((s, c) => s + c.unidades.reduce((a, u) => a + u.clases.length, 0), 0)} clases.`);
console.log(`Temarios: ${temarios.map(([c]) => `docs/temarios/${slug(c.title)}.md`).join(', ')}`);
