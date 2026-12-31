# Cursos de Power BI para la industria farmacéutica: indicadores de calidad, producción y farmacovigilancia

Para aprender Power BI en español, empieza por el curso de Edutin: dura cuatro semanas y el contenido no tiene costo; solo se paga el certificado. Pero ninguno de estos cursos enseña indicadores farmacéuticos. Esa parte la ves aquí: cómo armar un tablero de CAPA que no engañe, con fórmulas, un ejemplo resuelto y las preguntas que haría un auditor.

> **En resumen**
>
> - Un indicador sin definición escrita da resultados distintos según quién lo calcule. En nuestro ejemplo, el mismo dato va de 72 % a 87 %.
> - Un tablero de calidad funciona mejor con pocas tablas bien relacionadas que con una hoja gigante.
> - Si el tablero sostiene decisiones de Buenas Prácticas de Manufactura, trátalo como un sistema que se valida según su riesgo.
> - Nunca uses «Publicar en la web» con datos de la empresa o de pacientes.

## Cursos de Power BI comparados

| Curso | Idioma y duración | Qué aporta | Inscribirte |
|---|---|---|---|
| [Power BI](/curso-de-power-bi) | Español, 4 semanas | Importar, modelar, medidas y reportes. El proyecto es de ventas | [Ver en Edutin](https://edutin.com/sh-9086) |
| [Analista de Datos con Power BI](/curso-de-analista-de-datos-con-power-bi) | Español, programa de 5 cursos | Suma bases de datos, MySQL, Python y ética de datos | [Ver en Edutin](https://edutin.com/sh-22150) |
| [Microsoft Power BI Data Analyst](/curso-de-certificado-profesional-de-microsoft-power-bi-data-analyst) | Inglés, unos 5 meses a 10 horas por semana | Serie de 8 cursos de Microsoft, nivel principiante | [Ver en Coursera](https://imp.i384100.net/zzqmQr) |

El enlace de [Power BI avanzado](/curso-de-power-bi-avanzado) [en Edutin](https://edutin.com/sh-10117) hoy abre el mismo curso de Power BI. No te inscribas dos veces pensando que es otro nivel.

**Si eres químico farmacéutico de calidad,** aprende la herramienta con uno de esos cursos y el proceso con [Gestión de Calidad Farmacéutica](/curso-de-gestion-de-calidad-farmaceutica), que incluye indicadores. Para leer sobre ellos, el [ebook de enfoque por procesos e indicadores](/ebooks/gestion-de-calidad-farmaceutica-guia-profesional-vol-4) cuesta COP 100.000.

¿Aún no tienes claro para qué sirve la herramienta? Empieza por [Power BI: para qué sirve en salud y farmacia](/articulos/power-bi-para-que-sirve-en-salud-y-farmacia). Y si te cuesta manejar tablas, primero va [Excel para profesionales de la salud](/articulos/cursos-de-excel-para-profesionales-de-la-salud).

## Primero la definición, después el gráfico

La FDA describe las métricas de calidad como una forma objetiva de medir, evaluar y vigilar el proceso y el producto [1]. «Objetiva» es la palabra difícil. Escribe esta ficha antes de abrir el programa:

| Indicador | Numerador | Denominador | Trampa habitual |
|---|---|---|---|
| CAPA a tiempo | Cerradas en o antes de la fecha **original** | Todas las que vencían en el periodo | Usar la fecha prorrogada |
| Desviaciones repetidas | Misma causa y proceso en 12 meses | Total de desviaciones | Causas escritas de tres maneras |
| Resultados fuera de especificación confirmados | Confirmados tras la investigación | Total de ensayos | Contar solo los de lotes rechazados |
| Calibraciones vencidas | Vencidas y en uso | Equipos en uso | Incluir equipos fuera de servicio |
| Casos de farmacovigilancia a tiempo | Reportados dentro del plazo | Casos que debían reportarse | Empezar a contar el día equivocado |

## Ejemplo resuelto: ¿cuántas CAPA cerraron a tiempo?

Datos ficticios. En el trimestre vencían 50 CAPA:

- 36 cerraron en la fecha original.
- 3 pidieron prórroga y cerraron dentro de la nueva fecha.
- 6 cerraron tarde.
- 5 siguen abiertas y vencidas.

Tres personas calculan «CAPA a tiempo»:

| Quién | Cuenta | Resultado |
|---|---|---|
| Ana, contra la fecha original | 36 de 50 | **72 %** |
| Luis, aceptando prórrogas | 39 de 50 | **78 %** |
| Marta, solo con las cerradas | 39 de 45 | **87 %** |

Nadie mintió. Pero si el tablero de enero usa la cuenta de Ana y el de abril la de Marta, parecerá que la planta mejoró 15 puntos sin haber cambiado nada. Marta, además, dejó por fuera justo las cinco peores.

**Qué hacer:** elige una definición, escríbela debajo del gráfico y muestra al lado las abiertas vencidas y las prórrogas.

### El mismo cálculo en DAX, con un error escondido

DAX es el lenguaje de fórmulas de Power BI. La medida correcta sería:

```
CAPA a tiempo =
CALCULATE(
    COUNTROWS(CAPA),
    FILTER(CAPA,
        NOT ISBLANK(CAPA[FechaCierre])
        && CAPA[FechaCierre] <= CAPA[VenceOriginal])
)

% a tiempo = DIVIDE([CAPA a tiempo], COUNTROWS(CAPA))
```

La línea de `ISBLANK` parece un adorno, pero no lo es. Al comparar, DAX convierte un valor en blanco en cero [2]. Una CAPA sin cerrar tiene la fecha en blanco, y cero es menor que cualquier vencimiento. Sin esa línea, las cinco abiertas se cuentan **como cerradas a tiempo**: 41 de 50, un 82 % falso.

`DIVIDE`, por su parte, evita el error cuando un área no tuvo CAPA en el periodo [3].

## Un modelo sencillo que aguanta

Microsoft recomienda el esquema de estrella: tablas de hechos, que guardan eventos, unidas a tablas de dimensiones, que los describen [4]. Para calidad basta con esto:

- **Hechos:** Desviaciones y CAPA. Una fila por registro.
- **Dimensiones:** Fecha, Producto, Área, Causa y Responsable.

La tabla de Causa es la que más valor da. Si cada quien escribe «error humano», «Error operario» y «falla del operador», el tablero nunca mostrará que es el mismo problema. Usa una lista cerrada.

En lugar de comparar solo este mes con el anterior, dibuja los datos en el tiempo. Los gráficos de corrida ayudan a distinguir si un cambio de verdad mejoró el proceso, con muy poca matemática [5].

## ¿El tablero necesita validación?

Depende de para qué se use. El anexo 11 europeo pide que el alcance de la validación salga de una evaluación de riesgo justificada y documentada [6]. La Unión Europea consultó una versión nueva de ese anexo, así que revisa cuál rige cuando leas esto [7].

En Colombia, las Buenas Prácticas de Manufactura piden que solo personas autorizadas introduzcan o modifiquen datos electrónicos y que la entrada de datos críticos se compruebe de forma independiente [8].

| Uso del tablero | Control razonable |
|---|---|
| Ver tendencias en una reunión; las decisiones se toman con el registro original | Definiciones escritas y verificación de una muestra |
| Decidir prioridades de CAPA o auditorías | Lo anterior, más control de cambios y permisos |
| Liberar un lote o calcular un resultado que va al expediente | Validación formal. Mejor aún: hazlo en el sistema de calidad y no en Power BI |

La tabla es una orientación nuestra. La decisión le corresponde a Aseguramiento de Calidad. El método completo está en el curso de [Validaciones y Calificaciones](/curso-de-validaciones-y-calificaciones).

### Tres preguntas que haría un auditor

1. **¿De dónde sale este número?** Debes poder ir del gráfico a la lista de registros.
2. **¿Cuándo se actualizó?** Muestra fecha y hora. En capacidad compartida, Power BI permite hasta ocho actualizaciones programadas al día [9].
3. **¿Quién puede cambiar la fórmula?** Guarda versiones y limita la edición.

## Seguridad: dos errores que salen caros

- **Publicar en la web.** Esa opción deja el informe abierto a cualquier persona en internet, sin contraseña, incluidos los datos de detalle que no se ven [10].
- **Creer que el filtro protege.** La seguridad por filas solo limita a quienes tienen permiso de lector. No frena a administradores, miembros ni colaboradores del área de trabajo [11].

Para farmacovigilancia, carga solo lo necesario. Un tablero de plazos no requiere el nombre del paciente ni sus iniciales.

## Tu proyecto de seis semanas

1. **Semanas 1 a 4.** Haz el curso básico de Power BI.
2. **Semana 5.** Inventa 50 CAPA con los datos del ejemplo y llega a los cuatro porcentajes: 72, 78, 87 y el 82 equivocado.
3. **Semana 6.** Agrega la ficha del indicador, la fecha de actualización y una página con la lista de vencidas.

Ese archivo, con datos inventados, sirve para mostrarlo en una entrevista.

Si entiendes la herramienta pero no el proceso que mides, estudia primero [Gestión de Desviaciones y CAPA](/curso-de-gestion-de-desviaciones-y-capa), [Gestión de Calidad Farmacéutica](/curso-de-gestion-de-calidad-farmaceutica) o [Auditoría de Calidad](/curso-de-auditoria-de-calidad-farmaceutica). Son cursos de Edvanta, de 20 horas: la primera unidad es gratis y el completo cuesta COP 120.000 en los primeros siete días o COP 171.000 después, con certificado incluido.

> **Aviso de afiliados:** algunos enlaces de esta página son de afiliado; si te inscribes a través de ellos, Edvanta puede recibir una comisión sin costo adicional para ti. Edvanta no administra los cursos de Edutin ni de Coursera. Confirma precio y certificado en cada plataforma.

## Preguntas frecuentes

### ¿Para qué sirve Power BI en la industria farmacéutica?

Para seguir desviaciones, CAPA, resultados de laboratorio, calibraciones, rendimientos y plazos de farmacovigilancia sin rehacer el informe cada mes.

### ¿Hay cursos de Power BI gratis en español?

El contenido del curso de Edutin no tiene costo y el certificado se paga. El de Microsoft en Coursera es una suscripción de pago.

### ¿Qué indicadores de calidad conviene medir primero?

CAPA a tiempo, CAPA vencidas y desviaciones repetidas. Con tres bien definidos aprendes más que con quince.

### ¿Un tablero de Power BI necesita validación?

Si sostiene decisiones de Buenas Prácticas de Manufactura, evalúa el riesgo y documenta el alcance. Si solo muestra tendencias, suele bastar con verificar los cálculos.

### ¿Power BI reemplaza el sistema de gestión de calidad?

No. Lee y resume los datos. El registro oficial, las firmas y las aprobaciones siguen en el sistema de calidad.

## Siguiente paso

Si lo que te falta es el proceso y no el programa, abre gratis la primera unidad de [Gestión de Calidad Farmacéutica](/curso-de-gestion-de-calidad-farmaceutica). El curso completo, con certificado, cuesta COP 120.000 en los primeros siete días.

Para hoy: escoge un indicador que tu empresa ya reporte y pide su definición a dos personas por separado. Si no coinciden, ese es el primer arreglo, y no necesitas Power BI para hacerlo.

## Referencias

1. U.S. Food and Drug Administration. Quality metrics for drug manufacturing [Internet]. Silver Spring (MD): FDA; [citado 31 dic 2026]. Disponible en: [fda.gov](https://www.fda.gov/drugs/pharmaceutical-quality-resources/quality-metrics-drug-manufacturing)
2. Microsoft. Tipos de datos en Power BI Desktop [Internet]. Redmond: Microsoft; [citado 31 dic 2026]. Disponible en: [learn.microsoft.com](https://learn.microsoft.com/es-es/power-bi/transform-model/desktop-data-types)
3. Microsoft. Función DIVIDE (DAX) [Internet]. Redmond: Microsoft; [citado 31 dic 2026]. Disponible en: [learn.microsoft.com](https://learn.microsoft.com/es-es/dax/divide-function-dax)
4. Microsoft. Comprender el esquema de estrella y su importancia para Power BI [Internet]. Redmond: Microsoft; [citado 31 dic 2026]. Disponible en: [learn.microsoft.com](https://learn.microsoft.com/es-es/power-bi/guidance/star-schema)
5. Perla RJ, Provost LP, Murray SK. The run chart: a simple analytical tool for learning from variation in healthcare processes. BMJ Qual Saf. 2011;20(1):46-51. doi: [10.1136/bmjqs.2009.037895](https://doi.org/10.1136/bmjqs.2009.037895). PMID: [21228075](https://pubmed.ncbi.nlm.nih.gov/21228075/).
6. Comisión Europea. EudraLex, volumen 4, anexo 11: computerised systems [Internet]. Bruselas: Comisión Europea; 2011 [citado 31 dic 2026]. Disponible en: [health.ec.europa.eu](https://health.ec.europa.eu/system/files/2016-11/annex11_01-2011_en_0.pdf)
7. Comisión Europea. Stakeholders' consultation on EudraLex volume 4, good manufacturing practice guidelines: chapter 4, annex 11 and new annex 22 [Internet]. Bruselas: Comisión Europea; 2025 [citado 31 dic 2026]. Disponible en: [health.ec.europa.eu](https://health.ec.europa.eu/consultations/stakeholders-consultation-eudralex-volume-4-good-manufacturing-practice-guidelines-chapter-4-annex_en)
8. Colombia. Ministerio de Salud y Protección Social. Resolución 1160 de 2016, por la cual se establecen los manuales de Buenas Prácticas de Manufactura y las guías de inspección de laboratorios o establecimientos de producción de medicamentos [Internet]. Diario Oficial 49.840; 10 abr 2016 [citado 31 dic 2026]. Disponible en: [normograma.invima.gov.co](https://normograma.invima.gov.co/normograma/compilacion/docs/resolucion_minsaludps_1160_2016.htm)
9. Microsoft. Actualización de datos en Power BI [Internet]. Redmond: Microsoft; [citado 31 dic 2026]. Disponible en: [learn.microsoft.com](https://learn.microsoft.com/es-es/power-bi/connect-data/refresh-data)
10. Microsoft. Publicación en web desde Power BI [Internet]. Redmond: Microsoft; [citado 31 dic 2026]. Disponible en: [learn.microsoft.com](https://learn.microsoft.com/es-es/power-bi/collaborate-share/service-publish-to-web)
11. Microsoft. Seguridad de nivel de fila (RLS) con Power BI [Internet]. Redmond: Microsoft; [citado 31 dic 2026]. Disponible en: [learn.microsoft.com](https://learn.microsoft.com/es-es/fabric/security/service-admin-row-level-security)
