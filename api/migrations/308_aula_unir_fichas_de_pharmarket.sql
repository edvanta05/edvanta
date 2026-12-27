-- Une las fichas duplicadas de Pharmarket en una sola empresa.
--
-- Qué pasó: en producción ya existía una empresa «Pharmarket», creada desde
-- el panel, con el equipo cargado. El curso de LIRATIDA® se sembró desde el
-- repositorio buscando la empresa por su nombre exacto, «Pharmarket AI
-- S.A.S.», no la encontró y creó una segunda ficha. El curso, su asignación
-- y el dominio pharmarket.co quedaron en la nueva y las personas en la
-- vieja: el aula les mostraba «Tu cuenta está registrada en otra empresa».
--
-- Qué hace: todo pasa a la empresa dueña del curso sembrado.
--   - Pasan las personas, incluida quien administra la capacitación.
--   - Pasan los grupos. Dos grupos con el mismo nombre se juntan en uno,
--     con sus miembros y sus asignaciones.
--   - Pasan los cursos de empresa, las asignaciones a la empresa, los
--     materiales de campo y sus solicitudes.
--   - Se juntan los dominios de correo. Si a la empresa destino le falta
--     contacto o logo, se toman de la otra ficha.
-- La otra ficha no se borra: queda archivada (deleted_at, inactiva) y con
-- una nota que dice adónde pasó todo.
--
-- Se aplica una sola vez (tabla _migrations). Si el curso no se sembró o no
-- hay otra ficha de Pharmarket, no hace nada.

DO $unir$
DECLARE
  v_destino BIGINT;
  v_otra    RECORD;
  v_grupo   RECORD;
  v_igual   BIGINT;
BEGIN
  SELECT c.company_id INTO v_destino
    FROM aula_paquetes_sembrados p
    JOIN aula_courses c ON c.id = p.course_id
   WHERE p.clave = 'liratida-pharmarket' AND c.company_id IS NOT NULL;

  IF v_destino IS NULL THEN
    SELECT id INTO v_destino FROM aula_companies
     WHERE lower(btrim(name)) = lower($t$Pharmarket AI S.A.S.$t$) AND deleted_at IS NULL;
  END IF;
  IF v_destino IS NULL THEN
    RETURN;
  END IF;

  FOR v_otra IN
    SELECT * FROM aula_companies
     WHERE deleted_at IS NULL AND id <> v_destino
       AND (lower(btrim(name)) LIKE 'pharmarket%' OR 'pharmarket.co' = ANY (email_domains))
     ORDER BY id
  LOOP
    UPDATE aula_users SET company_id = v_destino, updated_at = NOW() WHERE company_id = v_otra.id;

    FOR v_grupo IN
      SELECT id, name FROM aula_groups WHERE company_id = v_otra.id AND deleted_at IS NULL ORDER BY id
    LOOP
      v_igual := NULL;
      SELECT id INTO v_igual FROM aula_groups
       WHERE company_id = v_destino AND deleted_at IS NULL
         AND lower(btrim(name)) = lower(btrim(v_grupo.name));
      IF v_igual IS NULL THEN
        UPDATE aula_groups SET company_id = v_destino, updated_at = NOW() WHERE id = v_grupo.id;
      ELSE
        INSERT INTO aula_group_members (group_id, user_id, added_at, added_by, removed_at)
        SELECT v_igual, m.user_id, m.added_at, m.added_by, m.removed_at
          FROM aula_group_members m WHERE m.group_id = v_grupo.id
        ON CONFLICT (group_id, user_id) DO UPDATE
          SET removed_at = CASE
                WHEN aula_group_members.removed_at IS NULL OR EXCLUDED.removed_at IS NULL THEN NULL
                ELSE aula_group_members.removed_at
              END;
        UPDATE aula_assignments SET group_id = v_igual WHERE group_id = v_grupo.id;
        UPDATE aula_groups SET deleted_at = NOW(), updated_at = NOW() WHERE id = v_grupo.id;
      END IF;
    END LOOP;
    -- Los grupos ya archivados de la otra ficha también pasan, para que no
    -- queden colgando de una empresa archivada.
    UPDATE aula_groups SET company_id = v_destino, updated_at = NOW()
     WHERE company_id = v_otra.id AND deleted_at IS NOT NULL;

    UPDATE aula_courses SET company_id = v_destino, updated_at = NOW() WHERE company_id = v_otra.id;
    UPDATE aula_assignments SET company_id = v_destino WHERE company_id = v_otra.id;
    UPDATE aula_field_materials SET company_id = v_destino, updated_at = NOW() WHERE company_id = v_otra.id;
    UPDATE aula_material_requests SET company_id = v_destino, updated_at = NOW() WHERE company_id = v_otra.id;

    UPDATE aula_companies d
       SET email_domains = ARRAY(SELECT DISTINCT x FROM unnest(d.email_domains || v_otra.email_domains) AS x ORDER BY x),
           logo_file_id  = COALESCE(d.logo_file_id, v_otra.logo_file_id),
           contact_name  = COALESCE(NULLIF(btrim(d.contact_name), ''), v_otra.contact_name),
           contact_email = COALESCE(NULLIF(btrim(d.contact_email), ''), v_otra.contact_email),
           contact_phone = COALESCE(NULLIF(btrim(d.contact_phone), ''), v_otra.contact_phone),
           internal_notes = NULLIF(concat_ws(E'\n', NULLIF(btrim(d.internal_notes), ''), NULLIF(btrim(v_otra.internal_notes), '')), ''),
           status = 'activa',
           updated_at = NOW()
     WHERE d.id = v_destino;

    UPDATE aula_companies
       SET deleted_at = NOW(),
           status = 'inactiva',
           email_domains = '{}'::TEXT[],
           internal_notes = concat_ws(E'\n', NULLIF(btrim(internal_notes), ''),
             format('Ficha duplicada: su equipo, grupos, cursos y materiales pasaron a la empresa %s (migración 308).', v_destino)),
           updated_at = NOW()
     WHERE id = v_otra.id;
  END LOOP;
END
$unir$;
