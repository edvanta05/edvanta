-- Correos de acompañamiento al equipo de una institución
-- (api/lib/aula/correos-equipo.js, docs/aula/PROFESIONALES-E-INSTITUCIONES.md).
--
-- El envío general nace apagado en el panel (Correos › Automáticos). Esta
-- columna deja apagarlo para una institución en particular, por ejemplo si su
-- contrato pide que Edvanta no escriba a su gente. Aditiva y repetible.
ALTER TABLE aula_companies ADD COLUMN IF NOT EXISTS correos_equipo BOOLEAN NOT NULL DEFAULT TRUE;
