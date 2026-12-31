# Cursos de integridad de datos farmacéutica: ALCOA+ y sistemas computarizados

Un curso de integridad de datos te prepara para dos momentos: registrar tu trabajo sin dejar dudas y responder cuando un auditor pide ver el dato original. Es una competencia básica para químicos farmacéuticos de laboratorio, producción y aseguramiento. Compara aquí los cursos y practica con un caso de cromatografía en el que el informe se ve perfecto, pero los datos no.

> **En resumen**
>
> - ALCOA+ dice cómo debe ser un dato: atribuible, legible, contemporáneo, original, exacto, completo, consistente, perdurable y disponible.
> - Un reporte impreso no reemplaza el archivo electrónico de un equipo que permite reprocesar.
> - Los errores más comunes son de costumbre: usuarios compartidos y repeticiones sin explicar.
> - Para empezar en español: Buenas Prácticas de Documentación Farmacéutica, de Edvanta, 20 horas, COP 120.000 en los primeros siete días.

## Cursos de integridad de datos comparados

| Curso | Te conviene si… | Precio | Ver |
|---|---|---|---|
| **Buenas Prácticas de Documentación Farmacéutica**, Edvanta | Llenas o revisas registros de lote, en papel o electrónicos. 20 horas | COP 120.000 los primeros 7 días; COP 171.000 después | [Ver el curso](/curso-de-buenas-practicas-de-documentacion-farmaceutica) |
| **Buenas Prácticas de Laboratorio (BPL)**, Edvanta | Trabajas en control de calidad. 20 horas | Igual | [Ver el curso](/curso-de-buenas-practicas-de-laboratorio-bpl) |
| **Validaciones y Calificaciones**, Edvanta | Calificas equipos o validas procesos | Igual | [Ver el curso](/curso-de-validaciones-y-calificaciones) |
| Document Control and Good Documentation Practices in GMP | Quieres leer sobre el tema en inglés | Lo fija la plataforma | [Ver la ficha](/curso-de-document-control-and-good-documentation-practices-in-gmp) |
| Computer System Validation (CSV): Introduction | Vas a validar software, según su título | Confírmalo en la página | [Ver en Udemy](https://trk.udemy.com/PznJLN) |
| Computer System Validation (CSV) as per GAMP 5 | Ya conoces lo básico, según su título | Confírmalo en la página | [Ver en Udemy](https://trk.udemy.com/k4ADn3) |

Los cursos de Edvanta tienen la primera unidad gratis e incluyen certificado verificable de educación informal.

**¿Cuál comprar primero?** El de Documentación, si tu trabajo pasa por registros: dedica una unidad a los registros de lote y la integridad de datos, y otra a los registros electrónicos. El de BPL, si tu día está entre cromatogramas y hojas de trabajo. Los de Udemy son otra especialidad, la validación de software; antes de pagar, lee la guía de [CSV y GAMP 5](/articulos/cursos-gratis-csv-gamp5).

## Qué exige la norma en Colombia

- **Laboratorio.** La Resolución 3619 de 2013 pide proteger los datos electrónicos contra accesos no autorizados, conservar evidencia de cualquier enmienda y hacer copias de seguridad que se puedan recuperar [1].
- **Planta.** El manual de BPM de la Resolución 1160 de 2016 pide restringir el acceso con contraseñas u otro medio, registrar cambios y borrados, y verificar de forma independiente la entrada de datos críticos [2].

Si la empresa exporta o recibe auditorías de otros países, también aparecen estas guías:

| Documento | Qué aporta |
|---|---|
| OMS, guía de integridad de datos (2021) | Principios ALCOA+ y gobierno de datos. Reemplazó la guía de 2016 [3] |
| FDA, preguntas y respuestas (2018) | Casos concretos de laboratorio [4] |
| Parte 11 del título 21, EE. UU. | Registros y firmas electrónicas [5] |
| Anexo 11 europeo (2011) | Sistemas computarizados. La Comisión Europea sometió a consulta una versión nueva [6,7] |

Si un curso cita como vigente la guía de la OMS de 2016, está atrasado.

## Caso resuelto: el informe perfecto

Datos ficticios. Un analista valora un lote. La especificación es de 95,0 a 105,0 %. El informe impreso dice **97,8 %, cumple**. Tú revisas los datos electrónicos y encuentras esto:

| Hora | Inyección | Usuario | Resultado | ¿Está en el informe? |
|---|---|---|---|---|
| 8:10 | «prueba_1» | lab01 | 93,9 % | No |
| 8:42 | «prueba_2» | lab01 | 94,2 % | No |
| 9:30 | Lote 2417 | lab01 | 94,6 % | No |
| 9:55 | Lote 2417, reintegrada | lab01 | 97,8 % | Sí |

Antes de seguir leyendo, escribe qué encontraste. ¿Un problema o varios?

**Son cuatro:**

1. **Muestra real disfrazada de prueba.** Las dos «pruebas» tienen un resultado de valoración. Usar muestras en inyecciones de prueba para lograr un resultado es una práctica que la FDA considera violatoria [4]. *Falla: completo.*
2. **Reintegración sin explicación.** Si se reprocesa un cromatograma, debe haber un procedimiento escrito y se conserva cada resultado para revisión [4]. *Falla: original y completo.*
3. **Usuario compartido.** «lab01» lo usa todo el turno. No se sabe quién hizo qué [4]. *Falla: atribuible.*
4. **Un posible resultado fuera de especificación sin investigar.** Tres valores, 93,9, 94,2 y 94,6 %, están por debajo de 95,0 %.

**¿Qué se hace?** No se libera el lote. Se conservan los archivos, se abre la investigación del resultado y una desviación aparte por el manejo de los datos. Y se amplía la mirada: ¿cuántos lotes más pasaron por ese equipo y ese usuario?

**Cómo redactar el hallazgo.** Mal: «El analista falsificó los datos». Bien: «La secuencia del equipo contiene tres inyecciones previas de la muestra que no se declararon en el informe, y una reintegración sin justificación». Lo primero acusa sin prueba. Lo segundo describe lo que cualquiera puede verificar.

## ¿Papel, electrónico o ambos?

Depende de cómo nace el dato:

- **Una balanza que imprime un tiquete.** El impreso puede ser el registro original.
- **Un espectro o un cromatograma.** Es un registro dinámico: se puede ampliar y reprocesar. La copia impresa no basta [4].

En las dos formas, el rastro de auditoría se revisa con la misma frecuencia que el dato. Si el dato se revisa antes de liberar el lote, su rastro también [4].

## Lista de revisión de quince minutos

Hazla mañana en un solo equipo:

1. ¿Cada persona entra con su propio usuario?
2. ¿Quien analiza puede borrar archivos o cambiar la hora? No debería.
3. ¿El rastro de auditoría está activo?
4. Toma un informe: ¿cuántas inyecciones hay en la secuencia y cuántas en el papel?
5. ¿Las hojas en blanco están numeradas y controladas?
6. ¿Alguien ha restaurado una copia de seguridad, o solo se hacen? El Anexo 11 pide comprobar que los datos se puedan restaurar [6].

La cuarta pregunta es la que más enseña.

¿Es un tema que se esté acabando? No parece. Un análisis de 1.766 cartas de advertencia de la FDA, de 2016 a 2023, no encontró una diferencia significativa entre antes y después de la pandemia, aunque los problemas de datos incompletos, no disponibles o que no perduran subieron año a año desde 2020 [8].

## Plan de tres semanas

- **Semana 1.** Lee la guía de preguntas y respuestas de la FDA. Es corta. Resume cinco respuestas en tus palabras.
- **Semana 2.** Haz la lista de quince minutos y escribe dos hallazgos como en el ejemplo.
- **Semana 3.** Propón una corrección y una forma de medir si funcionó. Te ayuda la guía de [CAPA y desviaciones](/articulos/cursos-gratis-capa-desviaciones).

Si usas inteligencia artificial en el laboratorio, el ebook [Claude para químicos farmacéuticos en control de calidad](/guia/claude-control-de-calidad-farmaceutica), de pago, muestra cómo apoyarte en ella para revisar registros. La decisión sigue siendo tuya.

> **Aviso de afiliados:** algunos enlaces de esta página son de afiliado; si te inscribes a través de ellos, Edvanta puede recibir una comisión sin costo adicional para ti. Edvanta no administra los cursos de Udemy. Confirma idioma, precio y certificado en su página.

## Preguntas frecuentes

### ¿Qué es la integridad de datos en la industria farmacéutica?

Es la seguridad de que un dato está completo, es coherente y es exacto desde que nace hasta que se elimina. Aplica a papel y a sistemas electrónicos.

### ¿Qué significa ALCOA+?

Son las iniciales en inglés de atribuible, legible, contemporáneo, original y exacto. El signo más agrega completo, consistente, perdurable y disponible.

### ¿Qué es un rastro de auditoría?

Un registro electrónico seguro, con fecha y hora, que permite reconstruir quién creó, cambió o borró un dato.

### ¿Repetir un análisis es una falta?

No, si el procedimiento lo permite y todo queda registrado. El problema es repetir hasta obtener el resultado deseado o esconder el primero.

### ¿Hay cursos gratis de integridad de datos?

Las guías de la FDA y la OMS se leen sin costo. En Edvanta es gratis la primera unidad; el curso completo, con certificado, es pago.

## Siguiente paso

Haz la pregunta cuatro de la lista con un informe de esta semana. Si no sabes qué escribir después, empieza la primera unidad gratis de [Buenas Prácticas de Documentación Farmacéutica](/curso-de-buenas-practicas-de-documentacion-farmaceutica). El curso completo dura 20 horas, cuesta COP 120.000 en los primeros siete días e incluye certificado.

## Referencias

1. Colombia. Ministerio de Salud y Protección Social. Resolución 3619 de 2013, por la cual se expide el Manual de Buenas Prácticas de Laboratorio de Control de Calidad de Productos Farmacéuticos y su guía de evaluación [Internet]. Bogotá: Minsalud; 2013 [citado 31 dic 2026]. Disponible en: [normograma.invima.gov.co](https://normograma.invima.gov.co/normograma/compilacion/docs/resolucion_minsaludps_3619_2013.htm)
2. Colombia. Ministerio de Salud y Protección Social. Resolución 1160 de 2016, por la cual se establecen los manuales de Buenas Prácticas de Manufactura y las guías de inspección de laboratorios o establecimientos de producción de medicamentos [Internet]. Diario Oficial 49.840; 10 abr 2016 [citado 31 dic 2026]. Disponible en: [normograma.invima.gov.co](https://normograma.invima.gov.co/normograma/compilacion/docs/resolucion_minsaludps_1160_2016.htm)
3. World Health Organization. Guideline on data integrity. En: WHO Expert Committee on Specifications for Pharmaceutical Preparations: fifty-fifth report. WHO Technical Report Series, No. 1033, Annex 4 [Internet]. Ginebra: WHO; 2021 [citado 31 dic 2026]. Disponible en: [cdn.who.int](https://cdn.who.int/media/docs/default-source/medicines/norms-and-standards/guidelines/inspections/trs1033-annex4-guideline-on-data-integrity.pdf)
4. U.S. Food and Drug Administration. Data integrity and compliance with drug CGMP: questions and answers. Guidance for industry [Internet]. Silver Spring: FDA; 2018 [citado 31 dic 2026]. Disponible en: [fda.gov](https://www.fda.gov/media/119267/download)
5. Legal Information Institute. 21 CFR part 11: electronic records; electronic signatures [Internet]. Ithaca: Cornell Law School [citado 31 dic 2026]. Disponible en: [law.cornell.edu](https://www.law.cornell.edu/cfr/text/21/part-11)
6. Comisión Europea. EudraLex, volumen 4, anexo 11: computerised systems [Internet]. Bruselas: Comisión Europea; 2011 [citado 31 dic 2026]. Disponible en: [health.ec.europa.eu](https://health.ec.europa.eu/system/files/2016-11/annex11_01-2011_en_0.pdf)
7. Comisión Europea. Stakeholders' consultation on EudraLex volume 4, good manufacturing practice guidelines: chapter 4, annex 11 and new annex 22 [Internet]. Bruselas: Comisión Europea; 2025 [citado 31 dic 2026]. Disponible en: [health.ec.europa.eu](https://health.ec.europa.eu/consultations/stakeholders-consultation-eudralex-volume-4-good-manufacturing-practice-guidelines-chapter-4-annex_en)
8. Park Y, Kwon K. Trends in FDA Data Integrity Enforcement Before and After the COVID-19 Pandemic: An Analysis of 1766 Warning Letters (2016-2023). Ther Innov Regul Sci. 2026;60(1):190-198. doi: [10.1007/s43441-025-00870-3](https://doi.org/10.1007/s43441-025-00870-3). PMID: [41071512](https://pubmed.ncbi.nlm.nih.gov/41071512/).
