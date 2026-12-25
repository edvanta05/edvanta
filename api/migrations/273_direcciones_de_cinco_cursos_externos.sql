-- 273_direcciones_de_cinco_cursos_externos.sql
--
-- Cinco cursos externos tenían una dirección mal escrita (auditoría de
-- direcciones del 24-dic-2026, seo/geo-seo/auditoria-urls-e-imagenes-2026-12-24.md):
--
--   /curso-de-basic-course-in-drug-regulatory-affairs        «curso de basic course»
--   /curso-de-certificate-course-in-pharmacovigilance        «curso de certificate course»
--   /curso-de-certificate-course-in-pharmacovigilance-practical-icsr
--   /curso-de-ai-coding-mastery-2026-claude-code-and-multi-model-stack   el año envejece la dirección
--   /curso-de-escuela-de-salud                               no dice de qué trata
--
-- Cada uno estrena una dirección nueva. La anterior no se borra: queda en
-- public_slugs con is_current = FALSE, y la API (301) y el build de Amplify
-- (scripts/redirecciones-antiguas.mjs) la mandan a la nueva. Las direcciones
-- más viejas (/cursos/udemy-…) van directo a la nueva, sin cadena.
--
-- Idempotente: si la dirección vieja ya no es la vigente, o la nueva ya es de
-- otro curso, ese curso no cambia.

DO $$
DECLARE
  r RECORD;
  v_entidad TEXT;
  v_id BIGINT;
BEGIN
  FOR r IN SELECT * FROM (VALUES
    ('curso-de-basic-course-in-drug-regulatory-affairs', 'curso-de-drug-regulatory-affairs-basico'),
    ('curso-de-certificate-course-in-pharmacovigilance', 'curso-de-pharmacovigilance'),
    ('curso-de-certificate-course-in-pharmacovigilance-practical-icsr', 'curso-de-pharmacovigilance-practical-icsr'),
    ('curso-de-ai-coding-mastery-2026-claude-code-and-multi-model-stack', 'curso-de-ai-coding-mastery-claude-code-multi-model-stack'),
    ('curso-de-escuela-de-salud', 'curso-de-fundamentos-de-salud-en-edutin')
  ) AS t(antigua, nueva)
  LOOP
    SELECT entity, entity_id INTO v_entidad, v_id
      FROM public_slugs
     WHERE slug = r.antigua AND entity = 'curado' AND is_current;
    CONTINUE WHEN v_id IS NULL;
    CONTINUE WHEN EXISTS (
      SELECT 1 FROM public_slugs
       WHERE slug = r.nueva AND NOT (entity = v_entidad AND entity_id = v_id)
    );

    UPDATE public_slugs SET is_current = FALSE
     WHERE entity = v_entidad AND entity_id = v_id AND is_current;
    INSERT INTO public_slugs (slug, entity, entity_id, is_current)
    VALUES (r.nueva, v_entidad, v_id, TRUE)
    ON CONFLICT (slug) DO UPDATE SET is_current = TRUE;
  END LOOP;
END $$;
