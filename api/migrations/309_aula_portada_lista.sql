-- Las seis portadas listas del perfil de la red (diseño «Red de Químicos
-- Farmacéuticos», dic-2026): Moléculas, Botánica, Cápsulas, Laboratorio,
-- Escritorio y Planta.
--
-- Se guarda la clave, no una foto: las imágenes viven en el sitio
-- (public/img/red/portadas). La API solo acepta las claves de
-- api/lib/aula/portadas.js. Elegir una lista quita la foto de portada subida
-- y subir una foto quita la lista: el perfil muestra una sola portada.
ALTER TABLE aula_perfiles ADD COLUMN IF NOT EXISTS portada_lista TEXT;
