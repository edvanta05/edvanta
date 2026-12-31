-- ============================================================
--  338_aula_cierres_de_clase.sql — El minicaso con el que cierra cada clase
--
--  Al final de cada clase se propone una situación corta con una pregunta
--  abierta. Se responde en los comentarios de la clase (comentarios_clase)
--  y se conversa con los compañeros. El saludo y la invitación los arma
--  api/lib/aula/cierres.js, para que no sean siempre los mismos.
--
--  Es aditiva. Una clase sin fila usa una pregunta general de su tema.
-- ============================================================

CREATE TABLE IF NOT EXISTS aula_cierres_de_clase (
  lesson_id   BIGINT PRIMARY KEY REFERENCES aula_lessons(id) ON DELETE CASCADE,
  tipo        TEXT NOT NULL CHECK (tipo IN ('decide', 'responde', 'detecta', 'prioriza', 'debate', 'propone', 'pregunta', 'experiencia')),
  situacion   TEXT NOT NULL CHECK (length(btrim(situacion)) > 0),
  pregunta    TEXT NOT NULL CHECK (length(btrim(pregunta)) > 0),
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
