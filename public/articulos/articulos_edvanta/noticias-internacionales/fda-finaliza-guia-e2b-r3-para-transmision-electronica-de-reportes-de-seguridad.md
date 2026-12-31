El estándar E2B(R3) es obligatorio para enviar electrónicamente a la FDA los reportes individuales de seguridad poscomercialización desde el 1 de octubre de 2026 [1]. La regla se aplica a los envíos entre bases de datos por la pasarela ESG NextGen. Para los estudios clínicos con IND ya era exigible desde el 1 de abril.

> **En resumen**
> - Un ICSR es el reporte de una sospecha de reacción adversa en una persona; E2B(R3) es el formato en que viaja.
> - La FDA dejó de recibir archivos E2B(R2) por esa vía después del 30 de septiembre de 2026 [1].
> - Quien no tiene conexión E2B puede digitar el caso en un portal web, el SRP [1].
> - En Colombia rige otra norma: 15 días calendario para los eventos serios y 90 para los no serios [2].

## ¿Qué cambió en octubre de 2026?

La noticia circuló como «la FDA finalizó la guía E2B(R3)». La página de la guía sí se actualizó el 1 de octubre [3], pero lo decisivo ese día fue otra cosa: entró en vigor la fecha límite.

La FDA la había anunciado el 6 de abril de 2026, cuando amplió seis meses el plazo que recomendaba antes [1]. El calendario completo queda así:

| Desde | Qué ocurre |
|---|---|
| 16 de enero de 2024 | La FDA empieza a aceptar ICSR poscomercialización en E2B(R3) |
| 1 de abril de 2024 | Empieza a aceptar en E2B(R3) los reportes de seguridad de estudios con IND |
| 1 de abril de 2026 | E2B(R3) es obligatorio para los reportes de IND comerciales enviados por ESG NextGen |
| 30 de septiembre de 2026 | Último día para enviar en E2B(R2) |
| 1 de octubre de 2026 | E2B(R3) es obligatorio para todos los ICSR poscomercialización enviados por ESG NextGen |

Todas las fechas provienen de la página de envíos electrónicos de la agencia [1]. El sistema receptor también cambió de nombre: el antiguo FAERS pasó a llamarse AEMS.

## ¿Qué documentos necesita un equipo de farmacovigilancia?

La página de la guía reúne varias piezas que cumplen funciones distintas [3]:

1. **Guía de implementación del ICH.** Define los elementos de datos y la especificación del mensaje.
2. **Apéndice de compatibilidad.** Contiene las reglas para convertir mensajes entre R2 y R3.
3. **Guía regional de la FDA**, con fecha de agosto de 2024. Agrega la terminología controlada y los elementos propios de AEMS, que no están en el documento del ICH.
4. **Esquemas XML, ejemplos y hojas de conversión** para el equipo de sistemas.
5. **Nota sobre la alineación con ICH E2D(R1).**

Este último punto trae trabajo adicional. El 6 de marzo de 2026 la FDA publicó la guía E2D(R1) sobre manejo de casos posaprobación. AEMS ya acepta tres valores nuevos en el elemento C.5.4, que indica el tipo de estudio donde se observó la reacción: programa de apoyo a pacientes, programa de investigación de mercados y sistema organizado de recolección con datos de una plataforma digital [1].

### ¿Quién no tiene que hacer nada?

Las empresas que reportan manualmente por el Safety Reporting Portal (SRP). La FDA lo dice de forma expresa. Eso sí, no se pueden mezclar canales: quien ya envía por la pasarela no puede usar el SRP para los ICSR [1].

## ¿Qué exige Colombia para reportar eventos adversos?

La Resolución 2024015321 del INVIMA fija los plazos para titulares de registro sanitario y fabricantes [2]:

| Tipo de caso | Primer reporte | Información de seguimiento |
|---|---|---|
| Serio, o fallo terapéutico con desenlace serio | 15 días calendario | 15 días calendario |
| No serio, o fallo terapéutico sin desenlace serio | 90 días calendario | 30 días calendario |

El plazo del primer reporte se cuenta desde el día siguiente al conocimiento del evento [2]. El canal es eReporting Industria, una plataforma administrada por el Centro de Monitoreo de Uppsala que admite digitación manual o archivo **XML** [2]. Allí el estándar deja de ser un asunto lejano: una base de datos de seguridad que genera buenos XML reduce la doble digitación.

Explicamos la norma completa en [farmacovigilancia industrial en Colombia](/articulos/farmacovigilancia-industrial-resolucion-invima-2024015321).

## ¿Cómo revisar si tu empresa está al día?

Estas preguntas sirven para una autoinspección o para prepararse ante la casa matriz:

- **¿Quién envía a la FDA?** Si lo hace un tercero, el contrato debería decir qué versión usa y desde cuándo.
- **¿Se transmitió algún caso en R2 después del 30 de septiembre?** Busca los acuses de recibo y los rechazos.
- **¿La base de datos admite los valores nuevos de C.5.4?** Los casos que llegan por programas de apoyo a pacientes son los primeros candidatos.
- **¿Se probó la conversión de casos antiguos?** Un seguimiento de un caso inicial en R2 necesita conservar su identificación.
- **¿Hay evidencia?** Guarda el plan de validación, las pruebas y los registros de capacitación.

Un ejemplo ficticio ayuda. Una empresa colombiana recibe un caso serio de un paciente en Bogotá, con un producto que también se vende en Estados Unidos. El caso se evalúa una sola vez, pero puede tener dos destinos: el INVIMA, en el plazo local, y la FDA, según las obligaciones del titular allá. Con los datos bien estructurados desde el ingreso, no se reescribe la historia dos veces.

## ¿Qué debe saber un químico farmacéutico que quiere trabajar en esto?

No necesita programar en XML. Necesita reconocer los elementos mínimos de un caso, codificar con criterio, evaluar seriedad y expectativa, y documentar cada decisión. La base regulatoria colombiana se trabaja en el [curso de asuntos regulatorios sanitarios ante el INVIMA](/curso-de-asuntos-regulatorios-sanitarios-ante-invima). Los registros y la trazabilidad se ven en el [curso de buenas prácticas de documentación](/curso-de-buenas-practicas-de-documentacion-farmaceutica). Para comparar opciones específicas, consulta la guía de [cursos de farmacovigilancia](/articulos/cursos-de-farmacovigilancia).

## Preguntas frecuentes

### ¿E2B(R3) es obligatorio en Colombia?

La Resolución 2024015321 no lo exige con ese nombre. Permite el reporte manual o en XML por eReporting Industria, un sistema que cumple estándares del ICH [2].

### ¿Qué pasa si una empresa envía un archivo E2B(R2) a la FDA hoy?

La FDA indicó que lo aceptaría solo hasta el 30 de septiembre de 2026 [1]. Ante un rechazo, corresponde transmitir el caso en la versión vigente y documentar la causa. Las dudas técnicas se dirigen a aemsesub@fda.hhs.gov [3].

### ¿Un reporte por el portal SRP también debe ir en E2B(R3)?

No. En el SRP los datos se digitan en un formulario web. Es la alternativa para responsables sin capacidad E2B [1].

### ¿Cuál es la diferencia entre ICSR y reporte periódico?

El ICSR describe un caso. El reporte periódico analiza el conjunto de la información de seguridad en un intervalo. En la FDA, la parte descriptiva del periódico se envía en formato eCTD y los casos no expeditos, como ICSR [1].

### ¿El estándar cambia los criterios para decidir si un evento es serio?

No. E2B(R3) define cómo se transmite la información. La seriedad se sigue definiendo por el desenlace: muerte, amenaza para la vida, hospitalización, incapacidad, anomalía congénita u otra condición médicamente importante [4].

*Nota editorial: redactado por el equipo de Edvanta con apoyo de herramientas de inteligencia artificial y verificado contra la fuente oficial. Es información educativa: no reemplaza la asesoría regulatoria profesional.*

## Contenido relacionado

- [Farmacovigilancia industrial en Colombia: la Resolución INVIMA 2024015321](/articulos/farmacovigilancia-industrial-resolucion-invima-2024015321)
- [Farmacovigilancia: reporte de reacciones adversas paso a paso](/articulos/farmacovigilancia-reporte-ram-paso-a-paso)
- [Curso externo de farmacovigilancia práctica: ICSR](/curso-de-pharmacovigilance-practical-icsr)

## Referencias

1. U.S. Food and Drug Administration (FDA). FDA Adverse Event Monitoring System (AEMS) electronic submissions [Internet]. Silver Spring (MD): FDA; 2026 [citado 31 dic 2026]. Disponible en: [fda.gov](https://www.fda.gov/drugs/fda-adverse-event-monitoring-system-aems/fda-adverse-event-monitoring-system-aems-electronic-submissions)
2. Colombia. Instituto Nacional de Vigilancia de Medicamentos y Alimentos (INVIMA). Resolución 2024015321 de 2024, sobre el programa de farmacovigilancia de los titulares de registros sanitarios, laboratorios farmacéuticos y establecimientos fabricantes [Internet]. Bogotá: INVIMA; 2024 [citado 31 dic 2026]. Disponible en: [normograma.invima.gov.co](https://normograma.invima.gov.co/normograma/compilacion/docs/resolucion_invima_15321_2024.htm)
3. U.S. Food and Drug Administration (FDA). E2B(R3) electronic transmission of individual case safety reports implementation guide: data elements and message specification [Internet]. Silver Spring (MD): FDA; 2026 [citado 31 dic 2026]. Disponible en: [fda.gov](https://www.fda.gov/regulatory-information/search-fda-guidance-documents/e2br3-electronic-transmission-individual-case-safety-reports-implementation-guide-data-elements-and)
4. International Council for Harmonisation of Technical Requirements for Pharmaceuticals for Human Use (ICH). E2A: clinical safety data management: definitions and standards for expedited reporting [Internet]. Ginebra: ICH; 27 oct 1994 [citado 31 dic 2026]. Disponible en: [database.ich.org](https://database.ich.org/sites/default/files/E2A_Guideline.pdf)
