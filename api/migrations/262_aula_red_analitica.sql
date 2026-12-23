-- ============================================================
--  262_aula_red_analitica.sql — La analítica de quien publica
--
--  Lo que suma a 261_aula_red_social.sql:
--    · Impresiones por día de cada publicación, para la gráfica de
--      impresiones (antes solo se sabía el total y el día de la
--      primera vista).
--    · Visitas al perfil: una por persona y por día, con de dónde
--      llegó (el muro, una publicación, sugerencias, seguidores, una
--      sala o un enlace). Nunca se muestra quién visitó: solo cifras
--      y grupos de tres personas o más.
--
--  Se puede correr más de una vez sin duplicar nada.
-- ============================================================

-- ─── Impresiones por día ────────────────────────────────────
CREATE TABLE IF NOT EXISTS aula_muro_impresiones_dia (
  muro_id BIGINT NOT NULL REFERENCES aula_muro(id) ON DELETE CASCADE,
  dia     DATE NOT NULL,
  n       INTEGER NOT NULL DEFAULT 0 CHECK (n >= 0),
  PRIMARY KEY (muro_id, dia)
);
CREATE INDEX IF NOT EXISTS aula_muro_impresiones_dia_dia_idx ON aula_muro_impresiones_dia (dia);

-- Lo visto antes de esta migración se cuenta el día de la primera vista.
-- ON CONFLICT DO NOTHING: si se vuelve a correr, no suma dos veces.
INSERT INTO aula_muro_impresiones_dia (muro_id, dia, n)
SELECT muro_id, (primera_at AT TIME ZONE 'America/Bogota')::date, sum(veces)::int
  FROM aula_muro_vistas
 GROUP BY 1, 2
ON CONFLICT (muro_id, dia) DO NOTHING;

-- ─── Visitas al perfil ──────────────────────────────────────
CREATE TABLE IF NOT EXISTS aula_perfil_vistas (
  perfil_id    BIGINT NOT NULL REFERENCES aula_users(id) ON DELETE CASCADE,
  visitante_id BIGINT NOT NULL REFERENCES aula_users(id) ON DELETE CASCADE,
  dia          DATE NOT NULL,
  veces        INTEGER NOT NULL DEFAULT 1 CHECK (veces >= 1),
  origen       TEXT NOT NULL DEFAULT 'enlace'
               CHECK (origen IN ('muro', 'publicacion', 'sugerencias', 'seguidores', 'sala', 'enlace')),
  muro_id      BIGINT REFERENCES aula_muro(id) ON DELETE SET NULL,
  primera_at   TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY (perfil_id, visitante_id, dia),
  CHECK (perfil_id <> visitante_id)
);
CREATE INDEX IF NOT EXISTS aula_perfil_vistas_perfil_idx ON aula_perfil_vistas (perfil_id, dia DESC);
CREATE INDEX IF NOT EXISTS aula_perfil_vistas_muro_idx ON aula_perfil_vistas (muro_id) WHERE muro_id IS NOT NULL;

-- Los seguidores se leen por persona y fecha en la analítica.
CREATE INDEX IF NOT EXISTS aula_seguimientos_seguido_fecha_idx ON aula_seguimientos (seguido_id, created_at DESC);
