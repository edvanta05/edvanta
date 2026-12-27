-- Empresas que abren sus cursos por el dominio del correo, y cursos de
-- empresa que se siembran desde el repositorio.
--
-- email_domains: quien entra al aula con un correo verificado de uno de
-- estos dominios (por ejemplo «pharmarket.co») queda en la empresa y recibe
-- los cursos que la empresa tiene asignados. Solo se aplica a personas sin
-- empresa; nunca mueve a nadie de una empresa a otra.
ALTER TABLE aula_companies
  ADD COLUMN IF NOT EXISTS email_domains TEXT[] NOT NULL DEFAULT '{}'::TEXT[];

CREATE INDEX IF NOT EXISTS aula_companies_email_domains_idx
  ON aula_companies USING GIN (email_domains) WHERE deleted_at IS NULL;

-- Paquetes de api/data/cursos-empresa ya sembrados (lib/aula/paquetes-sembrados.js).
-- Cada paquete se siembra una sola vez: después el curso se administra en el
-- panel como cualquier otro, y borrarlo allí no lo vuelve a crear.
CREATE TABLE IF NOT EXISTS aula_paquetes_sembrados (
  clave        TEXT PRIMARY KEY,
  course_id    BIGINT REFERENCES aula_courses(id) ON DELETE SET NULL,
  sembrado_at  TIMESTAMPTZ,
  error        TEXT,
  updated_at   TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
