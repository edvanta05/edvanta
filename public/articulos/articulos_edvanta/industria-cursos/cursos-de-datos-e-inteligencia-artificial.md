# Cursos de datos e inteligencia artificial para químicos farmacéuticos: online y con certificado

El primer curso de análisis de datos que le conviene a un químico farmacéutico es el de Excel, y después Power BI. Programar puede esperar. La inteligencia artificial ayuda desde el primer día, siempre que sepas comprobar lo que responde. Aquí comparas ocho certificados y resuelves un ejercicio donde todos los lotes cumplen y aun así hay un problema.

> **En resumen**
>
> - Orden recomendado: Excel, Power BI, SQL y Python. Detente cuando resuelvas tu problema.
> - De los ocho programas de Coursera, seis se enseñan en inglés. Los dos de Excel tienen doblaje automático al español.
> - Nunca pongas datos de pacientes ni confidenciales en una herramienta de inteligencia artificial sin autorización.
> - Para practicar cálculos farmacéuticos con respuestas verificadas hay un ebook de Edvanta de COP 34.900.

## Cursos de análisis de datos comparados

| Programa | Para quién | Idioma y duración | Inscribirte |
|---|---|---|---|
| [Excel Skills for Data Analytics](/curso-de-especializacion-en-excel-data-analytics-and-visualization), Macquarie | **Empieza aquí** si ya usas fórmulas | Inglés, con doblaje por IA al español. 4 semanas | [Ver en Coursera](https://imp.i384100.net/4aKnkn) |
| [Especialización en Excel](/curso-de-especializacion-en-excel), Macquarie | Empiezas desde cero | Inglés, con doblaje por IA al español. 3 meses | [Ver en Coursera](https://imp.i384100.net/B5AdWy) |
| [Microsoft Power BI Data Analyst](/curso-de-certificado-profesional-de-microsoft-power-bi-data-analyst) | Harás tableros para tu área | Inglés, 5 meses | [Ver en Coursera](https://imp.i384100.net/zzqmQr) |
| [Google Data Analytics](/curso-de-certificado-profesional-de-google-data-analytics) | Quieres una base general | Inglés, 6 meses | [Ver en Coursera](https://imp.i384100.net/VOVDrO) |
| [IBM Data Analyst](/curso-de-certificado-profesional-de-ibm-data-analyst) | Buscas un programa largo, de 11 cursos | Inglés, 4 meses | [Ver en Coursera](https://imp.i384100.net/NGPydV) |
| [Google Business Intelligence](/curso-de-certificado-profesional-de-google-business-intelligence) | Ya analizas datos y quieres tableros | Inglés, avanzado, 2 meses | [Ver en Coursera](https://imp.i384100.net/E0Vdn2) |
| [Google Advanced Data Analytics](/curso-de-certificado-profesional-de-analisis-avanzado-de-datos) | Ya terminaste uno básico | Inglés, avanzado, 6 meses | [Ver en Coursera](https://imp.i384100.net/WOKQjA) |
| [Microsoft Business Analyst](/curso-de-certificado-profesional-de-microsoft-business-analyst) | Vas a procesos y proyectos, no a laboratorio | Inglés, 3 meses | [Ver en Coursera](https://imp.i384100.net/bky1Zv) |

**¿Prefieres estudiar en español?** En Edutin están [Análisis de Datos](/curso-de-analisis-de-datos), de unas 4 semanas, [Power BI](/curso-de-power-bi), [Python](/curso-de-python), de unas 5, y [SQL Server](/curso-de-sql-server). Se ven sin costo y se paga el certificado. [Power BI avanzado](/curso-de-power-bi-avanzado) hoy abre el mismo curso de Power BI.

**¿Cuál comprar según tu trabajo?**

- **Control o aseguramiento de calidad:** Excel para análisis y luego Power BI.
- **Servicio farmacéutico:** Excel desde cero. Con consumos, rotación y vencimientos ya tienes trabajo de sobra.
- **Farmacovigilancia o estudios:** Google Data Analytics y después Python.
- **Quieres cambiar de carrera:** uno de los certificados largos, más un proyecto propio.

Ninguno enseña temas farmacéuticos. Esa parte la pones tú, y por eso vales más que alguien que solo sabe la herramienta.

## Ejercicio: doce lotes que cumplen y un problema

Datos ficticios. La especificación de valoración es de 95,0 a 105,0 %. Estos son los ocho lotes de referencia:

99,8 · 100,1 · 99,6 · 100,0 · 99,9 · 100,2 · 99,7 · 99,9

Y los cuatro más recientes:

99,5 · 99,3 · 99,2 · 98,9

Todos cumplen con holgura. ¿Hay algo que mirar?

**Paso 1. Promedio de referencia:** 99,9 %.

**Paso 2. Rango móvil.** Es la diferencia entre cada lote y el anterior: 0,3; 0,5; 0,4; 0,1; 0,3; 0,5; 0,2. Promedio: 0,33.

**Paso 3. Límites de control.** Se calcula promedio ± 3 × (rango móvil ÷ 1,128) [1]. Da **99,0 a 100,8 %**.

**Paso 4. Compara.** El último lote, 98,9 %, está por fuera del límite inferior de control. Además, los cuatro nuevos bajan en fila.

**Conclusión:** el producto cumple la especificación, pero el proceso cambió. Se busca la causa ahora, cuando no hay nada que rechazar. ¿Cambió un proveedor, una balanza, un patrón de referencia? ¿Bajaron también la disolución o el peso? Anota la fecha del primer lote que bajó y mira qué pasó esa semana.

Eso es analizar datos en farmacia. Cualquier programa dibuja la gráfica. Lo valioso es saber que la especificación y el límite de control responden preguntas distintas.

## Cómo usar la inteligencia artificial en ese mismo ejercicio

Prueba esta instrucción, con datos ficticios o sin identificar:

> «Actúa como analista de control de calidad. Con estos ocho valores de referencia, calcula promedio, rango móvil promedio y límites de control para una carta de individuales. Muestra la fórmula y cada paso. Luego dime cuáles de estos cuatro valores quedan fuera. No supongas datos que no te di».

Después **verifica**: rehaz el promedio y un límite en Excel. Si te da los límites sin mostrar los pasos, no los uses.

¿Por qué tanta desconfianza? Porque la respuesta suele sonar segura, esté bien o mal. En un estudio con preguntas de farmacología del dolor, la mayoría de los evaluadores consideró correctas las respuestas de GPT-4, pero solo el 63 % las consideró completas, con vacíos en farmacocinética e interacciones [2].

Con conocimiento del dominio y controles, el resultado mejora. Un sistema que combinó un modelo de lenguaje con reglas de farmacia redujo un 33 % los casi errores en las indicaciones de una farmacia en línea [3]. Las reglas las pusieron personas que conocían el trabajo.

## Qué dicen las autoridades sobre la inteligencia artificial

- **EMA y FDA** publicaron en enero de 2026 diez principios comunes. Entre ellos: definir para qué se usa la herramienta, ajustar los controles al riesgo y vigilarla durante todo su uso [4].
- **En manufactura,** Europa prepara un anexo específico, el 22. El borrador decía que los modelos generativos no debían usarse en aplicaciones críticas; tras la consulta, la EMA sigue estudiando si se podrían permitir con controles [5]. No des por hecho que ya está permitido.
- **En Colombia,** la Ley 1581 de 2012 trata los datos de salud como datos sensibles [6]. Un nombre, una cédula o una historia clínica no se copian en un chat.

Tu propia regla puede ser de cuatro líneas: datos sin identificar, cálculo verificado, fuente abierta y nombre de quien aprobó.

Para ver usos en la industria y cómo evaluar un modelo, sigue con [inteligencia artificial en la industria farmacéutica](/articulos/cursos-gratis-ia-industria-farmaceutica).

## Ebooks para practicar con casos farmacéuticos

Son ebooks de pago, de COP 34.900 cada uno, con ejercicios o instrucciones listas para usar en Claude:

- [Claude para control de calidad farmacéutica](/guia/claude-control-de-calidad-farmaceutica): 20 ejercicios de cálculo, estadística e investigaciones, con clave de respuestas.
- [Claude en aseguramiento de la calidad](/guia/claude-aseguramiento-de-calidad-farmaceutica): documentos, auditorías y CAPA.
- [Claude para farmacia asistencial](/guia/claude-farmacia-asistencial): 20 instrucciones de seguimiento y educación al paciente.
- [Automatización de tareas farmacéuticas](/guia/claude-automatizacion-de-tareas-farmaceuticas): diez flujos con control humano.

Si dudas, empieza por el de control de calidad: puedes comprobar cada resultado.

## Plan de 90 días

- **Mes 1.** Elige un informe que repites cada semana y hazlo completo en Excel, con datos sin identificar.
- **Mes 2.** Pásalo a un tablero. Te sirve la guía de [Power BI para la industria farmacéutica](/articulos/cursos-gratis-power-bi-farmacia).
- **Mes 3.** Suma inteligencia artificial en un solo paso y mide cuánto tiempo ahorras. Si el paso repetitivo es de programación, mira [Python para farmacia](/articulos/cursos-gratis-python-para-farmacia).

Al final tendrás un antes y un después con números. Eso pesa más en una entrevista que otro certificado.

> **Aviso de afiliados:** algunos enlaces de esta página son de afiliado; si te inscribes a través de ellos, Edvanta puede recibir una comisión sin costo adicional para ti. Edvanta no administra los cursos de Coursera ni de Edutin. Confirma idioma, precio y certificado en cada plataforma.

## Preguntas frecuentes

### ¿Qué curso de datos debe tomar primero un químico farmacéutico?

Uno de Excel para análisis. Luego, Power BI si tienes que mostrar indicadores a otras personas.

### ¿Necesito saber programar?

No para empezar. Python vale la pena cuando repites la misma limpieza de datos muchas veces.

### ¿Puedo usar inteligencia artificial en un laboratorio farmacéutico?

Para borradores y para revisar cálculos, sí, si la empresa lo permite y una persona verifica. No para decidir la liberación de un lote.

### ¿Los certificados de Google sirven en Colombia?

Demuestran que terminaste un programa. No son un título ni garantizan empleo. Acompáñalos con un proyecto propio.

### ¿Hay cursos de datos gratis?

En Edutin se puede estudiar sin costo y pagar solo el certificado. En Coursera revisa si el curso ofrece prueba o ayuda económica.

## Siguiente paso

Haz hoy el ejercicio de los doce lotes en Excel. Si quieres veinte más, con respuestas para comprobar, está el ebook [Claude para control de calidad farmacéutica](/guia/claude-control-de-calidad-farmaceutica), por COP 34.900.

## Referencias

1. National Institute of Standards and Technology. Individuals control charts. En: NIST/SEMATECH e-handbook of statistical methods [Internet]. Gaithersburg: NIST; [citado 31 dic 2026]. Disponible en: [itl.nist.gov](https://www.itl.nist.gov/div898/handbook/pmc/section3/pmc322.htm)
2. Stroop A, Stroop T, Zawy Alsofy S, Wegner M, Nakamura M, Stroop R. Assessing GPT-4's accuracy in answering clinical pharmacological questions on pain therapy. Br J Clin Pharmacol. 2025;91(8):2294-2303. doi: [10.1002/bcp.70036](https://doi.org/10.1002/bcp.70036). PMID: [40066678](https://pubmed.ncbi.nlm.nih.gov/40066678/).
3. Pais C, Liu J, Voigt R, Gupta V, Wade E, Bayati M. Large language models for preventing medication direction errors in online pharmacies. Nat Med. 2024;30(6):1574-1582. doi: [10.1038/s41591-024-02933-8](https://doi.org/10.1038/s41591-024-02933-8). PMID: [38664535](https://pubmed.ncbi.nlm.nih.gov/38664535/).
4. European Medicines Agency; US Food and Drug Administration. Guiding principles of good AI practice in drug development [Internet]. Ámsterdam: EMA; ene 2026 [citado 31 dic 2026]. Disponible en: [ema.europa.eu](https://www.ema.europa.eu/en/documents/other/guiding-principles-good-ai-practice-drug-development_en.pdf)
5. European Medicines Agency. Good manufacturing practice: multistakeholder workshop on expert contributions to artificial intelligence guidance development (Annex 22) [Internet]. Ámsterdam: EMA; 2026 [citado 31 dic 2026]. Disponible en: [ema.europa.eu](https://www.ema.europa.eu/en/events/good-manufacturing-practice-multistakeholder-workshop-expert-contributions-artificial-intelligence-guidance-development-annex-22)
6. Colombia. Congreso de la República. Ley 1581 de 2012, por la cual se dictan disposiciones generales para la protección de datos personales [Internet]. Bogotá: Congreso de la República; 2012 [citado 31 dic 2026]. Disponible en: [secretariasenado.gov.co](http://www.secretariasenado.gov.co/senado/basedoc/ley_1581_2012.html)
