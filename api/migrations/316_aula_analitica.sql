-- ============================================================
--  316_aula_analitica.sql — Analítica propia del sitio y segmentos
--
--  Lo que hace la gente en edvanta.co y en el aula, medido por la
--  plataforma (no por Google): visitas, páginas, clics y eventos, para
--  ver tráfico, embudo y personas, y armar segmentos.
--  Documento: docs/ANALITICA.md. Lógica: api/lib/aula/analitica.js.
--
--  PRIVACIDAD (Ley 1581 de 2012)
--    · Sin permiso de analítica: la visita se cuenta con un identificador
--      de pestaña (se borra al cerrarla). visitante_id queda NULL y nada
--      se une a una persona. No se guarda la dirección IP.
--    · Con permiso («Aceptar» en el aviso): un identificador al azar en
--      el navegador (analitica_visitantes) que se une al correo cuando la
--      persona lo deja en un formulario o entra a su cuenta.
--    · Las páginas de salud (pacientes, medicamentos, grupos de apoyo)
--      se guardan con su área, no con su dirección, cuando la visita se
--      puede unir a una persona. El detalle por página de esas áreas solo
--      queda en el conteo diario anónimo (analitica_paginas_dia).
-- ============================================================

-- Navegadores que dieron permiso de analítica.
CREATE TABLE IF NOT EXISTS analitica_visitantes (
  id                UUID PRIMARY KEY,
  creado_el         TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  visto_el          TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  -- La persona, cuando se sabe quién es.
  correo            TEXT CHECK (correo IS NULL OR (correo = lower(btrim(correo)) AND char_length(correo) <= 254 AND position('@' IN correo) > 1)),
  -- 'cuenta': entró a su cuenta del aula (verificado). 'formulario': lo escribió en un formulario.
  correo_origen     TEXT CHECK (correo_origen IS NULL OR correo_origen IN ('cuenta', 'formulario')),
  user_id           BIGINT,
  -- Primera visita: de dónde llegó por primera vez.
  primer_canal      TEXT,
  primera_fuente    TEXT,
  primer_medio      TEXT,
  primera_campana   TEXT,
  primera_entrada   TEXT,
  pais              TEXT,
  dispositivo       TEXT,
  -- Contadores acumulados (se suman al recibir cada lote).
  sesiones          INTEGER NOT NULL DEFAULT 0 CHECK (sesiones >= 0),
  paginas           INTEGER NOT NULL DEFAULT 0 CHECK (paginas >= 0),
  eventos           INTEGER NOT NULL DEFAULT 0 CHECK (eventos >= 0),
  acciones_clave    INTEGER NOT NULL DEFAULT 0 CHECK (acciones_clave >= 0),
  segundos          INTEGER NOT NULL DEFAULT 0 CHECK (segundos >= 0)
);
CREATE INDEX IF NOT EXISTS analitica_visitantes_correo_idx ON analitica_visitantes (correo) WHERE correo IS NOT NULL;
CREATE INDEX IF NOT EXISTS analitica_visitantes_user_idx ON analitica_visitantes (user_id) WHERE user_id IS NOT NULL;
CREATE INDEX IF NOT EXISTS analitica_visitantes_visto_idx ON analitica_visitantes (visto_el DESC);

-- Una visita: de la primera página a la última, con su origen.
CREATE TABLE IF NOT EXISTS analitica_sesiones (
  id                UUID PRIMARY KEY,
  visitante_id      UUID REFERENCES analitica_visitantes(id) ON DELETE SET NULL,
  user_id           BIGINT,
  inicio_el         TIMESTAMPTZ NOT NULL,
  fin_el            TIMESTAMPTZ NOT NULL,
  entrada           TEXT,
  salida            TEXT,
  area_entrada      TEXT,
  paginas           INTEGER NOT NULL DEFAULT 0 CHECK (paginas >= 0),
  eventos           INTEGER NOT NULL DEFAULT 0 CHECK (eventos >= 0),
  segundos          INTEGER NOT NULL DEFAULT 0 CHECK (segundos >= 0),
  -- organico, ia, directo, social, email, pagado, referido, afiliado
  canal             TEXT NOT NULL DEFAULT 'directo',
  fuente            TEXT,
  medio             TEXT,
  campana           TEXT,
  contenido         TEXT,
  termino           TEXT,
  referente         TEXT,
  pais              TEXT,
  dispositivo       TEXT,
  sistema           TEXT,
  navegador         TEXT,
  idioma            TEXT
);
CREATE INDEX IF NOT EXISTS analitica_sesiones_inicio_idx ON analitica_sesiones (inicio_el DESC);
CREATE INDEX IF NOT EXISTS analitica_sesiones_fin_idx ON analitica_sesiones (fin_el DESC);
CREATE INDEX IF NOT EXISTS analitica_sesiones_visitante_idx ON analitica_sesiones (visitante_id, inicio_el DESC) WHERE visitante_id IS NOT NULL;

-- Cada página vista y cada acción.
CREATE TABLE IF NOT EXISTS analitica_eventos (
  id                BIGSERIAL PRIMARY KEY,
  creado_el         TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  sesion_id         UUID NOT NULL,
  visitante_id      UUID,
  user_id           BIGINT,
  -- 'pagina' para una página vista; el nombre del evento para lo demás.
  tipo              TEXT NOT NULL CHECK (tipo ~ '^[a-z0-9_.:-]{1,60}$'),
  ruta              TEXT CHECK (ruta IS NULL OR char_length(ruta) <= 300),
  area              TEXT,
  titulo            TEXT CHECK (titulo IS NULL OR char_length(titulo) <= 200),
  segundos          INTEGER CHECK (segundos IS NULL OR segundos >= 0),
  datos             JSONB NOT NULL DEFAULT '{}'::jsonb
);
CREATE INDEX IF NOT EXISTS analitica_eventos_creado_idx ON analitica_eventos (creado_el DESC);
CREATE INDEX IF NOT EXISTS analitica_eventos_tipo_idx ON analitica_eventos (tipo, creado_el DESC);
CREATE INDEX IF NOT EXISTS analitica_eventos_sesion_idx ON analitica_eventos (sesion_id, creado_el);
CREATE INDEX IF NOT EXISTS analitica_eventos_visitante_idx ON analitica_eventos (visitante_id, creado_el DESC) WHERE visitante_id IS NOT NULL;

-- Conteo diario por página: anónimo y sin límite de tiempo (los eventos se depuran).
CREATE TABLE IF NOT EXISTS analitica_paginas_dia (
  dia               DATE NOT NULL,
  ruta              TEXT NOT NULL CHECK (char_length(ruta) <= 300),
  area              TEXT,
  titulo            TEXT,
  vistas            INTEGER NOT NULL DEFAULT 0 CHECK (vistas >= 0),
  entradas          INTEGER NOT NULL DEFAULT 0 CHECK (entradas >= 0),
  segundos          BIGINT NOT NULL DEFAULT 0 CHECK (segundos >= 0),
  PRIMARY KEY (dia, ruta)
);
CREATE INDEX IF NOT EXISTS analitica_paginas_dia_area_idx ON analitica_paginas_dia (area, dia);

-- Segmentos guardados: reglas con nombre, para volver a contarlos y usarlos.
CREATE TABLE IF NOT EXISTS analitica_segmentos (
  id                BIGSERIAL PRIMARY KEY,
  nombre            TEXT NOT NULL CHECK (char_length(btrim(nombre)) BETWEEN 1 AND 80),
  descripcion       TEXT CHECK (descripcion IS NULL OR char_length(descripcion) <= 300),
  reglas            JSONB NOT NULL DEFAULT '{}'::jsonb,
  creado_por        BIGINT,
  ultimo_conteo     INTEGER,
  contado_el        TIMESTAMPTZ,
  created_at        TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at        TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE UNIQUE INDEX IF NOT EXISTS analitica_segmentos_nombre_uq ON analitica_segmentos (lower(btrim(nombre)));
