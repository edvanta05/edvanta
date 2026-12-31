/**
 * Siembra el Curso de Inglés A1 para Químicos Farmacéuticos con el contenido
 * de contenido/idiomas/ (12 unidades, 72 clases):
 *
 *   api/migrations/344_curso_de_ingles_a1.sql
 *   docs/temarios/ingles-a1-para-quimicos-farmaceuticos.md
 *
 *   node scripts/generar-curso-de-ingles.mjs
 *
 * El curso se crea en BORRADOR: le faltan las grabaciones, así que la parte
 * de escuchar se hace leyendo en voz alta. Su tutora virtual es Olivia Reed
 * (api/lib/aula/avatares.js), que también conversa en inglés por escrito.
 * No editar la migración a mano ni regenerarla cuando ya esté aplicada.
 */
import { writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { leerCierres, revisarCurso } from './lib/cierres.mjs';
import { M, MOMENTOS, UNIDADES, revisar } from './lib/ingles.mjs';

const fallas = revisar();
if (fallas.length) { console.error(fallas.join('\n')); process.exit(1); }

const raiz = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const MIGRACION = '344_curso_de_ingles_a1.sql';
const TEMARIO = 'ingles-a1-para-quimicos-farmaceuticos.md';
const PRECIO = 60000; // Nivel Esencial (docs/PRECIOS.md): curso básico de habilidades.
const MINUTOS = 45;
const T = 'ing';
const txt = (s) => { if (String(s).includes(`$${T}`)) throw new Error('El texto contiene la etiqueta de cadena'); return `$${T}t$${s}$${T}t$`; };
const json = (o) => `${txt(JSON.stringify(o))}::jsonb`;
const arr = (xs) => `ARRAY[${xs.map(txt).join(', ')}]::text[]`;
const esc = (s) => String(s).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');

const p = (t) => `<p>${esc(t)}</p>`;
const lista = (xs, etiqueta = 'ul') => `<${etiqueta}>${xs.map((x) => `<li>${x}</li>`).join('')}</${etiqueta}>`;
const ver = (titulo, html) => `<details><summary>${esc(titulo)}</summary>${html}</details>`;
const tabla = (cabeza, filas) => `<table><thead><tr>${cabeza.map((c) => `<th scope="col">${esc(c)}</th>`).join('')}</tr></thead><tbody>${filas.map((f) => `<tr>${f.map((c) => `<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
const dialogo = (d) => d.map(([quien, en]) => `<p><strong>${esc(quien)}:</strong> ${esc(en)}</p>`).join('');
const traduccion = (d) => d.map(([quien, , es]) => `<p><strong>${esc(quien)}:</strong> ${esc(es)}</p>`).join('');
const preguntas = (ps) => lista(ps.map(([q, r]) => `${esc(q)}${ver('Ver la respuesta', p(r))}`), 'ol');
const nombre = Object.fromEntries(MOMENTOS.map((m, i) => [m.id, `${i + 1}. ${m.nombre} (${m.min} min)`]));
const TUTORA = 'Abre a Olivia, tu tutora virtual, y escríbele: «Practiquemos esta conversación». Ella te pregunta en inglés, tú respondes con tus datos y corrige un error a la vez.';

function bloquesDeClase(c) {
  const t = (titulo, html) => ['texto', { html: `<h2>${esc(titulo)}</h2>${html}` }];
  return [
    ['destacado', { tone: 'info', title: 'Al terminar podrás', html: lista(c.puedo.map(esc)) }],
    t(nombre.recuerda, p(c.recuerda)),
    t('2. La conversación (8 min)', `${p(c.escena)}<p>Léela dos veces: la primera para entender y la segunda en voz alta.</p>${dialogo(c.dialogo)}${ver('Ver en español', traduccion(c.dialogo))}<h3>¿Qué entendiste?</h3>${preguntas(c.preguntas)}`),
    t(nombre.frases, `${tabla(['Inglés', 'Español', 'Cómo suena'], c.frases)}<p>La guía de sonido es una ayuda para quien habla español, no una transcripción exacta.</p><h3>Cámbiale una pieza</h3>${lista(c.cambia.map(esc))}<h3>Fíjate: ${esc(c.fijate.regla)}</h3><p>No: <s>${esc(c.fijate.mal)}</s><br>Sí: <strong>${esc(c.fijate.bien)}</strong></p>${p(c.fijate.porque)}`),
    t(nombre.sonido, `<p>Di cada par en voz alta y busca la diferencia.</p>${tabla(['Uno', 'Otro', 'Qué significan'], c.sonido.pares)}${p(c.sonido.voz)}`),
    t(nombre.guiada, preguntas(c.guiada)),
    t(nombre.conversa, `${p(TUTORA)}${tabla(['Te preguntan', 'Respondes'], c.conversa)}`),
    t(nombre.vueltas, `<p>Haz la misma tarea tres veces y grábate con el celular en la última.</p>${lista(c.vueltas.map(esc), 'ol')}`),
    t(nombre.otra, `${p(c.otra.escena)}${dialogo(c.otra.dialogo)}${preguntas([c.otra.pregunta])}`),
    t('Después de la clase', `${p(c.tarea)}<h3>Repaso de cinco minutos: días 1, 3 y 7</h3><p>Dilo en inglés antes de abrir la respuesta.</p>${preguntas(c.repaso)}`),
  ];
}

function bloquesDeCierre(c) {
  return [
    ['destacado', { tone: 'info', title: 'Repaso y prueba de la unidad', html: p(c.pasa) }],
    ...c.partes.map((x, i) => ['texto', {
      html: `<h2>${i + 1}. ${esc(x.nombre)} (${x.min} min)</h2>${p(x.nombre === 'Escucha' ? 'Una conversación nueva con las frases de la unidad. Léela dos veces y responde sin volver a mirar.' : x.que)}`
        + (x.nombre === 'Escucha' ? `${dialogo(c.escucha.dialogo)}${preguntas(c.escucha.preguntas)}` : '')
        + (x.nombre === 'La misión' ? `<h3>Cómo saber si la lograste</h3>${lista(c.criterios.map(([a, b]) => `<strong>${esc(a)}.</strong> ${esc(b)}`))}` : ''),
    }]),
  ];
}

const curso = {
  title: 'Curso de Inglés A1 para Químicos Farmacéuticos',
  short: 'Inglés básico con situaciones de tu trabajo: presentarte, hablar del laboratorio, leer una etiqueta, atender en el mostrador y acompañar una auditoría. Practicas con una tutora virtual.',
  objective: 'Que el participante use frases sencillas en inglés para resolver situaciones frecuentes de su trabajo farmacéutico, cuando la otra persona habla despacio y ayuda.',
  outcomes: M.MAPA.map(([, que]) => que),
  audience: 'Químicos farmacéuticos, regentes, auxiliares y estudiantes de farmacia que empiezan desde cero o quieren retomar el inglés con temas de su trabajo.',
  tags: ['Inglés', 'Inglés A1', 'Inglés para farmacéuticos', 'Comunicación', 'Industria farmacéutica', 'Farmacia'],
};
/** «My team: cuenta qué hace tu equipo», o «How often? Di con qué frecuencia…» si ya cierra con signo. */
const conTraduccion = (en, es) => (/[?!.]$/.test(en) ? `${en} ${es}` : `${en}: ${es.charAt(0).toLowerCase()}${es.slice(1)}`);
const unidades = UNIDADES.map(({ UNIDAD: u, CLASES, CIERRE }) => ({
  titulo: `Unidad ${u.numero}. ${u.titulo}`, meta: u.meta, que: M.MAPA[u.numero - 1][1],
  clases: [...CLASES.map((c) => ({ titulo: conTraduccion(c.titulo, c.es), bloques: bloquesDeClase(c) })),
    { titulo: conTraduccion(CIERRE.titulo, `Repaso y prueba de la unidad ${u.numero}`), bloques: bloquesDeCierre(CIERRE) }],
}));
const total = unidades.reduce((n, u) => n + u.clases.length, 0);
const titulos = unidades.flatMap((u) => u.clases.map((c) => c.titulo));
if (new Set(titulos).size !== total) throw new Error('Hay títulos de clase repetidos.');

// Los minicasos de cierre (contenido/cierres) van en la misma migración.
const cierres = leerCierres().find((c) => c.curso === curso.title);
const esperadas = unidades.flatMap((u) => u.clases.map((c) => `${u.titulo}|${c.titulo}`));
const malas = [...revisarCurso(cierres), ...cierres.clases.map((c) => `${c.unidad}|${c.titulo}`).filter((x, i) => x !== esperadas[i]).map((x) => `no coincide: ${x}`)];
if (malas.length || cierres.clases.length !== total) { console.error(malas.join('\n')); process.exit(1); }

const descripcion = `${p(curso.short)}<h2>Objetivo</h2>${p(curso.objective)}<h2>Para quién es</h2>${p(curso.audience)}`
  + `<h2>Cómo está organizado</h2><p>Son ${unidades.length} unidades de seis clases, de ${MINUTOS} minutos cada una. En cada clase entiendes una conversación, aprendes cinco frases, las practicas y las usas con tus datos. La sexta clase de cada unidad es de repaso y prueba.</p>`
  + `<h2>Tu tutora virtual</h2><p>Olivia es una tutora hecha con inteligencia artificial. Te pregunta por escrito, corrige un error a la vez y explica por qué.</p>`
  + `<h2>Qué puedes esperar</h2>${p(M.PROMESA.no)}`
  + `<h2>Temario</h2>${lista(unidades.map((u) => `<strong>${esc(u.titulo)}</strong>: ${esc(u.que)}`))}`;

const sql = [`-- ============================================================
--  ${MIGRACION} — ${curso.title}
--
--  Generado por scripts/generar-curso-de-ingles.mjs a partir de
--  contenido/idiomas/. No editar a mano.
--
--  ${unidades.length} unidades y ${total} clases de ${MINUTOS} minutos, con su texto completo.
--  Se crea en BORRADOR, con certificado de COP ${PRECIO.toLocaleString('es-CO')} (nivel Esencial,
--  docs/PRECIOS.md). Faltan las grabaciones.
--  Idempotente: si el curso ya existe, no lo toca.
-- ============================================================

DO $${T}$
DECLARE
  v_curso  BIGINT;
  v_unidad BIGINT;
  v_clase  BIGINT;
BEGIN
  IF EXISTS (SELECT 1 FROM aula_courses WHERE title = ${txt(curso.title)} AND deleted_at IS NULL) THEN
    RETURN;
  END IF;

  INSERT INTO aula_courses
    (kind, title, short_description, description_html, category, area, level, tags,
     objective, learning_outcomes, audience, duration_minutes, author_name, status, modality, cover_url, publico, certificate_price)
  VALUES ('edvanta', ${txt(curso.title)}, ${txt(curso.short)},
          ${txt(descripcion)},
          'Idiomas', 'Habilidades Blandas', 'basico', ${arr(curso.tags)},
          ${txt(curso.objective)},
          ${arr(curso.outcomes)},
          ${txt(curso.audience)},
          ${total * MINUTOS}, 'Edvanta', 'borrador', 'asincronica', NULL, 'profesionales', ${PRECIO})
  RETURNING id INTO v_curso;
`];
const md = [`# Temario: ${curso.title}\n`, `Títulos exactos de la plataforma (migración ${MIGRACION}). La dirección pública se asigna al publicar el curso.\n`];
unidades.forEach((u, ui) => {
  sql.push(`
  INSERT INTO aula_modules (course_id, title, sort_order) VALUES (v_curso, ${txt(u.titulo)}, ${ui}) RETURNING id INTO v_unidad;`);
  md.push(`\n## ${u.titulo}\n\n${u.meta}\n`);
  u.clases.forEach((c, ci) => {
    const k = cierres.clases[ui * 6 + ci];
    md.push(`${ci + 1}. ${c.titulo}`);
    sql.push(`
  INSERT INTO aula_lessons (course_id, module_id, title, subtitle, sort_order, completion_rule, duration_minutes, is_required)
  VALUES (v_curso, v_unidad, ${txt(c.titulo)}, 'Unidad ${ui + 1} · Clase ${ui + 1}.${ci + 1}', ${ci}, 'manual', ${MINUTOS}, TRUE) RETURNING id INTO v_clase;
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data) VALUES${c.bloques.map(([tipo, data], bi) => `
    (v_clase, '${tipo}', ${bi}, ${json(data)})`).join(',')};
  INSERT INTO aula_cierres_de_clase (lesson_id, tipo, situacion, pregunta)
  VALUES (v_clase, '${k.tipo}', ${txt(k.situacion)}, ${txt(k.pregunta)});`);
  });
});
sql.push(`\nEND $${T}$;\n`);

writeFileSync(path.join(raiz, 'api', 'migrations', MIGRACION), sql.join(''), 'utf8');
writeFileSync(path.join(raiz, 'docs', 'temarios', TEMARIO), `${md.join('\n')}\n`, 'utf8');
console.log(`Escrita api/migrations/${MIGRACION}: ${unidades.length} unidades, ${total} clases. Temario: docs/temarios/${TEMARIO}`);
