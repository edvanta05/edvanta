-- ============================================================
--  276_aula_actividades_en_grupo.sql — Las actividades, con compañeros
--
--  Hasta aquí una actividad era un trámite entre el estudiante y su
--  docente. Esta migración agrega lo que pasa entre compañeros:
--
--   1. aula_actividad_comentarios — la conversación de la actividad y los
--      comentarios a una entrega compartida (compartida_id).
--   2. aula_actividad_compartidas — la copia de su trabajo que alguien
--      decide mostrar al grupo. Es una copia, no la entrega: compartir no
--      cambia lo que recibe el docente ni la nota.
--   3. aula_actividad_utiles — «Me sirvió», una vez por persona.
--
--  No se siembra ningún comentario ni entrega de ejemplo.
--  Idempotente: se puede volver a ejecutar.
-- ============================================================

CREATE TABLE IF NOT EXISTS aula_actividad_compartidas (
  id           BIGSERIAL PRIMARY KEY,
  activity_id  BIGINT NOT NULL REFERENCES aula_activities(id) ON DELETE CASCADE,
  user_id      BIGINT NOT NULL REFERENCES aula_users(id) ON DELETE CASCADE,
  -- Qué quiere que le comenten.
  mensaje      TEXT CHECK (mensaje IS NULL OR length(mensaje) <= 600),
  text_body    TEXT,
  link_url     TEXT,
  file_id      BIGINT REFERENCES aula_files(id) ON DELETE SET NULL,
  -- «eliminado»: la quitó quien la compartió y puede volver a ponerla.
  -- «oculto»: la retiró quien modera y solo quien modera la devuelve.
  estado       TEXT NOT NULL DEFAULT 'publicado'
               CHECK (estado IN ('publicado', 'oculto', 'eliminado')),
  editado_at   TIMESTAMPTZ,
  created_at   TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CONSTRAINT aula_actividad_compartidas_una_por_persona UNIQUE (activity_id, user_id)
);
CREATE INDEX IF NOT EXISTS aula_actividad_compartidas_idx
  ON aula_actividad_compartidas (activity_id, estado, created_at DESC);
CREATE INDEX IF NOT EXISTS aula_actividad_compartidas_archivo_idx
  ON aula_actividad_compartidas (file_id) WHERE file_id IS NOT NULL;

CREATE TABLE IF NOT EXISTS aula_actividad_comentarios (
  id             BIGSERIAL PRIMARY KEY,
  activity_id    BIGINT NOT NULL REFERENCES aula_activities(id) ON DELETE CASCADE,
  -- NULL: la conversación de la actividad. Si no, el comentario a esa entrega.
  compartida_id  BIGINT REFERENCES aula_actividad_compartidas(id) ON DELETE CASCADE,
  user_id        BIGINT NOT NULL REFERENCES aula_users(id) ON DELETE CASCADE,
  cuerpo         TEXT NOT NULL CHECK (length(btrim(cuerpo)) > 0),
  padre_id       BIGINT REFERENCES aula_actividad_comentarios(id) ON DELETE CASCADE,
  estado         TEXT NOT NULL DEFAULT 'publicado'
                 CHECK (estado IN ('publicado', 'oculto', 'reportado', 'eliminado')),
  editado_at     TIMESTAMPTZ,
  created_at     TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS aula_actividad_comentarios_idx
  ON aula_actividad_comentarios (activity_id, compartida_id, created_at DESC);
CREATE INDEX IF NOT EXISTS aula_actividad_comentarios_padre_idx
  ON aula_actividad_comentarios (padre_id) WHERE padre_id IS NOT NULL;
CREATE INDEX IF NOT EXISTS aula_actividad_comentarios_persona_idx
  ON aula_actividad_comentarios (user_id, created_at DESC);

CREATE TABLE IF NOT EXISTS aula_actividad_utiles (
  compartida_id  BIGINT NOT NULL REFERENCES aula_actividad_compartidas(id) ON DELETE CASCADE,
  user_id        BIGINT NOT NULL REFERENCES aula_users(id) ON DELETE CASCADE,
  created_at     TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY (compartida_id, user_id)
);

-- ─── Reportes: los mismos de siempre, con dos orígenes más ──
ALTER TABLE reportes_de_contenido DROP CONSTRAINT IF EXISTS reportes_de_contenido_tipo_check;
ALTER TABLE reportes_de_contenido ADD CONSTRAINT reportes_de_contenido_tipo_check
  CHECK (tipo IN ('comentario_curso', 'comentario_clase', 'opinion_curso',
                  'muro', 'muro_respuesta', 'sala_mensaje',
                  'comentario_actividad', 'comentario_entrega'));
