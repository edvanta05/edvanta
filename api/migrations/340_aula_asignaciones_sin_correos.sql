-- Una asignación puede entrar sin correos: el equipo ve el curso en su
-- campus y recibe el aviso dentro del aula, pero los correos automáticos de
-- acompañamiento (lib/aula/correos-equipo.js) no la cuentan. La usa
-- lib/aula/cursos-de-institucion.js para asignar varios cursos a la vez sin
-- escribirle a nadie.
ALTER TABLE aula_assignments ADD COLUMN IF NOT EXISTS sin_correos BOOLEAN NOT NULL DEFAULT FALSE;
