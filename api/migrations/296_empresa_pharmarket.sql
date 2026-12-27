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
-- `node scripts/aula/cargar-materiales.mjs`, que sube los archivos al
-- almacenamiento del aula. El repositorio es público y ese material es de
-- distribución restringida.
--
-- Idempotente: si la empresa ya existe, no la toca.

DO $pm$
DECLARE
  v_empresa BIGINT;
BEGIN
  SELECT id INTO v_empresa FROM aula_companies
   WHERE lower(btrim(name)) = lower($t$Pharmarket AI S.A.S.$t$) AND deleted_at IS NULL;

  IF v_empresa IS NULL THEN
    INSERT INTO aula_companies (name, contact_name, status, internal_notes)
    VALUES (
      $t$Pharmarket AI S.A.S.$t$,
      $t$Atención al profesional y farmacovigilancia$t$,
      'activa',
      $t$Laboratorio de la línea metabólica (Medellín). Su fuerza de visita estudia los cursos por producto. El material de marca se carga con scripts/aula/cargar-materiales.mjs y no vive en el repositorio.$t$
    )
    RETURNING id INTO v_empresa;
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM aula_groups
     WHERE company_id = v_empresa AND lower(btrim(name)) = lower($t$Fuerza de visita médica$t$) AND deleted_at IS NULL
  ) THEN
    INSERT INTO aula_groups (company_id, name, description, status)
    VALUES (v_empresa, $t$Fuerza de visita médica$t$, $t$Visitadores y gerentes de producto que presentan los productos de la línea metabólica.$t$, 'activo');
  END IF;
END
$pm$;
