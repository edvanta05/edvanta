# Cursos de estudios de estabilidad de medicamentos: guía para Colombia

Un curso de estudios de estabilidad debe llevarte hasta el final: diseñar el protocolo, leer los resultados y defender una vida útil ante el INVIMA. Lo necesita el químico farmacéutico de desarrollo, de control de calidad y de asuntos regulatorios. Aquí comparas opciones, revisas la Resolución 3157 de 2018 con su cambio de 2025 y calculas una vida útil.

> **En resumen**
>
> - Colombia es zona climática IVb: el estudio de largo plazo se hace a 30 °C ± 2 °C y 75 % ± 5 % de humedad.
> - La Resolución 525 de 2025 cambió parte de la guía de 2018. Un temario anterior puede estar desactualizado.
> - ICH aprobó en noviembre de 2026 una guía única, Q1, que reemplaza a la serie Q1A a Q1E.
> - Curso recomendado en español: Estudios de Estabilidad para el Registro de Medicamentos, de Edvanta, 20 horas, COP 100.000 en los primeros siete días.

## Cursos de estabilidad de medicamentos comparados

| Curso | Te conviene si… | Precio | Ver |
|---|---|---|---|
| **Estudios de Estabilidad para el Registro de Medicamentos**, Edvanta | Vas a diseñar, revisar o radicar estudios en Colombia. 5 unidades, 33 clases, 20 horas | COP 100.000 los primeros 7 días; COP 143.000 después | [Ver el curso](/curso-de-estudios-de-estabilidad-de-medicamentos) |
| **Validación de Métodos Analíticos**, Edvanta | Tu problema es el método, no el protocolo. 20 horas | COP 120.000; COP 171.000 después | [Ver el curso](/curso-de-validacion-de-metodos-analiticos) |
| **Registro Sanitario ante el INVIMA**, Edvanta | Armas el expediente completo. 24 horas | COP 120.000; COP 171.000 después | [Ver el curso](/curso-de-registro-sanitario-de-medicamentos-ante-el-invima) |
| **Renovación de Registros Sanitarios**, Edvanta | Mantienes productos ya aprobados. 20 horas | COP 100.000; COP 143.000 después | [Ver el curso](/curso-de-renovacion-de-registros-sanitarios-de-medicamentos) |
| Statistical Evaluation of Stability Studies in Pharmaceuticals | Buscas más estadística, según su título | Confírmalo en la página | [Ver en Udemy](https://trk.udemy.com/7XKRAd) |

En los de Edvanta la primera unidad es gratis y el certificado de educación informal está incluido.

**¿Cuál comprar primero?** El de Estabilidad, si trabajas en Colombia: cubre zonas climáticas, protocolo, estadística y requerimientos del INVIMA. Agrega el de métodos si en tu laboratorio no saben demostrar que el método separa el activo de sus impurezas.

## Resolución 3157 de 2018 y su cambio de 2025

| Norma | Para qué |
|---|---|
| Resolución 3157 de 2018 | Guía de estabilidad para medicamentos de síntesis química. Surte efectos desde el 1 de abril de 2024 [1] |
| **Resolución 525 de 2025** | Cambió las condiciones de almacenamiento y el caso general de esa guía [2] |
| Resolución 3690 de 2016 | Guía para medicamentos biológicos [3] |

### Qué cambió en 2025

- **Los tiempos mínimos.** La regla general sigue en 12 meses de datos de largo plazo al radicar, o 6 si el principio activo es estable y no hubo cambios significativos. Se agregó una excepción de 3 meses, solo para el traslado de una planta con los mismos procesos y equipos, bajo ciertas condiciones [2].
- **El cambio significativo.** El texto de 2018 explicaba que, con una especificación de 95 a 105 %, una caída de 2,5 % ya contaba [1]. El texto de 2025 habla de 5 % o más, sin esa explicación [2].
- **Quién actualiza la guía.** Ahora le corresponde al INVIMA, con visto bueno del Ministerio [2].

**Un consejo práctico:** abre las dos resoluciones. La página de la 3157 que consultamos en el normograma todavía mostraba el texto anterior de ese numeral.

### Las condiciones que debes recordar

| Estudio | Condición | Datos mínimos al radicar |
|---|---|---|
| Largo plazo (natural) | 30 °C ± 2 °C y 75 % ± 5 % de humedad | 12 meses, con las excepciones anteriores |
| Acelerado | 40 °C ± 2 °C y 75 % ± 5 % de humedad | 6 meses, con las excepciones anteriores |

Es el caso general, para una tableta o una cápsula en su empaque habitual, por ejemplo [2]. Los productos de nevera o de congelador tienen condiciones propias. La norma pide al menos tres lotes, o dos si se sabe que el principio activo es estable, y muestras cada tres meses el primer año, cada seis el segundo y luego una vez al año [1].

Un estudio hecho solo a 25 °C y 60 % de humedad no cumple esa condición, aunque lo haya aceptado otra autoridad.

## Caso resuelto: ¿24 o 18 meses?

Datos ficticios. Una tableta tiene especificación de 95,0 a 105,0 %. Estos son los resultados a 30 °C y 75 %:

| Mes | 0 | 3 | 6 | 9 | 12 |
|---|---|---|---|---|---|
| Valoración (%) | 100,1 | 99,2 | 98,6 | 97,6 | 97,1 |

Mercadeo quiere 24 meses en la caja. ¿Se puede?

**Paso 1. Traza la recta.** En Excel, con PENDIENTE e INTERSECCION.EJE, obtienes: valoración = 100,04 − 0,253 × mes. Pierde un cuarto de punto cada mes.

**Paso 2. Calcula cuándo cruza el límite.** (100,04 − 95,0) ÷ 0,253 = **19,9 meses**. A los 24 meses la recta da 93,96 %. Los 24 quedan descartados.

**Paso 3. Cuenta la incertidumbre.** Diecinueve tampoco es la respuesta. Con cinco datos, la recta podría ser un poco más inclinada. Se calcula el límite inferior de confianza de 95 % y se busca dónde ese límite cruza 95,0: **18,2 meses**.

**Paso 4. Decide.** La vida útil que estos datos permiten defender es de **18 meses**, y solo si además:

- el estudio acelerado no mostró cambio significativo; si lo hubo, no se extrapola [2];
- las impurezas y la disolución también cumplen, porque manda el atributo que falle primero;
- los otros lotes se comportan igual.

**Paso 5. Escríbelo.** «Se propone una vida útil de 18 meses a 30 °C. El límite inferior de confianza de 95 % para la valoración cruza la especificación a los 18,2 meses. El estudio continuará hasta cubrir la vida útil y los resultados se enviarán a la autoridad». Ese compromiso de entregar los datos hasta el final también está en la norma [2].

## Qué cambia con la guía ICH Q1 nueva

ICH reunió en un solo documento las guías Q1A a Q1E. Trata sustancias y productos, incluidos los biológicos, y dedica un anexo a los modelos de estabilidad [4]. Que ICH la apruebe no cambia por sí solo la norma colombiana: para radicar aquí, usa la resolución vigente y sigue los avisos del INVIMA.

Entre esos modelos están los que predicen la degradación con pruebas cortas a varias temperaturas y humedades. Un protocolo de este tipo puede durar dos semanas [5]. Sirven para decidir en desarrollo, por ejemplo entre dos envases; no reemplazan los 12 meses que se piden en Colombia.

## Cinco errores que terminan en requerimiento

1. Condiciones de zona II en lugar de IVb.
2. Envase del estudio distinto al comercial.
3. Método que no separa los productos de degradación.
4. Vida útil sin cálculo que la respalde.
5. Un punto fuera de especificación sin investigar.

Si ya te llegó uno, mira cómo responder en la guía del [expediente CTD](/articulos/cursos-gratis-expediente-ctd). Y si vas a cambiar fabricante, envase o fórmula, revisa el curso de [Modificaciones al Registro Sanitario](/curso-de-modificaciones-al-registro-sanitario-de-medicamentos), porque muchos cambios piden datos nuevos.

> **Aviso de afiliados:** algunos enlaces de esta página son de afiliado; si te inscribes a través de ellos, Edvanta puede recibir una comisión sin costo adicional para ti. Edvanta no administra los cursos de Udemy. Confirma idioma, precio y certificado en su página.

## Preguntas frecuentes

### ¿Qué zona climática corresponde a Colombia?

La IVb, cálida y muy húmeda: 30 °C y 75 % de humedad relativa en el estudio de largo plazo.

### ¿Cuántos meses de estabilidad pide el INVIMA para un registro?

Como regla, 12 de largo plazo y 6 de acelerado. Pueden ser 6 de largo plazo si el principio activo es estable y no hubo cambios significativos.

### ¿El estudio acelerado basta para asignar la vida útil?

No. Ayuda a anticipar cambios, pero el estudio de largo plazo es el que la sostiene.

### ¿Los biológicos siguen la misma guía?

No. Tienen la suya, la Resolución 3690 de 2016.

### ¿Hay un curso de estabilidad gratis?

En Edvanta puedes ver gratis la primera unidad. El curso completo, con certificado, cuesta COP 100.000 en los primeros siete días.

## Siguiente paso

Copia los cinco datos del caso en Excel y llega tú a los 19,9 meses. Si quieres aprender a calcular el 18,2 y a defenderlo, empieza la primera unidad gratis de [Estudios de Estabilidad para el Registro de Medicamentos](/curso-de-estudios-de-estabilidad-de-medicamentos): la unidad 4 trata de evaluación estadística y vida útil.

## Referencias

1. Colombia. Ministerio de Salud y Protección Social. Resolución 3157 de 2018, por la cual se expide la Guía para el desarrollo y presentación de los estudios de estabilidad de medicamentos de síntesis química [Internet]. Bogotá: Minsalud; 26 jul 2018 [citado 31 dic 2026]. Disponible en: [normograma.invima.gov.co](https://normograma.invima.gov.co/normograma/compilacion/docs/resolucion_minsaludps_3157_2018.htm)
2. Colombia. Ministerio de Salud y Protección Social. Resolución 0525 de 2025, por la cual se modifican los numerales 3.8 y 3.8.1 del Anexo Técnico de la Resolución 3157 de 2018 [Internet]. Bogotá: Minsalud; 28 mar 2025 [citado 31 dic 2026]. Disponible en: [normograma.invima.gov.co](https://normograma.invima.gov.co/normograma/compilacion/docs/resolucion_minsaludps_0525_2025.htm)
3. Colombia. Ministerio de Salud y Protección Social. Resolución 3690 de 2016, por la cual se expide la Guía de Estabilidad de Medicamentos Biológicos [Internet]. Bogotá: Minsalud; 2016 [citado 31 dic 2026]. Disponible en: [normograma.invima.gov.co](https://normograma.invima.gov.co/compilacion/docs/resolucion_minsaludps_3690_2016.htm)
4. International Council for Harmonisation. ICH Q1: stability testing of drug substances and drug products. Final guideline, step 4 [Internet]. Ginebra: ICH; 17 nov 2026 [citado 31 dic 2026]. Disponible en: [ich.org](https://ich.org/wp-content/uploads/2026/11/ICH_Q1_Step4_FinalGuideline_2026_1222.pdf)
5. Waterman KC. The application of the Accelerated Stability Assessment Program (ASAP) to quality by design (QbD) for drug product stability. AAPS PharmSciTech. 2011;12(3):932-7. doi: [10.1208/s12249-011-9657-3](https://doi.org/10.1208/s12249-011-9657-3). PMID: [21748541](https://pubmed.ncbi.nlm.nih.gov/21748541/).
