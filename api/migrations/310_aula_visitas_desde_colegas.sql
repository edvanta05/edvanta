-- Las visitas al perfil que llegan desde Colegas, el directorio de la red
-- (/aula/colegas), se cuentan con su propio origen en las estadísticas.
ALTER TABLE aula_perfil_vistas DROP CONSTRAINT IF EXISTS aula_perfil_vistas_origen_check;
ALTER TABLE aula_perfil_vistas ADD CONSTRAINT aula_perfil_vistas_origen_check
  CHECK (origen IN ('muro', 'publicacion', 'sugerencias', 'seguidores', 'sala', 'enlace', 'colegas'));
