-- ============================================================
--  319_aula_studio_preguntas.sql — Más tipos de pregunta
--
--  Amplía los tipos admitidos con respuesta abierta, numérica y caso
--  ramificado. No cambia ninguna pregunta, intento ni nota: los
--  intentos guardan su propia copia de lo que se respondió.
--  Los datos de cada tipo van en `config` (numérica, abierta y caso) o
--  en las opciones (relacionar: `match_text`; ordenar: `sort_order`).
-- ============================================================
ALTER TABLE aula_questions DROP CONSTRAINT IF EXISTS aula_questions_type_check;
ALTER TABLE aula_questions ADD CONSTRAINT aula_questions_type_check CHECK (type IN (
  'unica', 'multiple', 'verdadero_falso', 'relacionar', 'ordenar', 'completar', 'respuesta_corta', 'caso_practico',
  'abierta', 'numerica', 'caso_ramificado'
));

-- La cola de quien califica respuestas abiertas.
CREATE INDEX IF NOT EXISTS aula_attempts_por_revisar_idx
  ON aula_attempts (assessment_id, submitted_at) WHERE status = 'pendiente_revision';

-- Los cursos de otras plataformas se importan de un archivo. Lo que se
-- corrige a mano en Studio queda marcado y la importación no lo pisa.
ALTER TABLE IF EXISTS courses ADD COLUMN IF NOT EXISTS editado_en_studio TIMESTAMPTZ;
