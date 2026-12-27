-- El rol «empresa»: quien administra la capacitación en una empresa cliente.
--
-- Ve solo lo suyo: su equipo, sus cursos, su material de campo y las
-- solicitudes de su gente. No entra al panel de Edvanta, no ve otras
-- empresas y no edita cursos ni contenidos. Por eso es un rol aparte y no
-- un administrador con filtro.
--
-- Una cuenta de empresa sin empresa no tendría nada que mostrar: la
-- restricción lo impide desde la base, no solo desde el código.

ALTER TABLE aula_users DROP CONSTRAINT IF EXISTS aula_users_role_check;
ALTER TABLE aula_users
  ADD CONSTRAINT aula_users_role_check
  CHECK (role IN ('admin', 'participant', 'docente', 'empresa'));

ALTER TABLE aula_users DROP CONSTRAINT IF EXISTS aula_users_empresa_con_empresa;
ALTER TABLE aula_users
  ADD CONSTRAINT aula_users_empresa_con_empresa
  CHECK (role <> 'empresa' OR company_id IS NOT NULL);

CREATE INDEX IF NOT EXISTS aula_users_empresa_idx
  ON aula_users (company_id) WHERE role = 'empresa' AND deleted_at IS NULL;
