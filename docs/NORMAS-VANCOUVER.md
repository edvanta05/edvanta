# Artículos científicos: citas y referencias en estilo Vancouver

Norma editorial para los artículos de `/articulos` dirigidos al sector salud. Aplica a lo nuevo y a lo que se reescribe. Complementa el skill `edvanta-articulos`, que manda en lo demás (SEO, revisión de Karla, publicación).

## 1. Cómo se cita

- En el texto, un número entre corchetes por orden de aparición: `[1]`, `[2,3]`, `[4-6]`. La web lo muestra como superíndice con enlace a la referencia.
- Una fuente conserva su número en todo el artículo.
- La sección se llama `## Referencias` y es una lista numerada.
- Se cita la afirmación, no el párrafo: el número va junto al dato que respalda.
- Toda cifra, meta, dosis, contraindicación o recomendación lleva cita. Si no hay fuente verificable, la frase se quita.

Formato (estilo NLM, hasta seis autores y luego «et al.»):

```
Apellido AB, Apellido CD, et al. Título. Revista. Año;vol(núm):págs. doi: … PMID: ….
```

## 2. Qué fuente vale

En este orden:

1. **Guías de práctica clínica vigentes** de sociedades científicas (ACC/AHA, ESC, ADA, KDIGO, ASH, AGS). Se cita la última edición: antes de escribir, buscar si la reemplazaron.
2. **Revisiones sistemáticas y metaanálisis**, con preferencia por Cochrane y por revistas de alto impacto.
3. **Ensayos clínicos aleatorizados** grandes.
4. **Estudios colombianos o latinoamericanos**, aunque la revista sea menor: dan contexto local.
5. **Autoridades**: INVIMA, MinSalud, OMS/OPS, AEMPS (CIMA), DailyMed. Para dosis, interacciones y contraindicaciones manda la ficha técnica.

No se cita: preprints, revistas depredadoras, artículos retractados, blogs ni páginas comerciales. No se escribe el cuartil ni el factor de impacto de una revista sin haberlo consultado ese día.

**Actualidad:** meta orientativa, al menos la mitad de las referencias de los últimos cinco años. Un estudio clásico se conserva si sigue siendo la fuente primaria del dato.

**La fuente se lee.** Como mínimo el resumen; para una recomendación, el texto de la guía. Se anota también lo que el estudio no demuestra (observacional, certeza baja, sin diferencias).

## 3. Herramienta

```bash
node scripts/referencias-vancouver.mjs compilar <slug>
node scripts/referencias-vancouver.mjs verificar <slug>
node scripts/referencias-vancouver.mjs auditar <carpeta> --informe=informe.json
```

- **compilar:** en el borrador se cita con el PMID, `[@34985309]` o `[@34985309,@38033089]`. El script numera, pide los datos a PubMed y escribe la lista. Así ningún autor, año o página se teclea a mano. Lo que no está en PubMed se cita con una clave de `seo/vancouver/referencias-otras.json`.
- **verificar:** orden, citas sin referencia, referencias sin citar, coincidencia con PubMed y retractaciones. Tiene que pasar antes de la revisión de Karla.
- **auditar:** revisa las referencias de los artículos ya publicados. Con `--aplicar` reescribe solo las que coinciden en título, primer autor y año. El resto queda en el informe para corregirlo a mano.

Que una referencia exista no prueba que respalde la frase. Eso se comprueba leyendo.

## 4. Estructura didáctica

1. Respuesta directa en el primer párrafo.
2. «Al terminar esta lectura podrás…», con verbos que se puedan comprobar.
3. «En resumen».
4. Secciones con preguntas reales; una idea por párrafo.
5. Tablas numeradas (**Tabla 1.** arriba) y figuras numeradas (*Figura 1.* debajo, con su fuente).
6. Caso docente paso a paso, marcado como ficticio.
7. Autoevaluación con respuestas razonadas.
8. Cuándo consultar y qué es una urgencia.
9. Preguntas frecuentes, lista de verificación y límites de la evidencia.
10. Para seguir aprendiendo, aviso médico y referencias.

## 5. Figuras

Son propias, para no depender de permisos de las revistas. Los datos se escriben en `scripts/figuras-articulos.datos.mjs`, con el PMID al lado, y se generan con:

```bash
node scripts/figuras-articulos.mjs <id>
```

Quedan en `public/img/articulos/cientificos/`. El texto alternativo repite los datos y el pie dice «Elaboración de Edvanta con datos de…» con su cita.

## 6. Revisión

Todo artículo de salud creado o cambiado lo revisa Karla antes de publicarse. Solo con su sí escrito se actualiza la fecha en `src/data/revisionClinica.js`.
