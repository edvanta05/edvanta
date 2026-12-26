/**
 * Siembra los cursos por producto a partir de scripts/datos/cursos-de-producto.mjs:
 *
 *   api/migrations/277_cursos_de_producto.sql   cursos, unidades y clases
 *   docs/temarios/<curso>.md                    títulos exactos de la plataforma
 *
 *   node scripts/generar-cursos-de-producto.mjs
 *
 * Dos cursos por producto (docs/cursos-de-producto/DISENO.md):
 *   · para visitadores médicos: público «profesionales», área
 *     «Visita Médica por Producto», certificado de COP 60.000 como los demás
 *     cursos para profesionales. Las instituciones los asignan a su equipo.
 *   · para pacientes: público «pacientes», área «Mi Tratamiento», gratis.
 *
 * Todos se crean en BORRADOR: los publica la dirección académica cuando lea
 * las clases. Las clases escritas con la plantilla llegan en sus propias
 * migraciones (scripts/generar-migracion-experiencias.mjs). No editar la
 * migración a mano: se corrigen los datos y se vuelve a generar.
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  AREA_PACIENTES, AREA_VISITADORES, CATEGORIA_PACIENTES, CATEGORIA_VISITADORES, MIGRACION, MINUTOS, PRODUCTOS,
} from './datos/cursos-de-producto.mjs';

const raiz = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const T = 'pr';
const txt = (s) => { if (String(s).includes(`$${T}`)) throw new Error('El texto contiene la etiqueta de cadena'); return `$${T}t$${s}$${T}t$`; };
const json = (o) => `$${T}j$${JSON.stringify(o)}$${T}j$::jsonb`;
const arr = (xs) => `ARRAY[${xs.map((x) => txt(x)).join(', ')}]::text[]`;
const esc = (s) => String(s).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
const nulo = (s) => (s == null ? 'NULL' : txt(s));

/* Los cursos, en orden: por producto, primero el de visitadores. */
const CURSOS = PRODUCTOS.flatMap((p) => [
  { ...p.visitadores, publico: 'profesionales', area: AREA_VISITADORES, category: CATEGORIA_VISITADORES, minutosClase: MINUTOS.visitadores, precio: 60000, producto: p },
  { ...p.pacientes, level: 'basico', publico: 'pacientes', area: AREA_PACIENTES, category: CATEGORIA_PACIENTES, minutosClase: MINUTOS.pacientes, precio: null, producto: p },
]);

const titulos = new Set();
for (const c of CURSOS) {
  if (titulos.has(c.title)) throw new Error(`Curso repetido: ${c.title}`);
  titulos.add(c.title);
  for (const k of ['title', 'short', 'objective', 'audience']) if (!c[k]) throw new Error(`Falta ${k} en ${c.title}`);
  const esperadas = c.publico === 'profesionales' ? 4 : 3;
  if (c.unidades.length !== esperadas) throw new Error(`${c.title}: ${c.unidades.length} unidades, se esperaban ${esperadas}`);
  const clases = c.unidades.flatMap((u) => u.clases.map((x) => x.titulo));
  if (clases.length !== esperadas * 3) throw new Error(`${c.title}: ${clases.length} clases`);
  const rep = clases.find((t, i) => clases.indexOf(t) !== i);
  if (rep) throw new Error(`Clase repetida en ${c.title}: ${rep}`);
  for (const u of c.unidades) for (const cl of u.clases) if (!cl.objetivo) throw new Error(`Clase sin objetivo: ${cl.titulo}`);
}

const otroCurso = (c) => (c.publico === 'profesionales' ? c.producto.pacientes.title : c.producto.visitadores.title);

const descripcion = (c, minutos) => {
  const temario = c.unidades.map((u) => `<li><strong>${esc(u.titulo)}</strong>: ${u.clases.map((x) => esc(x.titulo.replace(/^Introducción al curso: /, ''))).join('; ')}.</li>`).join('');
  const horas = minutos / 60;
  const duracion = Number.isInteger(horas) ? `${horas} horas` : `${String(horas).replace('.', ',')} horas`;
  if (c.publico === 'profesionales') {
    return `<p>${esc(c.short)}</p>`
      + `<h2>Objetivo</h2><p>${esc(c.objective)}</p>`
      + `<h2>Para quién es</h2><p>${esc(c.audience)}</p>`
      + `<h2>Cómo está organizado</h2><p>Cuatro unidades de tres clases (${duracion}). Cada clase abre con un caso, enseña con lectura citada en norma Vancouver con fuentes de los últimos cinco años, figuras de artículos científicos, diagramas y tablas, y cierra con un ejemplo resuelto, una práctica con pistas, un caso para decidir y un repaso. La última clase es un proyecto final: un plan de visita revisado contra la norma.</p>`
      + `<h2>Temario</h2><ul>${temario}</ul>`
      + `<h2>Para instituciones</h2><p>Laboratorios, distribuidoras y operadores logísticos pueden asignar este curso a toda su fuerza de visita desde el aula de Edvanta y seguir el avance de cada persona. El curso trata la molécula con su denominación común; el material de marca de cada laboratorio se dicta en un curso de empresa dentro del aula.</p>`
      + `<h2>Curso hermano para pacientes</h2><p>${esc(otroCurso(c))}: la misma molécula explicada a quien la usa, en lenguaje sencillo, dentro de Edvanta Contigo.</p>`;
  }
  return `<p>${esc(c.short)}</p>`
    + `<h2>Qué vas a lograr</h2><p>${esc(c.objective)}</p>`
    + `<h2>Para quién es</h2><p>${esc(c.audience)}</p>`
    + `<h2>Cómo está organizado</h2><p>Tres unidades de tres clases cortas (${duracion}), escritas en lenguaje sencillo, con imágenes, preguntas de repaso y un plan personal al final. Todo lo que dice está respaldado por fuentes científicas recientes.</p>`
    + `<h2>Temario</h2><ul>${temario}</ul>`
    + '<h2>Importante</h2><p>Este curso es educativo. No diagnostica, no reemplaza la consulta y no cambia tu tratamiento: cualquier cambio de dosis lo decide tu médico. Si tienes un síntoma de alarma, acude a urgencias.</p>';
};

const sql = [`-- ============================================================
--  ${MIGRACION} — Cursos por producto: visitadores médicos y pacientes
--
--  Generado por scripts/generar-cursos-de-producto.mjs a partir de
--  scripts/datos/cursos-de-producto.mjs. No editar a mano.
--
--  Dos cursos por cada producto de la carpeta «Lanzamiento de productos»
--  (docs/cursos-de-producto/DISENO.md):
${PRODUCTOS.map((p) => `--    · ${p.nombre}: «${p.visitadores.title}» y «${p.pacientes.title}»`).join('\n')}
--
--  Visitadores médicos: 4 unidades, 12 clases, ${12 * MINUTOS.visitadores} minutos; público
--  profesionales, área «${AREA_VISITADORES}», certificado de COP 60.000.
--  Pacientes: 3 unidades, 9 clases, ${9 * MINUTOS.pacientes} minutos; público pacientes,
--  área «${AREA_PACIENTES}», gratis.
--
--  Todos en BORRADOR y sin portada. Cada clase lleva por ahora su objetivo
--  como adelanto; las clases escritas con la plantilla
--  (docs/PLANTILLA-CLASE.md) llegan en sus propias migraciones y
--  reemplazan ese adelanto. Idempotente: si un curso ya existe, no lo toca.
-- ============================================================
`];

const temarios = [];
CURSOS.forEach((c, n) => {
  const minutos = c.unidades.reduce((s, u) => s + u.clases.length * c.minutosClase, 0);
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
          ${txt(c.category)}, ${nulo(c.area)}, '${c.level}', ${arr(c.tags)},
          ${txt(c.objective)},
          ${arr(c.outcomes)},
          ${txt(c.audience)},
          ${minutos}, 'Edvanta', 'borrador', 'asincronica', NULL, '${c.publico}', ${c.precio ?? 'NULL'})
  RETURNING id INTO v_curso;
`);
  const md = [
    `# Temario: ${c.title}\n`,
    `Títulos exactos de la plataforma (migración ${MIGRACION}, generados desde \`scripts/datos/cursos-de-producto.mjs\`). La dirección pública se asigna al publicar el curso.\n`,
    `- Público: ${c.publico === 'profesionales' ? 'visitadores médicos (profesionales)' : 'pacientes'}`,
    `- Producto: ${c.producto.nombre}. Ficha leída: ${c.producto.ficha}`,
    `- Curso hermano: ${otroCurso(c)}`,
    `- Duración: ${c.unidades.length} unidades, ${c.unidades.length * 3} clases de ${c.minutosClase} minutos\n`,
    `**Objetivo.** ${c.objective}\n`,
  ];
  let k = 0;
  c.unidades.forEach((u, ui) => {
    sql.push(`
  INSERT INTO aula_modules (course_id, title, sort_order)
  VALUES (v_curso, ${txt(u.titulo)}, ${ui})
  RETURNING id INTO v_unidad;`);
    md.push(`\n## ${u.titulo}\n`);
    u.clases.forEach((cl, ci) => {
      k += 1;
      md.push(`${k}. ${cl.titulo} — \`por asignar al publicar\``, `   Objetivo: ${cl.objetivo}`);
      sql.push(`
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, ${txt(cl.titulo)}, 'Unidad ${ui + 1} · Clase ${ui + 1}.${ci + 1}', ${ci}, 'manual', ${c.minutosClase}, TRUE)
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
