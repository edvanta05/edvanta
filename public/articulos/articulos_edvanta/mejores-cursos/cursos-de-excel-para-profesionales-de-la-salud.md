# Cursos de Excel para profesionales de la salud y la farmacia: de lo básico a los tableros

Empieza por el curso de Excel de Edutin: cinco semanas, en español y sin pagar por estudiar. Si ya manejas filtros y tablas dinámicas, pasa a la especialización de Coursera para empresas. Lo que hace la diferencia en un servicio de salud son pocas herramientas, bien usadas, y una hoja que otra persona pueda revisar.

> **En resumen**
>
> - Para farmacia y calidad alcanza con tablas, filtros, fechas, BUSCARX y tablas dinámicas.
> - Las dos especializaciones de Coursera ya tienen español, con doblaje hecho por IA.
> - Una hoja puede fallar sin avisar. Aprende a validarla, no solo a llenarla.
> - Los datos de pacientes necesitan más cuidado que una contraseña.

## Cursos de Excel y análisis de datos, comparados

| Curso | Nivel e idioma | Duración | Inscribirte |
|---|---|---|---|
| [Excel](/curso-de-excel) | Desde cero, español | 5 semanas | [Ver en Edutin](https://edutin.com/sh-10219) |
| [Especialización en Excel](/curso-de-especializacion-en-excel) | Principiante, doblaje al español con IA | 4 cursos, 3 meses a 10 horas | [Ver en Coursera](https://imp.i384100.net/B5AdWy) |
| [Excel Data Analytics and Visualization](/curso-de-especializacion-en-excel-data-analytics-and-visualization) | Intermedio, doblaje al español con IA | 3 cursos, 4 semanas a 10 horas | [Ver en Coursera](https://imp.i384100.net/4aKnkn) |
| [Análisis de datos](/curso-de-analisis-de-datos) | Español; trabaja con clientes y ventas | 4 semanas | [Ver en Edutin](https://edutin.com/sh-20360) |
| [IA para análisis de datos](/curso-de-ia-para-analisis-de-datos) | Español | 5 unidades | [Ver en Edutin](https://edutin.com/sh-14528) |
| [Statistics, Biostatistics and Data Analysis from Scratch](/curso-de-statistics-biostatistics-and-data-analysis-from-scratch) | No pudimos abrir la página | Confírmala | [Ver en Udemy](https://trk.udemy.com/bky9zm) |

Consultamos las páginas el 31 de diciembre de 2026. El certificado de Edutin se paga aparte. En Coursera puedes ver gratis el primer módulo de casi todos los cursos [1]. Udemy bloqueó nuestra consulta: revisa allí el idioma, el precio y el certificado.

## ¿Qué funciones de Excel necesitas en farmacia?

| Herramienta | Para qué sirve en tu trabajo |
|---|---|
| Formato de tabla y filtros | Ordenar el inventario por lote, proveedor o vencimiento |
| HOY y resta de fechas | Contar los días que faltan para un vencimiento o una calibración |
| Formato condicional | Resaltar lo que está cerca de vencer |
| SI | Clasificar una lectura como «conforme» o «fuera de rango» |
| BUSCARX | Traer nombre y presentación a partir del código |
| CONTAR.SI.CONJUNTO | Contar dispensaciones o desviaciones por mes |
| Tablas dinámicas | Resumir miles de filas para el comité |
| Validación de datos | Impedir que alguien escriba texto donde va un número [2] |

Revisa la versión de tu institución antes de aprender fórmulas nuevas. BUSCARX no está disponible en Excel 2016 ni en Excel 2019 [3]. Si trabajas con una de ellas, aprende BUSCARV.

## ¿Qué tan confiable es una hoja de cálculo?

Menos de lo que parece. Tres hallazgos lo muestran:

- Excel convirtió nombres de genes en fechas o números en casi un tercio de los artículos científicos que publicaron listas en ese formato [4].
- Al construir varias versiones del mismo modelo de VIH, más de 20 % de las celdas quedaron con errores importantes. Muchos venían de referencias mal puestas, y la revisión habitual puede no encontrarlos todos [5].
- En investigación clínica, pasar datos de la historia clínica al formulario tuvo cerca de 6,6 % de error. Con doble digitación, los estudios reportaron 0,14 % [6].

Que nadie se queje no significa que la hoja esté bien.

### Cómo validar una hoja en una mañana

1. Escribe qué debe hacer, en tres renglones.
2. Prueba con datos cuyo resultado ya conoces, incluidos los extremos: cero, vacío y fecha vencida.
3. Compara diez cálculos con calculadora.
4. Pide a otra persona que revise las fórmulas.
5. Bloquea las celdas con fórmulas y anota versión, fecha y responsable.

Un hospital de Rabat hizo algo parecido con los archivos de Excel de su farmacia: verificó accesos, fórmulas, formato condicional y celdas contra lo que esperaba de ellos [7]. Si tu hoja apoya decisiones de calidad en una planta, tu procedimiento interno puede exigir una validación formal.

## Tres ejercicios que puedes llevar al trabajo

**Control de vencimientos.** Producto, lote, cantidad, fecha y días restantes. Ordena por vencimiento. La Resolución 1403 de 2007 pide que lo primero en expirar sea lo primero en salir [8].

**Registro de temperatura.** Una fila por lectura, con hora y responsable. Marca lo que se salga del rango y escribe qué se hizo. La guía de [cadena de frío de medicamentos](/articulos/cadena-de-frio-medicamentos) te ayuda a entender esos límites.

**Desviaciones abiertas.** Fecha de apertura, área, causa y cierre. Con una tabla dinámica respondes dos preguntas: cuántas siguen abiertas y cuánto tardan en cerrarse.

Practica con datos inventados. Así puedes mostrar el archivo en una entrevista sin exponer a nadie.

## Datos de pacientes en Excel

La Ley 1581 de 2012 trata los datos de salud como sensibles y limita su uso [9]. En la práctica:

- Usa un código en lugar del nombre cuando el análisis lo permita.
- Guarda el archivo donde tu institución lo autorice, no en tu correo.
- No lo pegues en una herramienta pública de inteligencia artificial.
- No confíes en la protección de hoja. Microsoft aclara que no es una función de seguridad; solo evita que cambien las celdas [10].

## Errores que arruinan una buena hoja

- **Celdas combinadas** en la tabla de datos. Impiden filtrar y resumir.
- **Fechas escritas como texto.** Excel no calcula con «12 nov».
- **El color como único dato.** Agrega una columna de estado.
- **Dos datos en una celda**, como «20 cajas, lote A3».
- **Cinco versiones del mismo archivo.** Define cuál vale.

**Caso ficticio.** Marcela, regente, notó que el tablero no mostraba productos vencidos hacía dos meses. No era buena noticia: alguien había pegado las fechas como texto y la fórmula las ignoraba. Corrigió la columna, puso validación de fecha y agregó una casilla que cuenta filas sin fecha válida. Ese mismo día aparecieron cuatro lotes para retirar.

## Rutas de formación en Excel para salud

- **Auxiliar o regente:** Excel en Edutin y el control de vencimientos.
- **Calidad:** Excel, y luego [Gestión de Desviaciones y CAPA](/curso-de-gestion-de-desviaciones-y-capa) o [Buenas Prácticas de Documentación](/curso-de-buenas-practicas-de-documentacion-farmaceutica).
- **Industria:** suma [Validaciones y Calificaciones](/curso-de-validaciones-y-calificaciones) y [Gestión de Riesgos](/curso-de-gestion-de-riesgos-en-la-calidad-farmaceutica).
- **Análisis:** Excel Data Analytics and Visualization y después [Power BI en salud y farmacia](/articulos/power-bi-para-que-sirve-en-salud-y-farmacia).
- **Investigación:** estadística y la guía de [cursos de ensayos clínicos](/articulos/cursos-de-ensayos-clinicos-y-buenas-practicas-clinicas).

Los cuatro cursos de Edvanta de esta lista son pagos: COP 120.000 cada uno en los primeros siete días y COP 171.000 después. La primera unidad es gratis y el certificado está incluido.

> **Aviso de afiliados:** algunos enlaces de esta página son de afiliado; si te inscribes a través de ellos, Edvanta puede recibir una comisión sin costo adicional para ti. Edvanta no administra los cursos de Edutin, Coursera ni Udemy. Confirma precio y certificado en cada plataforma.

## Preguntas frecuentes

### ¿Dónde aprender Excel gratis con certificado?

En Edutin puedes estudiar todo el curso sin pagar. El certificado sí tiene costo.

### ¿Qué nivel de Excel piden en farmacia?

Depende del cargo; léelo en la vacante. Una buena base son tablas, filtros, funciones de búsqueda y tablas dinámicas.

### ¿Qué es mejor, Excel o Power BI?

Excel sirve para registrar y calcular. Power BI, para reunir varias fuentes y mostrar un tablero. Aprende Excel primero.

### ¿Hay cursos de Excel en español en Coursera?

Sí. Las dos especializaciones de esta guía anuncian doblaje al español con inteligencia artificial.

### ¿Puedo usar IA para escribir fórmulas?

Sí, si las pruebas con resultados conocidos y no incluyes datos de pacientes. Mira también los [cursos de inteligencia artificial para profesionales de la salud](/articulos/cursos-de-inteligencia-artificial-para-profesionales-de-la-salud).

## Siguiente paso

Abre la hoja que más usas y busca una fecha vieja. ¿La fórmula la detecta? Haz esa prueba hoy, antes de inscribirte en nada. Si falla, ya sabes qué unidad del curso estudiar primero.

## Referencias

1. Hannan T. Introducing Coursera's new course preview experience: a more meaningful way to start learning [Internet]. Mountain View: Coursera; 2025 [citado 31 dic 2026]. Disponible en: [blog.coursera.org](https://blog.coursera.org/introducing-courseras-new-course-preview-experience/)
2. Microsoft. Aplicar validación de datos a celdas [Internet]. Redmond (WA): Microsoft Support [citado 31 dic 2026]. Disponible en: [support.microsoft.com](https://support.microsoft.com/es-es/excel/get-started/apply-data-validation-to-cells)
3. Microsoft. Función BUSCARX [Internet]. Redmond (WA): Microsoft Support [citado 31 dic 2026]. Disponible en: [support.microsoft.com](https://support.microsoft.com/es-es/excel/functions/xlookup-function)
4. Abeysooriya M, Soria M, Kasu MS, Ziemann M. Gene name errors: Lessons not learned. PLoS Comput Biol. 2021;17(7):e1008984. doi: [10.1371/journal.pcbi.1008984](https://doi.org/10.1371/journal.pcbi.1008984). PMID: [34329294](https://pubmed.ncbi.nlm.nih.gov/34329294/).
5. Bailey SL, Bono RS, Nash D, Kimmel AD. Implementing parallel spreadsheet models for health policy decisions: The impact of unintentional errors on model projections. PLoS One. 2018;13(3):e0194916. doi: [10.1371/journal.pone.0194916](https://doi.org/10.1371/journal.pone.0194916). PMID: [29570737](https://pubmed.ncbi.nlm.nih.gov/29570737/).
6. Garza MY, Williams T, Ounpraseuth S, Hu Z, Lee J, Snowden J, et al. Error rates of data processing methods in clinical research: A systematic review and meta-analysis of manuscripts identified through PubMed. Int J Med Inform. 2025;195:105749. doi: [10.1016/j.ijmedinf.2024.105749](https://doi.org/10.1016/j.ijmedinf.2024.105749). PMID: [39647291](https://pubmed.ncbi.nlm.nih.gov/39647291/).
7. Gaoual Y, Aliat Z, Cherif Chefchaouni A, Mahyaoui A, Merhom O, Rahali Y. Mitigating Risks in Hospital Stock Management: A Structured Method for Validating Excel Files. Hosp Pharm. 2025;60(6):551-560. doi: [10.1177/00185787251337614](https://doi.org/10.1177/00185787251337614). PMID: [40400904](https://pubmed.ncbi.nlm.nih.gov/40400904/).
8. Colombia. Ministerio de la Protección Social. Resolución 1403 de 2007, por la cual se determina el Modelo de Gestión del Servicio Farmacéutico y se adopta el Manual de Condiciones Esenciales y Procedimientos [Internet]. Diario Oficial 46.639; 25 may 2007 [citado 31 dic 2026]. Disponible en: [normograma.invima.gov.co](https://normograma.invima.gov.co/normograma/compilacion/docs/resolucion_minproteccion_1403_2007.htm)
9. Colombia. Congreso de la República. Ley 1581 de 2012, por la cual se dictan disposiciones generales para la protección de datos personales [Internet]. Bogotá: Congreso de la República; 2012 [citado 31 dic 2026]. Disponible en: [secretariasenado.gov.co](http://www.secretariasenado.gov.co/senado/basedoc/ley_1581_2012.html)
10. Microsoft. Proteger una hoja de cálculo [Internet]. Redmond (WA): Microsoft Support [citado 31 dic 2026]. Disponible en: [support.microsoft.com](https://support.microsoft.com/es-es/excel/protect-a-worksheet)
