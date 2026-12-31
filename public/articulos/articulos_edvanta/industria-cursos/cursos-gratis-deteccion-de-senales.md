# Cursos de detección de señales en farmacovigilancia: de los casos a la decisión regulatoria

Un curso de detección de señales debe enseñarte dos cosas: calcular si un evento se reporta más de lo esperado y leer los casos para saber si eso significa algo. Los que encontramos están en inglés y cubren sobre todo la parte epidemiológica. Si eres químico farmacéutico, aquí comparas las opciones y resuelves un ejemplo completo en el que la señal desaparece al revisar los datos.

> **En resumen**
>
> - Una señal es una sospecha que merece revisión. No es una prueba de daño.
> - La desproporción se calcula con cuatro números. Un reporte duplicado puede cambiarlo todo.
> - En Colombia, los titulares de registro deben tener una metodología para generar estadísticas y detectar señales.
> - La guía europea de gestión de señales tiene versión nueva desde el 26 de noviembre de 2026. Verifica que el curso la use.

## Cursos de detección de señales comparados

| Curso | Qué te sirve para señales | Idioma y duración | Inscribirte |
|---|---|---|---|
| [Drug Development and Pharmacoepidemiology](/curso-de-especializacion-drug-development-and-pharmacoepidemiology), Johns Hopkins | El programa completo, de cuatro cursos. Incluye los dos siguientes y uno de farmacovigilancia | Inglés, 4 semanas a 10 horas | [Ver en Coursera](https://imp.i384100.net/L0rdvM) |
| [Drug Utilization](/curso-de-drug-utilization-trends-determinants-and-consequences), Johns Hopkins | Cuántas personas usan el medicamento. Sin eso no hay contexto | Inglés, 7 horas | [Ver en Coursera](https://imp.i384100.net/7Xx0Yy) |
| [Real-World Evidence](/curso-de-comparative-effectiveness-and-real-world-evidence), Johns Hopkins | Estudios para confirmar o descartar una señal | Inglés, 6 horas | [Ver en Coursera](https://imp.i384100.net/m4byQX) |
| Pharmacovigilance Research & Drug Safety Monitoring | Farmacovigilancia, según su título | Confírmalo en la página | [Ver en Udemy](https://trk.udemy.com/vDm1Ly) |

Si vas a tomar el programa de Johns Hopkins, no compres aparte los cursos sueltos.

El Uppsala Monitoring Centre, que trabaja con la OMS, tiene cursos a tu ritmo que incluyen detección y evaluación de señales [1]. Revisa los requisitos: dan prioridad a los centros nacionales.

**¿Y en Edvanta?** No tenemos un curso exclusivo de señales. Para quien decide si un caso es creíble, sirve estudiar la farmacología del producto: [Cardiovascular](/curso-de-farmacologia-cardiovascular) o [Psicofarmacología](/curso-de-psicofarmacologia), 20 horas cada uno, COP 100.000 en los primeros siete días y COP 143.000 después. Para el trabajo dentro de un laboratorio, [Aseguramiento de la Calidad Farmacéutica](/curso-de-aseguramiento-de-la-calidad-farmaceutica) dedica una unidad a la relación entre calidad y farmacovigilancia. En todos es gratis la primera unidad y el certificado, de educación informal, está incluido.

## Qué exige la norma

En Colombia, la Resolución 2024015321 define la señal como información sobre una posible relación causal desconocida o mal documentada, y aclara que suele necesitar más de un reporte. Los titulares deben diseñar una metodología que consolide los eventos y genere estadísticas para detectarlas, tanto en síntesis química como en biológicos. También deben buscar en la literatura de forma continua [2].

En la Unión Europea, la referencia es el módulo IX de las buenas prácticas de farmacovigilancia. Su segunda revisión rige desde el 26 de noviembre de 2026 y recoge cambios en las reglas para las empresas [3]. El proceso, en preguntas:

| Etapa | Pregunta |
|---|---|
| Detección | ¿Hay algo distinto a lo esperado? |
| Validación | ¿Los datos justifican seguir? |
| Priorización | ¿Qué tan grave es y a cuántas personas afecta? |
| Evaluación | ¿Qué dice toda la evidencia? |
| Recomendación | ¿Se cambia el inserto, se comunica o se sigue vigilando? |

Si una señal se descarta, también se deja escrito por qué.

## Ejemplo completo: 12 reportes de hiponatremia

Datos ficticios. En una base hay 400 reportes del medicamento X y 60.000 de todos los demás.

| | Hiponatremia | Otros eventos | Total |
|---|---|---|---|
| Medicamento X | 12 | 388 | 400 |
| Los demás | 600 | 59.400 | 60.000 |

### Paso 1: calcula la desproporción

- Con X: 12 de 400 es 3 %.
- Con los demás: 600 de 60.000 es 1 %.
- **PRR** (razón proporcional de reporte) = 3 ÷ 1 = **3,0**, con intervalo de confianza de 95 % de 1,7 a 5,3.
- **ROR** (razón de probabilidades de reporte) = (12 × 59.400) ÷ (388 × 600) = **3,1**.

El intervalo completo está por encima de 1. Muchos equipos dirían «hay señal» y saltarían a escribir el informe.

### Paso 2: limpia los datos

Al abrir los 12 casos encuentras que cinco son duplicados: el mismo paciente reportado por el hospital, la aseguradora y la familia. Quedan 7 de 395.

- PRR nuevo = 1,77 ÷ 1 = **1,8**, con intervalo de 0,8 a 3,7.

Ahora el intervalo incluye el 1. La desproporción ya no es clara. La guía europea pide justamente contar los casos **después de excluir duplicados** [3].

### Paso 3: lee los siete casos

La misma guía sugiere buscar cuántos apoyan la relación: tiempo compatible, mejoría al suspender y ausencia de otra causa probable [3].

| Caso | Tiempo compatible | Mejoró al suspender | Otra causa posible |
|---|---|---|---|
| 1 | Sí, 6 días | Sí | No |
| 2 | Sí, 9 días | Sí | No |
| 3 | Sí, 5 días | Sí | Diurético tiazídico |
| 4 | Sí, 12 días | Sin dato | Diurético tiazídico |
| 5 | No, 14 meses | Sin dato | Neumonía |
| 6 | Sin dato | Sin dato | Sin dato |
| 7 | Sí, 8 días | Sin dato | Antidepresivo |

### Paso 4: decide

¿Se descarta? No tan rápido. Los casos 1 y 2 son limpios y se parecen: pocos días, mejoría y sin otra causa. Una conclusión razonable sería: «**Señal en validación.** La estadística no la sostiene por sí sola, pero hay dos casos bien documentados. Se piden los datos faltantes de los casos 4, 6 y 7, se revisa la literatura y se vuelve a evaluar en 30 días».

Eso es gestionar señales: ni alarmar con un número ni archivar porque el número bajó.

## Cinco límites que debes saber explicar

1. **No es riesgo.** Un PRR de 3 no significa que el medicamento triplique el riesgo. Dice que ese evento se reporta el triple, en proporción.
2. **No hay denominador.** Los reportes no dicen cuántas personas toman el producto.
3. **La noticia mueve los reportes.** Una alerta en redes puede inflar los casos en una semana.
4. **Un umbral bajo ahoga al equipo.** Si todo es señal, nadie revisa bien ninguna. La guía europea advierte que umbrales muy bajos producen cantidades inmanejables [4].
5. **Ningún método gana siempre.** Una comparación con datos simulados no encontró uno superior y recomienda usar varios [5].

Hay artículos científicos que caen en el primer error y usan estos análisis para hablar de causa o de incidencia [6]. Para distinguirlos existe la lista READUS-PV, de 14 puntos, sobre qué debe informar un estudio de este tipo [7].

## Plan de un mes

- **Semana 1.** Repite el ejemplo en Excel. Cambia los 12 casos por 4 y por 40 y mira el intervalo. Si las fórmulas te cuestan, usa la guía de [Excel para profesionales de la salud](/articulos/cursos-de-excel-para-profesionales-de-la-salud).
- **Semana 2.** Lee la primera parte del módulo IX y resume las etapas en una página.
- **Semana 3.** Toma un artículo de desproporcionalidad y revísalo con READUS-PV.
- **Semana 4.** Escribe un informe de validación con los siete casos.

Para el panorama de la carrera, los plazos y otros cursos, ve a [cursos de farmacovigilancia](/articulos/cursos-de-farmacovigilancia). Si lo tuyo es mejorar los casos que entran, sigue con [reporte de eventos adversos](/articulos/cursos-gratis-reporte-de-eventos-adversos).

> **Aviso de afiliados:** algunos enlaces de esta página son de afiliado; si te inscribes a través de ellos, Edvanta puede recibir una comisión sin costo adicional para ti. Edvanta no administra los cursos de Coursera ni de Udemy. Confirma precio y certificado en cada plataforma.

## Preguntas frecuentes

### ¿Qué es una señal en farmacovigilancia?

Es información que sugiere una relación nueva, o un aspecto nuevo de una conocida, entre un medicamento y un evento, y que merece revisarse.

### ¿Cómo se calcula el PRR?

Divides la proporción de reportes de ese evento con el medicamento entre la proporción del mismo evento con todos los demás.

### ¿Un PRR mayor que 2 confirma una señal?

No. Es un umbral de tamizaje que algunos equipos usan. Hay que mirar el número de casos, el intervalo, los duplicados y la clínica.

### ¿Quién trabaja en detección de señales?

Químicos farmacéuticos, médicos y epidemiólogos. Ayuda manejar inglés, estadística básica y farmacología.

### ¿Hay cursos gratis de detección de señales?

El Uppsala Monitoring Centre publica cursos a tu ritmo, con prioridad para centros nacionales. En Edvanta es gratis la primera unidad de cada curso, no el curso completo.

## Siguiente paso

Si te faltó soltura para juzgar los siete casos, lo que necesitas es farmacología, no más estadística. Empieza gratis la primera unidad de [Farmacología Cardiovascular](/curso-de-farmacologia-cardiovascular); el curso completo cuesta COP 100.000 en los primeros siete días e incluye certificado.

## Referencias

1. Uppsala Monitoring Centre. Self-paced online courses [Internet]. Uppsala: UMC; [citado 31 dic 2026]. Disponible en: [who-umc.org](https://who-umc.org/pharmacovigilance-courses/self-paced-online-courses/)
2. Colombia. Instituto Nacional de Vigilancia de Medicamentos y Alimentos (INVIMA). Resolución 2024015321 de 2024, por la cual se establece el reglamento relativo al contenido y periodicidad de los reportes de eventos adversos y los programas de farmacovigilancia para titulares de registro sanitario y fabricantes [Internet]. Diario Oficial 52.731; 18 abr 2024 [citado 31 dic 2026]. Disponible en: [normograma.invima.gov.co](https://normograma.invima.gov.co/normograma/compilacion/docs/resolucion_invima_15321_2024.htm)
3. European Medicines Agency; Heads of Medicines Agencies. Guideline on good pharmacovigilance practices (GVP). Module IX: signal management (Rev 2) [Internet]. Ámsterdam: EMA; 23 nov 2026 [citado 31 dic 2026]. Disponible en: [ema.europa.eu](https://www.ema.europa.eu/en/documents/scientific-guideline/guideline-good-pharmacovigilance-practices-gvp-module-ix-signal-management-rev-2_en.pdf)
4. European Medicines Agency; Heads of Medicines Agencies. Guideline on good pharmacovigilance practices (GVP). Module IX addendum I: methodological aspects of signal detection from spontaneous reports of suspected adverse reactions [Internet]. Ámsterdam: EMA; 2017 [citado 31 dic 2026]. Disponible en: [ema.europa.eu](https://www.ema.europa.eu/en/documents/scientific-guideline/guideline-good-pharmacovigilance-practices-gvp-module-ix-addendum-i-methodological-aspects-signal-detection-spontaneous-reports-suspected-adverse-reactions_en.pdf)
5. Park G, Jung H, Heo SJ, Jung I. Comparison of Data Mining Methods for the Signal Detection of Adverse Drug Events with a Hierarchical Structure in Postmarketing Surveillance. Life (Basel). 2020;10(8). doi: [10.3390/life10080138](https://doi.org/10.3390/life10080138). PMID: [32764444](https://pubmed.ncbi.nlm.nih.gov/32764444/).
6. Cutroneo PM, Sartori D, Tuccori M, Crisafulli S, Battini V, Carnovale C, et al. Conducting and interpreting disproportionality analyses derived from spontaneous reporting systems. Front Drug Saf Regul. 2023;3:1323057. doi: [10.3389/fdsfr.2023.1323057](https://doi.org/10.3389/fdsfr.2023.1323057). PMID: [40980108](https://pubmed.ncbi.nlm.nih.gov/40980108/).
7. Fusaroli M, Salvo F, Begaud B, AlShammari TM, Bate A, Battini V, et al. The REporting of A Disproportionality Analysis for DrUg Safety Signal Detection Using Individual Case Safety Reports in PharmacoVigilance (READUS-PV): Explanation and Elaboration. Drug Saf. 2024;47(6):585-599. doi: [10.1007/s40264-024-01423-7](https://doi.org/10.1007/s40264-024-01423-7). PMID: [38713347](https://pubmed.ncbi.nlm.nih.gov/38713347/).
