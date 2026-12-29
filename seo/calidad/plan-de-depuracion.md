# Plan de depuración del contenido de salud

Hecho el 29 de diciembre de 2026 con `seo/calidad/auditoria.md` y lectura de las páginas. Es una propuesta: fusionar, redirigir (301), sacar de Google o borrar lo decide Karla. Nada de esto está aplicado.

## 1. Dos páginas para la misma búsqueda

«Se queda» es la URL que conserva la búsqueda. La otra se funde en ella (lo propio se traslada y se deja 301) o cambia de pregunta.

| Se queda | Compite | Propuesta | Por qué |
|---|---|---|---|
| `/articulos/levotiroxina-para-que-sirve` | `/enfermedades/levotiroxina` | La segunda cambia de pregunta: interacciones, controles de TSH y cambio de marca | Es la ficha mejor referenciada; el tema «cómo tomarla» ya lo tiene `como-tomar-levotiroxina-correctamente` |
| `/articulos/vivir-sin-tiroides` | `/enfermedades/vivir-sin-tiroides` | La segunda cambia de pregunta: qué cambia en el cuerpo y qué controles siguen a la tiroidectomía | El artículo ya cubre el día a día |
| `/articulos/conciliacion-medicamentosa` | `/articulos/conciliacion-medicamentosa-guia-practica` | Fundir en la primera y 301 | Puntaje 89 frente a 68; misma definición, mismos pasos y mismas transiciones |
| `/articulos/diferencia-prm-rnm` | `/articulos/clasificacion-prm-rnm-ejemplos-clinicos` | Fundir los ejemplos en la primera y 301 | Las dos abren con las definiciones, la diferencia, la clasificación y PCNE |
| `/articulos/entrevista-farmaceutica-tecnicas-comunicacion` | `/articulos/entrevista-farmaceutica-claves-comunicacion-clinica` | Fundir en la primera (la más completa) y 301 | Mismos apartados: fundamentos, estructura, entrevista motivacional |
| `/articulos/hipertension-arterial-intervencion-farmaceutica` | `/articulos/estrategias-farmaceuticas-hipertension-arterial` | Fundir en la primera y 301 | Mismas metas, mismos grupos de fármacos, mismo tipo de caso |
| `/articulos/recien-diagnosticado-con-hipotiroidismo` | `/articulos/guia-para-recien-diagnosticados…` | Mantener las dos; la segunda queda solo como reseña de la guía | Una informa y la otra vende: intenciones distintas |

### Artículos «curso-…» que repiten el tema

`curso-pharmacotherapy-workup-…`, `curso-gestion-integral-farmacoterapia`, `curso-entrevista-farmaceutica-avanzada-…`, `curso-problemas-farmacoterapeuticos` y `curso-atencion-farmaceutica-hipertension-arterial` tienen unas 600 palabras cada uno, explican por encima lo que ya explica el artículo del tema y terminan recomendando un curso. Propuesta: que respondan solo a «curso de…» (qué trae, cuánto dura, para quién) y que el tema lo gane el artículo principal; si no hay un curso que vender, 301 al artículo.

## 2. Texto en serie

- **35 guías `…-sintomas-tratamiento-y-medicamentos`**: una sola fuente (MedlinePlus) y entre 33 % y 48 % de frases que se repiten en otras. Orden de trabajo: cáncer de próstata, mama, pulmón y colon; linfomas; mieloma; VIH; hepatitis C.
- **100 fichas de `/medicamentos` y 200 de `/salud`**: puntaje medio 45 y 39. Ya están fuera de Google. No se reescriben en masa: cada una vuelve solo con texto propio, fuentes y aprobación. Mientras tanto no suman ni restan búsquedas, pero quien llega por un enlace interno las lee.
- **49 fichas del vademécum** con más de una cuarta parte de frases en serie: separar lo que es plantilla legítima (rótulos, avisos) de lo que debería ser propio del fármaco.

## 3. Referencias que no sirven para comprobar

Unos 50 artículos para profesionales citan solo «Autor, año», sin enlace, y varias guías ya fueron reemplazadas. Son los de mayor riesgo, porque los lee quien dispensa. Primero los que hablan de dosis: ajuste en insuficiencia renal, antibióticos, farmacocinética y ajuste de dosis, criterios de Beers en mayores.

## 4. Orden de los lotes

Un lote lleva 6 páginas como máximo y no empieza hasta que Karla aprueba el anterior.

| Lote | Qué lleva | Por qué va ahí |
|---|---|---|
| A (escrito, espera revisión) | 9 páginas de `/enfermedades` y 3 artículos con riesgo clínico | Estaban en Google con cero fuentes, o con datos que contradicen la ficha técnica |
| B | Insuficiencia renal, antibióticos, farmacocinética, Beers | Dosis y seguridad sin fuente comprobable |
| C | Cáncer de próstata, mama, pulmón y colon | Texto en serie y una sola fuente en temas graves |
| D | Fusiones del punto 1 | Junta señales en vez de repartirlas; necesita la decisión de Karla |
| E | Ácido fólico, ibuprofeno, hígado graso, menú semanal | Muchas búsquedas y pocas fuentes |
