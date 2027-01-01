/**
 * Con --correccion <migración> no toca la siembra: compara el contenido de hoy
 * con el de la 344 y escribe una migración que corrige solo los bloques que
 * cambiaron, si nadie los ha editado en el panel y el curso sigue en borrador.
 *
 * Siembra el Curso de Inglés A1 para Químicos Farmacéuticos con el contenido
 * de contenido/idiomas/ (12 unidades, 72 clases):
 *
 *   api/migrations/344_curso_de_ingles_a1.sql
 *   docs/temarios/ingles-a1-para-quimicos-farmaceuticos.md
 *
 *   node scripts/generar-curso-de-ingles.mjs
 *
 * El curso se crea en BORRADOR: le faltan las grabaciones, así que la parte
 * de escuchar se hace leyendo en voz alta. Su tutora virtual es Megan Collins,
 * la misma de las láminas y de los diálogos
 * (api/lib/aula/avatares.js), que también conversa en inglés por escrito.
 * No editar la migración a mano ni regenerarla cuando ya esté aplicada.
 */
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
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
const PORTADA = '/img/temas/ingles-e-idiomas.webp';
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
const TUTORA = 'Abre a Megan, tu tutora virtual, y escríbele: «Practiquemos esta conversación». Ella te pregunta en inglés, tú respondes con tus datos y corrige un error a la vez.';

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

/** Diez frases de la unidad: dos de cada clase, la primera y la tercera. */
const calienta = (clases) => `<p>Dilas en inglés, sin mirar. Después abre la respuesta.</p>${preguntas(clases.flatMap((c) => [c.frases[0], c.frases[2]]).map(([en, es]) => [es, en]))}`;
const TITULO_DE_PARTE = { Escucha: 'Una conversación nueva' };

function bloquesDeCierre(c, clases) {
  return [
    ['destacado', { tone: 'info', title: 'Repaso y prueba de la unidad', html: p(c.pasa) }],
    ...c.partes.map((x, i) => ['texto', {
      html: `<h2>${i + 1}. ${esc(TITULO_DE_PARTE[x.nombre] || x.nombre)} (${x.min} min)</h2>${p(x.nombre === 'Escucha' ? 'Una conversación nueva con las frases de la unidad. Léela dos veces y responde sin volver a mirar.' : x.que)}`
        + (x.nombre === 'Escucha' ? `${dialogo(c.escucha.dialogo)}${preguntas(c.escucha.preguntas)}` : '')
        + (x.nombre === 'Calienta' ? calienta(clases) : '')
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
    { titulo: conTraduccion(CIERRE.titulo, `Repaso y prueba de la unidad ${u.numero}`), bloques: bloquesDeCierre(CIERRE, CLASES) }],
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
  + `<h2>Tu tutora virtual</h2><p>Megan es una tutora hecha con inteligencia artificial. Te pregunta por escrito, corrige un error a la vez y explica por qué.</p>`
  + `<h2>Qué puedes esperar</h2>${p(M.PROMESA.no)}`
  + `<h2>Temario</h2>${lista(unidades.map((u) => `<strong>${esc(u.titulo)}</strong>: ${esc(u.que)}`))}`;

const DIBUJOS = [
  'Laura saluda de mano a Daniel, un gerente de calidad.', 'Laura recibe su escarapela en la recepción.', 'Laura presenta a su colega Andrés a una visitante.',
  'Laura y Daniel hablan por teléfono junto a unas cajas.', 'Laura le da la bienvenida a una auditora.', 'Laura recibe a tres visitantes con escarapela.',
];
const DIBUJO_DE_UNIDAD = [null, null, 'Laura mira la hora en su escritorio.', 'Laura y Andrés trabajan con los equipos del laboratorio.', 'Laura le entrega guantes y gafas a Daniel antes de entrar.',
  'Laura revisa con una lupa la etiqueta de un medicamento.', 'Laura atiende a una persona en la farmacia.', 'Laura explica la etiqueta de un medicamento.', 'Laura y Andrés revisan una línea de producción.',
  'Laura avisa por teléfono que una caja llegó dañada.', 'Laura escribe correos en su computador.', 'Laura acuerda por teléfono la fecha de una reunión.', 'Laura muestra documentos a una auditora junto a Andrés.'];
const dibujoDe = (u, c) => (u === 1 ? DIBUJOS[c - 1] : DIBUJO_DE_UNIDAD[u]);
/**
 * Las 34 láminas de cada unidad (scripts/laminas-de-ingles.mjs --png, pasadas a webp) y
 * el bloque de la clase después del que va cada una: -1 es el inicio. Las que traen
 * respuestas van después de su ejercicio.
 */
const TRAS_CLASE = [[-1, 'portada'], [2, 'la conversación'], [3, 'cinco frases'], [4, 'gramática y sonidos'], [6, 'práctica con Megan'], [9, 'tres vueltas, otra escena y repaso']];
const TRAS_CIERRE = [[-1, 'portada del repaso'], [2, 'la conversación nueva'], [3, 'cómo saber si lo lograste']];
const laminas = (u, c) => {
  const de = (n, [tras, que]) => ({ tras, data: {
    url: `/img/clases/laminas/ingles/u${String(u).padStart(2, '0')}-${String(n).padStart(2, '0')}.webp`,
    alt: tras < 0 ? `Lámina, ${que}. ${dibujoDe(u, c)}` : `Lámina de la unidad ${u}, clase ${c}: ${que}. Su contenido está escrito en esta clase.`,
    decorative: false, caption: '', size: 'normal' } });
  const base = 2 + (c - 1) * 6;
  return [...(c === 1 ? [de(1, [-2, `portada de la unidad ${u}`])] : []), ...(c === 6 ? TRAS_CIERRE : TRAS_CLASE).map((x, i) => de(base + i, x))];
};

const iCorreccion = process.argv.indexOf('--correccion');
if (iCorreccion > 0) {
  const salida = process.argv[iCorreccion + 1];
  if (!/^\d{3}_[a-z0-9_]+\.sql$/.test(salida || '')) throw new Error('Falta el nombre de la migración.');
  const siembra = readFileSync(path.join(raiz, 'api', 'migrations', MIGRACION), 'utf8');
  const antes = siembra.split('INSERT INTO aula_lessons ').slice(1)
    .map((t) => [...t.matchAll(/\(v_clase, '(?:texto|destacado)', \d+, \$ingt\$(.*?)\$ingt\$::jsonb\)/gs)].map((m) => m[1]));
  if (antes.length !== total) throw new Error('La siembra no tiene las clases esperadas.');
  const filas = [];
  const imagenes = [];
  unidades.forEach((u, ui) => u.clases.forEach((c, ci) => {
    const viejos = antes[ui * 6 + ci];
    if (viejos.length !== c.bloques.length) throw new Error(`Cambió el número de bloques: ${c.titulo}`);
    c.bloques.forEach(([, data], bi) => { if (JSON.stringify(data) !== viejos[bi]) filas.push(`(${txt(c.titulo)}, ${txt(viejos[bi])}, ${txt(JSON.stringify(data))})`); });
    for (const { tras, data } of laminas(ui + 1, ci + 1)) {
      if (!existsSync(path.join(raiz, 'public', data.url))) throw new Error(`Falta ${data.url}`);
      imagenes.push(`(${txt(c.titulo)}, ${tras}, ${txt(JSON.stringify(data))})`);
    }
  }));
  writeFileSync(path.join(raiz, 'api', 'migrations', salida), `-- ============================================================
--  ${salida} — Corrige el ${curso.title}
--
--  Generado por scripts/generar-curso-de-ingles.mjs --correccion. No editar a mano.
--
--  · La tutora es Megan Collins, la de las láminas y los diálogos.
--  · Cada clase lleva sus láminas, y el curso la imagen de su tema.
--  · El repaso trae escritas las diez frases que pide.
--  · Se quitan las referencias a dibujos, audios y docentes que no existen.
--
--  Solo si el curso sigue en borrador. Un bloque editado en el panel no se toca.
-- ============================================================

DO $${T}$
DECLARE
  v_curso BIGINT;
BEGIN
  SELECT id INTO v_curso FROM aula_courses
   WHERE title = ${txt(curso.title)} AND kind = 'edvanta' AND status = 'borrador' AND deleted_at IS NULL;
  IF v_curso IS NULL THEN RETURN; END IF;

  UPDATE aula_courses SET description_html = ${txt(descripcion)},
         cover_url = CASE WHEN cover_file_id IS NULL AND COALESCE(cover_url, '') = '' THEN '${PORTADA}' ELSE cover_url END,
         updated_at = now()
   WHERE id = v_curso;

  UPDATE aula_lesson_blocks b SET data = v.ahora::jsonb
    FROM aula_lessons l, (VALUES
      ${filas.join(',\n      ')}
    ) AS v(clase, antes, ahora)
   WHERE l.course_id = v_curso AND l.title = v.clase AND b.lesson_id = l.id AND b.data = v.antes::jsonb;

  CREATE TEMP TABLE laminas_ingles ON COMMIT DROP AS
    SELECT l.id AS lesson_id, v.tras, v.lamina::jsonb AS data
      FROM aula_lessons l JOIN (VALUES
      ${imagenes.join(',\n      ')}
      ) AS v(clase, tras, lamina) ON v.clase = l.title
     WHERE l.course_id = v_curso AND l.deleted_at IS NULL
       AND NOT EXISTS (SELECT 1 FROM aula_lesson_blocks b WHERE b.lesson_id = l.id AND b.type = 'imagen' AND b.deleted_at IS NULL);
  UPDATE aula_lesson_blocks SET sort_order = (sort_order + 2) * 10 WHERE lesson_id IN (SELECT lesson_id FROM laminas_ingles);
  INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data) SELECT lesson_id, 'imagen', (tras + 2) * 10 + 5, data FROM laminas_ingles;
  DROP TABLE laminas_ingles;
END $${T}$;
`, 'utf8');
  console.log(`Escrita api/migrations/${salida}: ${filas.length} bloques corregidos y ${imagenes.length} láminas.`);
  process.exit(0);
}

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
