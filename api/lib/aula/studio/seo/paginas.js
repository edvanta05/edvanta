/** Título y descripción vigentes de cada contenido de Studio, para buscar repetidos. */
import { many } from '../../db.js';

export const paginasDeStudio = (db) => many(db, `SELECT id, tipo, formato, ruta, titulo AS nombre, estado, version_publicada_id IS NOT NULL AS publicado,
    COALESCE(NULLIF(seo->>'titulo', ''), NULLIF(datos#>>'{seo,titulo}', ''), CASE WHEN formato <> 'ficha' THEN titulo END) AS titulo,
    COALESCE(NULLIF(seo->>'descripcion', ''), NULLIF(datos#>>'{seo,descripcion}', ''), CASE WHEN formato <> 'ficha' THEN COALESCE(NULLIF(datos->>'resumen', ''), NULLIF(datos->>'resumenCorto', '')) END) AS descripcion,
    seo->>'palabraClave' AS "palabraClave", COALESCE((seo->>'indexar')::boolean, TRUE) AS indexar
  FROM aula_studio_contenidos WHERE formato <> 'clase' AND ruta IS NOT NULL AND estado <> 'archivado' ORDER BY updated_at DESC LIMIT 6000`);
