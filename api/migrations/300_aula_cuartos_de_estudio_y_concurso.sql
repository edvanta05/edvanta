-- Salas como cuartos de estudio (avance y minutos de cada persona),
-- salas nuevas de Edvanta y concurso de artículos científicos.

CREATE TABLE IF NOT EXISTS aula_sala_avance (
  sala_id    BIGINT NOT NULL REFERENCES aula_salas(id) ON DELETE CASCADE,
  user_id    BIGINT NOT NULL REFERENCES aula_users(id) ON DELETE CASCADE,
  -- Qué se marcó: «tema:…» o «paper:…». El contenido vive en src/aula/salas/.
  clave      TEXT NOT NULL CHECK (clave ~ '^(tema|paper):[a-z0-9-]{1,60}$'),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY (sala_id, user_id, clave)
);

CREATE TABLE IF NOT EXISTS aula_sala_foco (
  id         BIGSERIAL PRIMARY KEY,
  sala_id    BIGINT NOT NULL REFERENCES aula_salas(id) ON DELETE CASCADE,
  user_id    BIGINT NOT NULL REFERENCES aula_users(id) ON DELETE CASCADE,
  minutos    SMALLINT NOT NULL CHECK (minutos BETWEEN 5 AND 60),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS aula_sala_foco_sala_idx ON aula_sala_foco (sala_id, created_at);
CREATE INDEX IF NOT EXISTS aula_sala_foco_user_idx ON aula_sala_foco (user_id, created_at DESC);

INSERT INTO aula_salas (clave, nombre, descripcion, area, imagen) VALUES
  ('asma-y-epoc', 'Asma y EPOC', 'Técnica inhalatoria, adherencia y seguimiento de quien vive con una enfermedad respiratoria.', 'farmacia-clinica', '/img/comunidades/asma.webp'),
  ('insuficiencia-cardiaca', 'Insuficiencia cardíaca', 'Los cuatro pilares, la titulación y cómo evitar que la persona vuelva al hospital.', 'farmacia-clinica', '/img/comunidades/insuficiencia-cardiaca.webp'),
  ('antimicrobianos', 'Antimicrobianos y resistencia', 'Uso prudente de antibióticos, venta sin fórmula y optimización en el hospital.', 'farmacia-clinica', '/img/fotos/farmacia-clinica-quimica-farmaceutica-800.webp'),
  ('oncologia', 'Oncología e inmunoterapia', 'Seguimiento a personas con cáncer: adherencia, efectos adversos y preparación segura.', 'farmacia-clinica', '/img/fotos/farmacia-clinica-quimica-farmaceutica-800.webp'),
  ('farmacovigilancia', 'Farmacovigilancia', 'Detectar, analizar y reportar reacciones adversas, y entender por qué no se reportan.', 'regulatorio', '/img/rutas/farmacovigilancia-640.webp'),
  ('control-de-calidad', 'Control de calidad', 'Del método analítico a la decisión sobre el lote, con foco en impurezas y nitrosaminas.', 'calidad', '/img/rutas/control-de-calidad-640.webp'),
  ('escritura-cientifica', 'Escritura científica', 'De una pregunta a un artículo: buscar, leer, citar en Vancouver y escribir con buenas prácticas.', 'habilidades-blandas', '/img/rutas/investigacion-y-desarrollo-640.webp')
ON CONFLICT (clave) DO NOTHING;

-- ─── Concurso de artículos ──────────────────────────────────
-- Un proyecto del concurso es privado: solo lo ven su equipo y la administración.
ALTER TABLE aula_proyectos ADD COLUMN IF NOT EXISTS privado BOOLEAN NOT NULL DEFAULT FALSE;

CREATE TABLE IF NOT EXISTS aula_concursos (
  id         BIGSERIAL PRIMARY KEY,
  clave      TEXT NOT NULL UNIQUE,
  titulo     TEXT NOT NULL,
  premio_cop INTEGER NOT NULL CHECK (premio_cop > 0),
  -- preparacion → abierto → premiado. Nadie se inscribe antes de abrir.
  estado     TEXT NOT NULL DEFAULT 'preparacion' CHECK (estado IN ('preparacion', 'abierto', 'premiado')),
  abre_at    TIMESTAMPTZ,
  cierra_at  TIMESTAMPTZ,
  premiado_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CONSTRAINT aula_concursos_fechas CHECK (estado = 'preparacion' OR (abre_at IS NOT NULL AND cierra_at > abre_at))
);

CREATE TABLE IF NOT EXISTS aula_concurso_participaciones (
  id           BIGSERIAL PRIMARY KEY,
  concurso_id  BIGINT NOT NULL REFERENCES aula_concursos(id) ON DELETE RESTRICT,
  proyecto_id  BIGINT NOT NULL UNIQUE REFERENCES aula_proyectos(id) ON DELETE CASCADE,
  sala_id      BIGINT REFERENCES aula_salas(id) ON DELETE SET NULL,
  codigo       TEXT NOT NULL UNIQUE,
  -- Copia del artículo tal como se entregó: lo que evalúa el jurado.
  entrega      JSONB,
  entregado_at TIMESTAMPTZ,
  puntajes     JSONB,
  nota         TEXT CHECK (nota IS NULL OR length(nota) <= 1500),
  ganador      BOOLEAN NOT NULL DEFAULT FALSE,
  created_at   TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE UNIQUE INDEX IF NOT EXISTS aula_concurso_ganador_uq ON aula_concurso_participaciones (concurso_id) WHERE ganador;

-- Una persona participa una sola vez por concurso, lidere o acompañe.
CREATE TABLE IF NOT EXISTS aula_concurso_personas (
  concurso_id      BIGINT NOT NULL REFERENCES aula_concursos(id) ON DELETE CASCADE,
  user_id          BIGINT NOT NULL REFERENCES aula_users(id) ON DELETE CASCADE,
  participacion_id BIGINT NOT NULL REFERENCES aula_concurso_participaciones(id) ON DELETE CASCADE,
  bases_at         TIMESTAMPTZ NOT NULL,
  bases_version    TEXT NOT NULL,
  PRIMARY KEY (concurso_id, user_id)
);

INSERT INTO aula_concursos (clave, titulo, premio_cop) VALUES
  ('articulos-2027', 'Concurso de artículos científicos de Edvanta', 500000)
ON CONFLICT (clave) DO NOTHING;
