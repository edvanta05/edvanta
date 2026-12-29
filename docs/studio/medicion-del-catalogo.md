# Medición del catálogo en Edvanta Studio

Se genera con `node scripts/medir-catalogo-studio.mjs --escribir`. Convierte **todas** las páginas con el mismo código que usa el editor y compara el resultado con el original: palabras, enlaces e imágenes en los artículos; el objeto completo en el vademécum y en las fichas.

| Contenido | Páginas | Se traen completas | Con algo por completar antes de publicar | No se traen |
| --- | ---: | ---: | ---: | ---: |
| Artículos | 3153 | 3153 | 2 | 0 |
| Vademécum | 167 | 167 | 0 | 0 |
| Fichas: comunidad | 23 | 23 | 0 | 0 |
| Fichas: herramienta | 9 | 9 | 0 | 0 |
| Fichas: guia | 204 | 204 | 0 | 0 |
| Fichas: caso_clinico | 66 | 66 | 0 | 0 |
| Fichas: contigo | 316 | 316 | 0 | 0 |
| Fichas: institucion | 23 | 23 | 0 | 0 |
| Fichas: escuela | 4 | 4 | 0 | 0 |
| Fichas: marketing | 13 | 13 | 0 | 0 |
| Fichas: landing | 5 | 5 | 0 | 0 |

En `public/articulos` hay 3273 archivos .md; 3153 son páginas del sitio. Los otros 120 (índices, compendios, notas de autores) no tienen dirección pública y no aparecen en Studio.

«Con algo por completar» son páginas que se traen enteras, pero cuyo original incumple una regla de publicación de Studio (por ejemplo, una imagen sin texto alternativo). Se pueden editar; Studio pide completarlas antes de publicar.

Las rutas de aprendizaje no se miden aquí: viven en la base de datos del sitio.

Ninguna página se rechaza.
