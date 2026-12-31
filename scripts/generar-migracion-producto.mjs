/**
 * Las clases de los cursos de producto → migraciones.
 *
 *   node scripts/generar-migracion-producto.mjs            valida y escribe las dos
 *   node scripts/generar-migracion-producto.mjs validar    solo valida
 *
 *   341  siete cursos para visitadores: contenido/visitadores
 *   342  correcciones: las clases largas de liraglutida e interferón y las
 *        fichas de scripts/datos/correcciones-de-producto.mjs
 *
 * Los cursos para pacientes están en pausa por decisión de Karla (31 de
 * diciembre de 2026): conservan el adelanto de la siembra.
 *
 * Cada clase se busca por curso, unidad y título. Si alguien la renombró en
 * el panel, se avisa y se sigue. El adelanto de la siembra («se está
 * escribiendo») se retira con borrado lógico. Los cursos siguen en
 * borrador: publicar lo decide Karla en el panel.
 */
import { readdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { caracteresDeExperiencia, leerExperiencia } from '../api/lib/experiencia.js';
import { MINUTOS as MINUTOS_DE_SIEMBRA, PRODUCTOS } from './datos/cursos-de-producto.mjs';
import { FICHAS } from './datos/correcciones-de-producto.mjs';
import { audioDe } from './lib/audio-de-experiencias.mjs';
import { descripcion, descripcionVigente } from './lib/ficha-de-producto.mjs';
import { MINUTOS, VISITADORES, cursoDeVisita } from './lib/cursos-de-producto.mjs';

const raiz = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const CLAVES = { lidocaina: 'lidocaina-parche', interferon: 'interferon-colirio' };
const producto = (id) => PRODUCTOS.find((p) => p.clave === (CLAVES[id] || id));
const LARGAS = ['liraglutida-visita', 'interferon-visita'];
const problemas = [];

const q = (texto, etiqueta = 't') => { let tag = etiqueta; while (String(texto).includes(`$${tag}$`)) tag += 'x'; return `$${tag}$${texto}$${tag}$`; };
const json = (x) => q(JSON.stringify(x), 'j');

const bloqueDeClase = ({ unidad, titulo, datos }, minutos) => `
  v_data := ${json(datos)}::jsonb;
  SELECT l.id INTO v_clase FROM aula_lessons l JOIN aula_modules m ON m.id = l.module_id AND m.deleted_at IS NULL
   WHERE l.course_id = v_curso AND m.title = ${q(unidad)} AND l.title = ${q(titulo)} AND l.deleted_at IS NULL ORDER BY l.id LIMIT 1;
  IF v_clase IS NULL THEN
    RAISE NOTICE 'Cursos de producto: no está la clase %. Se salta.', ${q(titulo)};
  ELSE
    UPDATE aula_lesson_blocks SET data = v_data, updated_at = NOW() WHERE lesson_id = v_clase AND type = 'experiencia' AND deleted_at IS NULL;
    IF NOT FOUND THEN
      UPDATE aula_lesson_blocks SET deleted_at = NOW(), updated_at = NOW()
       WHERE lesson_id = v_clase AND deleted_at IS NULL AND (type = 'texto' OR (type = 'destacado' AND data->>'title' = 'En esta clase'));
      INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data) VALUES (v_clase, 'experiencia', 0, v_data);
    END IF;${minutos ? `
    UPDATE aula_lessons SET duration_minutes = ${minutos.ahora}, updated_at = NOW() WHERE id = v_clase AND duration_minutes = ${minutos.antes};` : ''}
    v_n := v_n + 1;
  END IF;`;

const bloqueDeCurso = (titulo, clases, minutos) => `
-- ─── ${titulo} ───
DO $curso$
DECLARE
  v_curso BIGINT;
  v_clase BIGINT;
  v_data  JSONB;
  v_n     INTEGER := 0;
BEGIN
  SELECT id INTO v_curso FROM aula_courses WHERE kind = 'edvanta' AND title = ${q(titulo)} AND deleted_at IS NULL ORDER BY id LIMIT 1;
  IF v_curso IS NULL THEN
    RAISE NOTICE 'Cursos de producto: no existe %. Se salta.', ${q(titulo)};
    RETURN;
  END IF;
${clases.map((c) => bloqueDeClase(c, minutos)).join('\n')}
${minutos ? `
  UPDATE aula_courses SET duration_minutes = ${minutos.ahora * clases.length}, updated_at = NOW() WHERE id = v_curso AND duration_minutes = ${minutos.antes * clases.length};` : ''}
  -- Si el curso ya se había publicado, su versión nueva queda aprobada (077).
  INSERT INTO aula_republicaciones_aprobadas (course_id, aprobado_por, nota)
  SELECT v_curso, 'Dirección académica de Edvanta', 'Clases de producto actualizadas.'
   WHERE v_n > 0 AND EXISTS (SELECT 1 FROM aula_courses WHERE id = v_curso AND current_version_id IS NOT NULL);
END $curso$;
`;

/** Empareja las clases escritas con las del aula, por posición. */
function conTitulos(id, clases) {
  const curso = producto(id).visitadores;
  const aula = curso.unidades.flatMap((u) => u.clases.map((c) => ({ unidad: u.titulo, titulo: c.titulo })));
  if (clases.length !== aula.length) problemas.push(`${id}: ${clases.length} de ${aula.length} clases.`);
  return { titulo: curso.title, clases: clases.map((c) => {
    const donde = aula[c.n - 1];
    const n = caracteresDeExperiencia(c.datos);
    if (n < 3000) problemas.push(`${id}, clase ${c.n}: ${n} caracteres de lectura; el mínimo es 3000.`);
    return { ...donde, datos: c.datos };
  }) };
}

const cursos = [];
for (const id of VISITADORES) {
  const { clases, fallas } = await cursoDeVisita(id);
  problemas.push(...fallas);
  cursos.push(conTitulos(id, clases));
}

const largas = [];
for (const prefijo of LARGAS) {
  const id = prefijo.replace('-visita', '');
  const aula = producto(id).visitadores;
  const clases = [];
  for (const u of [1, 2, 3, 4]) {
    const { CLASES } = await import(pathToFileURL(path.join(raiz, 'contenido', 'experiencias', `${prefijo}-${u}`, 'index.mjs')).href);
    const conAudio = await audioDe(`${prefijo}-${u}`);
    for (const { titulo, unidad, ...exp } of CLASES) clases.push({ unidad: aula.unidades[u - 1].titulo, titulo, datos: leerExperiencia(conAudio(titulo, exp)) });
  }
  largas.push({ titulo: aula.title, clases });
}

if (problemas.length) { console.error(problemas.map((p) => `  ✗ ${p}`).join('\n')); process.exit(1); }
const total = (xs) => xs.reduce((n, c) => n + c.clases.length, 0);
console.log(`Clases nuevas: ${total(cursos)} · corregidas: ${total(largas)}`);
if (process.argv[2] === 'validar') process.exit(0);

const COLUMNAS = { short: 'short_description', objective: 'objective', outcomes: 'learning_outcomes' };
const valor = (v) => (Array.isArray(v) ? `ARRAY[${v.map((x) => q(x)).join(', ')}]::text[]` : q(v));
const cambios = [];
for (const p of PRODUCTOS) {
  const id = Object.keys(CLAVES).find((k) => CLAVES[k] === p.clave) || p.clave;
  const siembra = { ...p.visitadores, publico: 'profesionales', producto: p };
  const nueva = FICHAS[id] || {};
  const corta = VISITADORES.includes(id);
  for (const antes of Object.keys(nueva.clases || {})) {
    if (!siembra.unidades.some((u) => u.clases.some((c) => c.titulo === antes))) { console.error(`${id}: no existe la clase «${antes}».`); process.exit(1); }
  }
  const hoy = {
    ...siembra, ...Object.fromEntries(Object.keys(COLUMNAS).filter((k) => nueva[k]).map((k) => [k, nueva[k]])),
    unidades: siembra.unidades.map((u) => ({ ...u, clases: u.clases.map((c) => ({ ...c, titulo: nueva.clases?.[c.titulo] || c.titulo })) })),
  };
  const cambiar = (columna, antes, ahora) => cambios.push(`UPDATE aula_courses SET ${columna} = ${valor(ahora)}, updated_at = NOW()\n WHERE title = ${q(siembra.title)} AND deleted_at IS NULL AND ${columna} = ${valor(antes)};`);
  cambiar('description_html', descripcion(siembra, MINUTOS_DE_SIEMBRA.visitadores * 12), descripcionVigente(hoy, (corta ? MINUTOS : MINUTOS_DE_SIEMBRA).visitadores * 12, corta));
  for (const campo of Object.keys(COLUMNAS)) if (nueva[campo]) cambiar(COLUMNAS[campo], siembra[campo], nueva[campo]);
  for (const [antes, ahora] of Object.entries(nueva.clases || {})) {
    cambios.push(`UPDATE aula_lessons l SET title = ${q(ahora)}, updated_at = NOW() FROM aula_courses c\n WHERE c.id = l.course_id AND c.title = ${q(siembra.title)} AND c.deleted_at IS NULL AND l.title = ${q(antes)} AND l.deleted_at IS NULL;`);
  }
}

const escribir = (nombre, encabezado, cuerpo) => {
  const choque = readdirSync(path.join(raiz, 'api', 'migrations')).find((f) => f.startsWith(nombre.slice(0, 3)) && f !== nombre);
  if (choque) { console.error(`El número ${nombre.slice(0, 3)} ya lo usa ${choque}.`); process.exit(1); }
  const sql = `-- ============================================================\n--  ${nombre}\n--\n--  Generado por scripts/generar-migracion-producto.mjs. No editar a mano.\n--\n${encabezado.map((l) => `--  ${l}`).join('\n')}\n-- ============================================================\n${cuerpo}`;
  writeFileSync(path.join(raiz, 'api', 'migrations', nombre), sql);
  console.log(`api/migrations/${nombre}: ${(Buffer.byteLength(sql) / 1e6).toFixed(2)} MB`);
};
escribir('341_clases_de_producto_visitadores.sql', [
  `${total(cursos)} clases de siete cursos por producto para visitadores médicos:`,
  'visita en diálogo, cinco datos, lectura citada, figura, práctica y repaso.',
  `Cada clase dura unos ${MINUTOS.visitadores} minutos y la ficha del curso lo dice.`,
], cursos.map((c) => bloqueDeCurso(c.titulo, c.clases, { antes: 30, ahora: MINUTOS.visitadores })).join('\n'));
escribir('342_correcciones_de_producto.sql', [
  'Corrige las clases largas de liraglutida e interferón y las fichas de los',
  'cursos que afirmaban algo que el INVIMA no dice. Las fichas cambian solo',
  'si conservan el texto de la siembra.',
], `${cambios.join('\n')}\n${largas.map((c) => bloqueDeCurso(c.titulo, c.clases)).join('\n')}`);
