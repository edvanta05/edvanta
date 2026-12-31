/**
 * Siembra el Curso de Marketing Farmacéutico con Inteligencia Artificial a
 * partir de scripts/datos/marketing-ia.mjs:
 *
 *   api/migrations/338_curso_marketing_ia.sql                          curso, unidades y clases
 *   docs/temarios/marketing-farmaceutico-con-inteligencia-artificial.md
 *
 *   node scripts/generar-curso-marketing-ia.mjs
 *
 * El curso se crea en BORRADOR: lo publica la dirección académica cuando lea
 * las clases. El texto de las clases, el audio y los videos llegan en sus
 * propias migraciones. No editar la migración a mano, ni volver a generarla
 * cuando ya esté aplicada en producción.
 */
import { writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { AREA, CATEGORIA, CURSO as c, MINUTOS_POR_CLASE, PRECIO } from './datos/marketing-ia.mjs';

const raiz = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const MIGRACION = '338_curso_marketing_ia.sql';
const TEMARIO = 'marketing-farmaceutico-con-inteligencia-artificial.md';
const T = 'mkia';
const txt = (s) => { if (String(s).includes(`$${T}`)) throw new Error('El texto contiene la etiqueta de cadena'); return `$${T}t$${s}$${T}t$`; };
const json = (o) => `$${T}j$${JSON.stringify(o)}$${T}j$::jsonb`;
const arr = (xs) => `ARRAY[${xs.map(txt).join(', ')}]::text[]`;
const esc = (s) => String(s).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');

const clases = c.unidades.flatMap((u) => u.clases);
const minutos = clases.length * MINUTOS_POR_CLASE;
const temario = c.unidades.map((u) => `<li><strong>${esc(u.titulo)}</strong>: ${u.clases.map((x) => esc(x.titulo.replace(/^Introducción al curso: /, ''))).join('; ')}.</li>`).join('');
const descripcion = `<p>${esc(c.short)}</p>`
  + `<h2>Objetivo</h2><p>${esc(c.objective)}</p>`
  + `<h2>Para quién es</h2><p>${esc(c.audience)}</p>`
  + `<h2>Cómo está organizado</h2><p>Cuatro unidades de dos clases. Todo el curso sigue un solo caso: la campaña de un antialérgico de venta libre, de un laboratorio ficticio. Cada clase trae lectura citada en estilo Vancouver, láminas con audio, video, un procedimiento de seis pasos, una plantilla en Excel y un caso para decidir.</p>`
  + '<h2>Qué te llevas</h2><p>Las instrucciones de tu proyecto en Claude, una biblioteca de prompts, una matriz de comentarios, una ficha de evidencia, cuatro piezas, una lista de revisión y el tablero de tu campaña.</p>'
  + `<h2>Temario</h2><ul>${temario}</ul>`
  + '<h2>Parte de una ruta</h2><p>Es el sexto curso de la Escuela de Marketing y Comunicación Farmacéutica de Edvanta. Se puede tomar por separado. Si vas a trabajar con publicidad de medicamentos, te conviene acompañarlo con Publicidad y Promoción Ética de Medicamentos.</p>';

const sql = [`-- ============================================================
--  ${MIGRACION} — ${c.title}
--
--  Generado por scripts/generar-curso-marketing-ia.mjs a partir de
--  scripts/datos/marketing-ia.mjs. No editar a mano.
--
--  4 unidades, ${clases.length} clases y ${minutos} minutos. Área: ${AREA}.
--  Se crea en BORRADOR, con certificado de COP ${PRECIO.toLocaleString('es-CO')} (nivel
--  intermedio, docs/PRECIOS.md). Cada clase lleva su objetivo como
--  adelanto; el texto con la plantilla llega en otra migración.
--  Idempotente: si el curso ya existe, no lo toca.
-- ============================================================

DO $${T}$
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
          ${txt(descripcion)},
          ${txt(CATEGORIA)}, ${txt(AREA)}, '${c.level}', ${arr(c.tags)},
          ${txt(c.objective)},
          ${arr(c.outcomes)},
          ${txt(c.audience)},
          ${minutos}, 'Edvanta', 'borrador', 'asincronica', NULL, 'profesionales', ${PRECIO})
  RETURNING id INTO v_curso;
`];
const md = [`# Temario: ${c.title}\n`, `Títulos exactos de la plataforma (migración ${MIGRACION}, generados desde \`scripts/datos/marketing-ia.mjs\`). La dirección pública se asigna al publicar el curso.\n`];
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
  VALUES (v_clase, 'texto', 1, ${json({ html: `<p><strong>Al terminar podrás:</strong> ${esc(cl.objetivo.charAt(0).toLowerCase() + cl.objetivo.slice(1))}</p>` })});`);
  });
});
sql.push(`
END $${T}$;
`);

writeFileSync(path.join(raiz, 'api', 'migrations', MIGRACION), sql.join(''), 'utf8');
writeFileSync(path.join(raiz, 'docs', 'temarios', TEMARIO), `${md.join('\n')}\n`, 'utf8');
console.log(`Escrita api/migrations/${MIGRACION}: ${c.unidades.length} unidades, ${clases.length} clases. Temario: docs/temarios/${TEMARIO}`);
