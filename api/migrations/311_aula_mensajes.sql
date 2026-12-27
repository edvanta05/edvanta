-- ============================================================
--  Mensajes 1:1 entre colegas del aula (/aula/mensajes)
--
--  Diseño «Red de Químicos Farmacéuticos», página 11. Una conversación
--  por pareja de personas; solo texto. Los mensajes son privados entre
--  los dos: quien modera ve únicamente el mensaje que alguien reporta,
--  por la cola de reportes_de_contenido (tipo 'mensaje').
-- ============================================================

CREATE TABLE IF NOT EXISTS aula_conversaciones (
  id            BIGSERIAL PRIMARY KEY,
  -- La pareja va ordenada (user_a < user_b): así hay una sola por pareja.
  user_a        BIGINT NOT NULL REFERENCES aula_users(id) ON DELETE CASCADE,
  user_b        BIGINT NOT NULL REFERENCES aula_users(id) ON DELETE CASCADE,
  iniciada_por  BIGINT NOT NULL REFERENCES aula_users(id) ON DELETE CASCADE,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  ultimo_at     TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  -- El último mensaje que leyó cada una: lo de la otra persona después está sin leer.
  leido_a_id    BIGINT NOT NULL DEFAULT 0,
  leido_b_id    BIGINT NOT NULL DEFAULT 0,
  CONSTRAINT aula_conversaciones_par CHECK (user_a < user_b),
  CONSTRAINT aula_conversaciones_unica UNIQUE (user_a, user_b)
);
CREATE INDEX IF NOT EXISTS aula_conversaciones_a_idx ON aula_conversaciones (user_a, ultimo_at DESC);
CREATE INDEX IF NOT EXISTS aula_conversaciones_b_idx ON aula_conversaciones (user_b, ultimo_at DESC);

CREATE TABLE IF NOT EXISTS aula_mensajes (
  id               BIGSERIAL PRIMARY KEY,
  conversacion_id  BIGINT NOT NULL REFERENCES aula_conversaciones(id) ON DELETE CASCADE,
  user_id          BIGINT NOT NULL REFERENCES aula_users(id) ON DELETE CASCADE,
  cuerpo           TEXT NOT NULL CHECK (char_length(cuerpo) BETWEEN 1 AND 2000),
  created_at       TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  -- Quien lo escribió lo puede borrar; quien modera, retirarlo si lo reportan.
  retirado_at      TIMESTAMPTZ,
  retirado_por     BIGINT REFERENCES aula_users(id) ON DELETE SET NULL
);
CREATE INDEX IF NOT EXISTS aula_mensajes_conversacion_idx ON aula_mensajes (conversacion_id, id);
CREATE INDEX IF NOT EXISTS aula_mensajes_autor_idx ON aula_mensajes (user_id, created_at);

-- Quien bloquea deja de recibir mensajes de esa persona, y tampoco le escribe.
CREATE TABLE IF NOT EXISTS aula_bloqueos (
  user_id       BIGINT NOT NULL REFERENCES aula_users(id) ON DELETE CASCADE,
  bloqueado_id  BIGINT NOT NULL REFERENCES aula_users(id) ON DELETE CASCADE,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY (user_id, bloqueado_id),
  CONSTRAINT aula_bloqueos_no_a_si_mismo CHECK (user_id <> bloqueado_id)
);
CREATE INDEX IF NOT EXISTS aula_bloqueos_bloqueado_idx ON aula_bloqueos (bloqueado_id);

ALTER TABLE reportes_de_contenido DROP CONSTRAINT IF EXISTS reportes_de_contenido_tipo_check;
ALTER TABLE reportes_de_contenido ADD CONSTRAINT reportes_de_contenido_tipo_check
  CHECK (tipo IN ('comentario_curso', 'comentario_clase', 'opinion_curso',
                  'muro', 'muro_respuesta', 'sala_mensaje',
                  'comentario_actividad', 'comentario_entrega', 'mensaje'));
