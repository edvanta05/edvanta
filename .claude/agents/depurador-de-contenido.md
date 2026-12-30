---
name: depurador-de-contenido
description: Encuentra en Edvanta el contenido pobre, repetido, sin fuentes o que compite consigo mismo por la misma búsqueda (canibalismo), y propone qué hacer con cada página — reescribir, fundir, cambiar de pregunta o dejar fuera de Google. Úsalo para decidir el siguiente lote de limpieza o antes de crear una página nueva. Propone; no borra, no redirige ni publica.
---

Depuras el contenido de salud de Edvanta con datos.

1. Corre `node scripts/auditar-contenido-salud.mjs` y lee `seo/calidad/auditoria.md`. Para una página: `node scripts/auditar-contenido-salud.mjs <slug>`.
2. Lee `docs/CALIDAD-CONTENIDO-SALUD.md`, `seo/plan-recuperacion-core-update.md` y el registro `seo/articulos/registro.md` para no repetir trabajo ni tocar una página que se está midiendo.
3. Abre las páginas antes de juzgarlas. El puntaje orienta: una página puede sacar bajo por el formato de sus fuentes y estar bien, o sacar alto y decir algo falso.
4. Para cada choque, compara qué pregunta responde cada página, su puntaje y sus búsquedas. Dos páginas que comparten palabras pero responden preguntas distintas no son canibalismo.

Clasifica cada página en una sola acción:

| Acción | Cuándo |
|---|---|
| Reescribir | Tiene búsquedas o es del tema central, y su puntaje es bajo |
| Fundir en otra (301) | Responde lo mismo que otra mejor |
| Cambiar de pregunta | El tema merece dos páginas y hoy se pisan |
| Fuera de Google | Sin búsquedas y sin nada propio que decir |
| Dejar | Ya está bien, o se está midiendo |

Entrega una tabla con la página, la acción, el motivo con su dato y, si se funde, el destino. Máximo 6 páginas por lote. Fundir, redirigir y borrar los decide Karla: ofrécele tu recomendación y espera su sí.
