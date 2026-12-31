# Cursos de investigaciones de laboratorio: resultados OOS y OOT

Una investigación de laboratorio responde una pregunta: ¿el resultado malo viene del análisis o del producto? El curso de Control de Calidad de Medicamentos de Edvanta dedica su quinta unidad a los resultados fuera de especificación (OOS) y a la liberación. Aquí aprendes la secuencia básica y resuelves tres casos.

> **En resumen**
>
> - OOS es un resultado que no cumple la especificación. OOT cumple, pero se sale de la tendencia.
> - En Colombia, la Resolución 3619 de 2013 enumera siete revisiones que se hacen antes de repetir el análisis.
> - Solo se invalida un resultado cuando hay un error identificado y documentado.
> - Promediar el resultado malo con las repeticiones no es aceptable durante una investigación.

## Cursos para aprender a investigar un OOS

| Curso | Qué te sirve de él | Idioma | Precio |
|---|---|---|---|
| [Control de Calidad de Medicamentos](/curso-de-control-de-calidad-de-medicamentos) | La unidad 5 trata resultados OOS y liberación analítica | Español | COP 120.000 los primeros 7 días, luego 171.000 |
| [Gestión de Desviaciones y CAPA](/curso-de-gestion-de-desviaciones-y-capa) | La unidad 4 trata OOS y quejas; el resto, causa raíz y acciones | Español | COP 120.000 los primeros 7 días, luego 171.000 |
| [Buenas Prácticas de Laboratorio (BPL)](/curso-de-buenas-practicas-de-laboratorio-bpl) | El sistema que evita buena parte de los errores | Español | COP 120.000 los primeros 7 días, luego 171.000 |
| How to Perform Investigations in Pharmaceuticals | Investigaciones, según su título | Confírmalo en la página | [Ver en Udemy](https://trk.udemy.com/KBEaRy) |

Los tres primeros son de Edvanta: la primera unidad es gratis y el certificado viene en el curso completo. Udemy no permitió revisar su página el 31 de diciembre de 2026.

**Lectura gratuita para acompañar el curso:** la [guía de la FDA sobre resultados OOS](https://www.fda.gov/media/158416/download), actualizada en mayo de 2022. Está en inglés y trae ejemplos con números [1].

## Tres siglas que se confunden

| Término | Ejemplo con especificación de 95,0 a 105,0 % |
|---|---|
| **OOS**, fuera de especificación | 94,1 % |
| **OOT**, fuera de tendencia | 96,0 % a los 6 meses, cuando los lotes anteriores estaban en 99 % |
| **Atípico** | 99,8 %, pero el cromatograma muestra un pico que nunca había salido |

La agencia británica MHRA incluye los tres casos en su guía de investigaciones [2]. El OOT es el más fácil de ignorar porque «cumple». También es el que más tiempo te da para actuar.

## Primera parte: siete revisiones antes de repetir

La Resolución 3619 de 2013 ordena que el supervisor y el analista revisen esto **antes de permitir el reanálisis** [3]:

1. ¿Se siguió bien el procedimiento?
2. ¿Hay discrepancias en los datos originales?
3. ¿Están bien todos los cálculos?
4. ¿El equipo estaba calificado, calibrado y con aptitud del sistema aceptable?
5. ¿Se usaron los reactivos, solventes y patrones correctos?
6. ¿Se usó el material de vidrio correcto?
7. ¿Se conservan las preparaciones originales de la muestra?

La última es la que más se olvida. Si botas la solución, pierdes la oportunidad de comprobar si hubo un error de dilución o un problema del equipo.

### ¿Y si no aparece ningún error?

La misma resolución pide un ensayo de confirmación hecho por otro analista, igual de competente. Si obtiene un valor similar, el resultado se considera fuera de especificación. El procedimiento debe decir cuántos reanálisis se permiten, con base estadística [3].

## Segunda parte: la investigación sale del laboratorio

Si el laboratorio no encontró una causa, la investigación se amplía a producción, muestreo y otras áreas. Según la FDA, la dirige la unidad de calidad y su registro incluye el resumen del proceso, la revisión de los registros, si el problema ya había pasado y las acciones tomadas [1]. También hay que revisar otros lotes que puedan estar afectados, incluso los que ya se distribuyeron.

La MHRA divide el recorrido en más pasos: fase Ia para errores evidentes, Ib para la revisión con lista de verificación, II para probar hipótesis y III para la conclusión [2]. Los nombres cambian; la lógica es la misma. Aprende la de tu empresa y no mezcles las dos en un informe.

## Tres casos para practicar

Los dos primeros están adaptados de ejemplos de la FDA [1]. La especificación es de 90 a 110 %.

**Caso A.** El primer resultado es 89 %. Las repeticiones dan 90 % y 91 %. El promedio es 90 % y «cumple». ¿Se libera?
No por el promedio. Las repeticiones confirman que el valor está en el límite. Cada resultado se evalúa por separado.

**Caso B.** El primer resultado es 80 %. Las repeticiones dan 85 % y 105 %. El promedio también es 90 %.
Aquí la historia es otra: hay demasiada variabilidad. Ningún número es confiable todavía. Hay que revisar el método y la muestra.

**Caso C (ficticio).** El resultado es 91 % cuando los demás lotes dan 100 %. Al revisar, la bitácora muestra un balón de 100 mL y el método pide uno de 50 mL.
Este sí es un error identificado. Se documenta, se invalida el resultado y se repite. Después viene la pregunta importante: ¿por qué era fácil confundir los balones?

## Cuatro frases que no deben ir en tu informe

| Frase | Problema | Mejor |
|---|---|---|
| «Posible error del analista» | No hay evidencia | «No se identificó una causa asignable en el laboratorio» |
| «Se repitió y cumplió» | Faltan la razón y los datos | «Se reanalizó según el PNO-031; resultados: 98,9; 99,1; 99,0 %» |
| «Se descarta por ser atípico» | En ensayos químicos validados, una prueba estadística no invalida un resultado [1] | Investigar la causa |
| «Se reentrenó al analista» | Es una acción, no una causa | Explicar primero qué falló |

Si redactas muchas investigaciones, la guía de [Claude para control de calidad](/guia/claude-control-de-calidad-farmaceutica) te ayuda a ordenar la evidencia. No le des datos confidenciales de tu empresa.

## Un indicador que vale la pena mirar

Cuenta cuántos OOS de tu laboratorio terminan como «error de laboratorio». La FDA espera que ese error sea poco frecuente; si se repite, apunta a entrenamiento, equipos mal mantenidos o descuido [1]. Un porcentaje alto no es buena noticia: significa que el laboratorio produce sus propios problemas, o que los está usando como excusa.

El método analítico también puede ser el culpable. En un caso publicado sobre polietilenglicol, la investigación de un OOS descubrió que otra sustancia salía en el mismo tiempo que el óxido de etileno, y hubo que desarrollar un método nuevo [4].

Para seguir, tienes las guías de [cursos de HPLC](/articulos/cursos-gratis-hplc) y de [desviaciones y CAPA](/articulos/cursos-gratis-capa-desviaciones).

> **Aviso de afiliados:** algunos enlaces de esta página son de afiliado; si te inscribes a través de ellos, Edvanta puede recibir una comisión sin costo adicional para ti. Edvanta no administra los cursos de Udemy. Confirma precio y certificado en cada plataforma.

## Preguntas frecuentes

### ¿Qué es un resultado OOS?

Es un resultado que cae fuera de las especificaciones o de los criterios de aceptación establecidos para el producto [3].

### ¿Cuál es la diferencia entre OOS y OOT?

El OOS no cumple. El OOT normalmente cumple, pero no sigue el comportamiento esperado, por ejemplo en un estudio de estabilidad [2].

### ¿Se puede repetir un análisis fuera de especificación?

Sí, después de la revisión inicial y según un procedimiento escrito que fije el número de repeticiones. Repetir hasta que cumpla no es investigar.

### ¿Un OOS obliga a rechazar el lote?

No siempre. Si se confirma, el lote no cumple y se rechaza. Si la investigación no es concluyente, el resultado se considera por completo en la decisión, que toma la unidad de calidad [1].

### ¿Hay cursos gratis sobre investigaciones de laboratorio?

En los cursos de Edvanta es gratis la primera unidad. Las guías de la FDA y de la MHRA se descargan sin costo.

## Siguiente paso

Pide un informe de OOS cerrado en tu laboratorio y búscale tres cosas: la causa, la prueba de esa causa y los otros lotes revisados. Si falta una, ya encontraste tu primera mejora.

## Referencias

1. U.S. Food and Drug Administration. Investigating out-of-specification (OOS) test results for pharmaceutical production. Guidance for industry. Level 2 revision [Internet]. Silver Spring: FDA; may 2022 [citado 31 dic 2026]. Disponible en: [fda.gov](https://www.fda.gov/media/158416/download)
2. Medicines and Healthcare products Regulatory Agency. Out-of-specification and out-of-trend investigations [Internet]. Londres: MHRA; actualizado 26 feb 2018 [citado 31 dic 2026]. Disponible en: [gov.uk](https://www.gov.uk/government/publications/out-of-specification-investigations)
3. Colombia. Ministerio de Salud y Protección Social. Resolución 3619 de 2013, por la cual se expide el Manual de Buenas Prácticas de Laboratorio de Control de Calidad de Productos Farmacéuticos y su guía de evaluación [Internet]. Bogotá: Minsalud; 2013 [citado 31 dic 2026]. Disponible en: [normograma.invima.gov.co](https://normograma.invima.gov.co/normograma/compilacion/docs/resolucion_minsaludps_3619_2013.htm)
4. Huang TC, Chu G, Singh S. Analytical method development, validation, and out-of-specification investigations for polyethylene glycol. J Pharm Biomed Anal. 2023;235:115613. doi: [10.1016/j.jpba.2023.115613](https://doi.org/10.1016/j.jpba.2023.115613). PMID: [37544274](https://pubmed.ncbi.nlm.nih.gov/37544274/).
