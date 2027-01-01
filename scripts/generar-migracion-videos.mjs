/**
 * Los videos propios de un paquete → migración.
 *
 *   node scripts/generar-migracion-videos.mjs <paquete> <NNN_nombre.sql>
 *
 * En cada clase con video (contenido/experiencias/<paquete>/videos.json,
 * que escribe generar-video-clase.mjs) retira los videos de YouTube o Vimeo
 * (borrado lógico) y pone el propio en su lugar. Las clases que todavía no
 * tienen video propio conservan los suyos. Si el curso está publicado, deja
 * aprobada una versión nueva (077). Se puede repetir sin duplicar nada.
 */
import { existsSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { readBlockData } from '../api/lib/aula/blocks.js';

const raiz = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const [paquete, archivo] = process.argv.slice(2);
if (!/^[a-z0-9-]+$/.test(paquete || '') || !/^\d{3}_[a-z0-9_]+\.sql$/.test(archivo || '')) {
  console.error('Uso: node scripts/generar-migracion-videos.mjs <paquete> <NNN_nombre.sql>');
  process.exit(2);
}
// El curso de inglés vive en contenido/idiomas y sus videos van por «unidad.clase».
const ingles = paquete === 'ingles-a1';
const carpeta = ingles ? path.join(raiz, 'contenido', 'idiomas', 'ingles-a1-farmaceuticos') : path.join(raiz, 'contenido', 'experiencias', paquete);
const { CURSO, CLASES } = ingles
  ? { CURSO: 'Curso de Inglés A1 para Químicos Farmacéuticos', CLASES: (await import('./lib/ingles.mjs')).CLASES_DEL_AULA }
  : await import(pathToFileURL(path.join(carpeta, 'index.mjs')).href);
const leidos = JSON.parse(readFileSync(path.join(carpeta, 'videos.json'), 'utf8'));
const videos = ingles ? Object.fromEntries(CLASES.filter((c) => leidos[c.llave]).map((c) => [c.titulo, leidos[c.llave]])) : leidos;
const migraciones = path.join(raiz, 'api', 'migrations');
const choque = readdirSync(migraciones).find((f) => f.startsWith(archivo.slice(0, 3)) && f !== archivo);
if (choque) {
  console.error(`El número ${archivo.slice(0, 3)} ya lo usa ${choque}.`);
  process.exit(1);
}

const esc = (t) => t.replaceAll('&', '&amp;').replaceAll('<', '&lt;');
const lit = (t) => {
  let k = 'v';
  while (t.includes(`$${k}$`)) k += 'x';
  return `$${k}$${t}$${k}$`;
};
const filas = CLASES.filter((c) => videos[c.titulo]).map(({ titulo }) => {
  const v = videos[titulo];
  for (const ext of ['mp4', 'webp', 'vtt']) {
    const f = path.join(raiz, 'public', v.url.replace(/mp4$/, ext));
    if (!existsSync(f)) throw new Error(`Falta ${f}`);
  }
  const { data } = readBlockData('video', {
    source: 'sitio', url: v.url, segundos: v.segundos, title: titulo,
    transcriptHtml: v.transcripcion.map((t) => `<p>${esc(t)}</p>`).join(''),
  });
  return `    (${lit(titulo)}, ${lit(JSON.stringify(data))})`;
});
const sinVideo = CLASES.length - filas.length;

writeFileSync(path.join(migraciones, archivo), `-- ============================================================
--  ${archivo} — Videos propios: ${CURSO}
--
--  Generado por scripts/generar-migracion-videos.mjs ${paquete}. No editar a mano.
--
--  ${filas.length} clases cambian su video de YouTube por uno propio: las láminas de
--  la clase con su audio, en MP4 y con subtítulos. Los de YouTube quedan
--  retirados con borrado lógico. Pedido por Karla Hernández.
-- ============================================================

DO $m$
DECLARE
  v_curso BIGINT;
  v_clase BIGINT;
  v_par   RECORD;
  v_n     INTEGER := 0;
BEGIN
  SELECT id INTO v_curso FROM aula_courses
   WHERE kind = 'edvanta' AND title = ${lit(CURSO)} AND deleted_at IS NULL
   ORDER BY id LIMIT 1;
  IF v_curso IS NULL THEN
    RAISE NOTICE 'Videos propios: no existe el curso. Se salta.';
    RETURN;
  END IF;

  FOR v_par IN SELECT * FROM (VALUES
${filas.join(',\n')}
  ) AS t(titulo, datos)
  LOOP
    SELECT id INTO v_clase FROM aula_lessons
     WHERE course_id = v_curso AND title = v_par.titulo AND deleted_at IS NULL
     ORDER BY id LIMIT 1;
    IF v_clase IS NULL THEN
      RAISE NOTICE 'Videos propios: no está la clase %. Se salta.', v_par.titulo;
      CONTINUE;
    END IF;

    UPDATE aula_lesson_blocks SET deleted_at = NOW(), updated_at = NOW()
     WHERE lesson_id = v_clase AND type = 'video' AND deleted_at IS NULL AND data->>'source' = 'enlace';

    -- Si ya tenía video propio, se cambia el archivo y la persona conserva su avance.
    UPDATE aula_lesson_blocks SET data = v_par.datos::jsonb, updated_at = NOW()
     WHERE lesson_id = v_clase AND type = 'video' AND deleted_at IS NULL AND data->>'source' = 'sitio';
    IF NOT FOUND THEN
      INSERT INTO aula_lesson_blocks (lesson_id, type, sort_order, data)
      VALUES (v_clase, 'video', 0, v_par.datos::jsonb);
    END IF;

    UPDATE aula_lesson_blocks b SET sort_order = o.pos, updated_at = NOW()
      FROM (SELECT id, (row_number() OVER (ORDER BY CASE type WHEN 'video' THEN 0 WHEN 'experiencia' THEN 1 ELSE 2 END, sort_order, id) - 1)::int AS pos
              FROM aula_lesson_blocks WHERE lesson_id = v_clase AND deleted_at IS NULL) o
     WHERE b.id = o.id AND b.sort_order IS DISTINCT FROM o.pos;
    v_n := v_n + 1;
  END LOOP;

  IF v_n > 0 THEN
    INSERT INTO aula_republicaciones_aprobadas (course_id, aprobado_por, nota)
    SELECT v_curso, 'Dirección académica de Edvanta', 'Videos propios en lugar de los de YouTube (${archivo}).'
     WHERE EXISTS (SELECT 1 FROM aula_courses WHERE id = v_curso AND current_version_id IS NOT NULL);
  END IF;
  RAISE NOTICE 'Videos propios: % clases.', v_n;
END $m$;
`);
console.log(`Escrita api/migrations/${archivo}: ${filas.length} clases${sinVideo ? `; ${sinVideo} siguen con su video actual` : ''}.`);
