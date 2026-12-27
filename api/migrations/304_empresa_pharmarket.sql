-- Pharmarket AI S.A.S. como empresa cliente del aula.
--
-- Crea la empresa y su grupo de fuerza de visita para que su capacitación
-- tenga dónde vivir. No crea personas: los correos los pone Edvanta al
-- invitarlas desde el panel, y no entran a un archivo del repositorio.
--
-- Tampoco crea cursos: «Curso de liraglutida para visitadores médicos» ya
-- existe en el catálogo (migración 277) y se le asigna a la empresa cuando
-- esté publicado.
--
-- El material de marca no se siembra aquí: se carga con
-- desde el panel o con `node scripts/aula/cargar-materiales.mjs`. El repositorio es público y ese material es de
-- distribución restringida.
--
-- Idempotente: si ya hay una empresa Pharmarket, usa esa y no la cambia.

DO $pm$
DECLARE
  v_empresa BIGINT;
BEGIN
  SELECT id INTO v_empresa FROM aula_companies
   WHERE lower(btrim(name)) LIKE 'pharmarket%' AND deleted_at IS NULL
   ORDER BY (lower(btrim(name)) = lower($t$Pharmarket AI S.A.S.$t$)) DESC, id LIMIT 1;

  IF v_empresa IS NULL THEN
    INSERT INTO aula_companies (name, contact_name, status, internal_notes)
    VALUES (
      $t$Pharmarket AI S.A.S.$t$,
      $t$Atención al profesional y farmacovigilancia$t$,
      'activa',
      $t$El material de marca se sube en Capacitación empresarial, no al repositorio.$t$
    )
    RETURNING id INTO v_empresa;
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM aula_groups
     WHERE company_id = v_empresa AND lower(btrim(name)) = lower($t$Fuerza de visita médica$t$) AND deleted_at IS NULL
  ) THEN
    INSERT INTO aula_groups (company_id, name, description, status)
    VALUES (v_empresa, $t$Fuerza de visita médica$t$, $t$Visitadores médicos y gerentes de producto.$t$, 'activo');
  END IF;
END
$pm$;
