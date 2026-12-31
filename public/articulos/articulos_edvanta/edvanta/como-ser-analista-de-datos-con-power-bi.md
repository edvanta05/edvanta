---
title: "Cómo ser analista de datos con Power BI: ruta de aprendizaje y salidas laborales"
meta_title: "Cómo ser analista de datos con Power BI: guía 2026"
meta_description: "Cómo ser analista de datos con Power BI: qué aprender, plan de seis meses, portafolio y ejemplos para químicos farmacéuticos de calidad e industria."
slug: "/articulos/como-ser-analista-de-datos-con-power-bi"
canonical: "https://edvanta.co/articulos/como-ser-analista-de-datos-con-power-bi"
category: "Profesiones"
author: "Edvanta"
author_url: "/autores/edvanta"
date_published: "2026-07-17"
date_modified: "2026-12-31"
reading_time: "11 minutos"
og_title: "Cómo ser analista de datos con Power BI: guía 2026"
og_description: "Cómo ser analista de datos con Power BI: qué aprender, plan de seis meses, portafolio y ejemplos para químicos farmacéuticos de calidad e industria."
twitter_card: "summary_large_image"
robots: "index, follow"
---


**Autor:** Edvanta · Equipo editorial
**Publicación:** 17 de julio de 2026

# Cómo ser analista de datos con Power BI: ruta de aprendizaje y salidas laborales

**Para ser analista de datos con Power BI aprende a ordenar datos en Excel y Power Query, relacionar tablas, escribir medidas en DAX y explicar el resultado. Un plan de seis meses, con unas seis horas por semana, permite armar un portafolio de tres tableros.**

No hace falta ser ingeniero de sistemas. Si trabajas en farmacia, calidad o industria, ya tienes una ventaja: entiendes qué significan los números. Esta guía usa ejemplos de ese mundo, aunque la ruta sirve para cualquier sector.

## En resumen

| Etapa | Qué aprendes | Qué puedes mostrar |
|---|---|---|
| Meses 1 y 2 | Excel, limpieza de datos, Power Query | Una base ordenada y documentada |
| Mes 3 | Modelo de tablas y DAX básico | Tu primer tablero |
| Mes 4 | Visualización y comunicación | Tres tableros con datos públicos o ficticios |
| Mes 5 | SQL básico | Consultas simples sobre varias tablas |
| Mes 6 | Portafolio y postulación | Hoja de vida, perfil y entrevistas |

## Qué hace un analista de datos

Convierte datos dispersos en una respuesta que alguien puede usar. En la práctica, dedica el día a:

- conectar y limpiar datos de hojas de cálculo, sistemas y bases;
- relacionarlos para que tengan sentido;
- calcular indicadores;
- mostrar el resultado y explicar qué implica;
- automatizar informes que antes se hacían a mano.

No es lo mismo que un científico de datos, que construye modelos predictivos, ni que un ingeniero de datos, que mantiene la infraestructura. En equipos pequeños, una persona puede hacer un poco de todo.

Microsoft describe el perfil de forma parecida en su certificación de Power BI: preparar, modelar, visualizar y analizar datos, y administrar y proteger el entorno. Pide dominio de Power Query y de DAX [1].

## Por qué interesa en farmacia

Los servicios farmacéuticos ya trabajan con indicadores; lo que cambia es la forma de verlos.

Un hospital de Estados Unidos creó un tablero en tiempo real para su central de mezclas intravenosas. Reunía calidad, finanzas y cumplimiento del trabajo estándar. Durante el primer año reportó 99,9 % o más de productos sin defectos y un ahorro de 78.000 dólares, al dejar de contratar parte de la producción por fuera [2]. Es la experiencia de un solo centro: muestra qué se puede medir, no cuánto ahorrarás.

En otro trabajo, farmacéuticos y directivos hospitalarios de Irán acordaron qué debía mostrar un tablero de farmacia: indicadores gerenciales, clínicos y financieros [3]. Sirve como punto de partida para diseñar el tuyo.

Ideas para practicar, según el área:

- **Servicio farmacéutico:** consumo por servicio, vencimientos próximos, faltantes.
- **Calidad:** desviaciones por área, causa y días abiertas.
- **Farmacovigilancia:** reportes por mes, medicamento y tipo de evento.
- **Asuntos regulatorios:** trámites por estado y fecha límite.
- **Droguería:** rotación, margen y productos sin movimiento.

## Habilidades necesarias

| Habilidad | Hasta dónde llegar al comienzo |
|---|---|
| Excel | Tablas, filtros, tablas dinámicas y funciones de búsqueda |
| Power Query | Importar, limpiar, unir y transformar |
| Modelo de datos | Relacionar una tabla de hechos con sus tablas de consulta |
| DAX | SUM, COUNTROWS, CALCULATE y comparaciones por fecha |
| SQL | SELECT, WHERE, JOIN y GROUP BY |
| Estadística descriptiva | Promedio, mediana, dispersión y proporciones |
| Comunicación | Decir la conclusión en una frase antes del gráfico |

La última es la que más se descuida. Un tablero con veinte gráficos y ninguna conclusión no ayuda a nadie.

## Plan de seis meses desde cero

### Mes 1: orden

Aprende qué es una tabla bien hecha: una fila por registro, una columna por dato, sin celdas combinadas. Practica tablas dinámicas. Si necesitas reforzar, hay un [curso de Excel](/curso-de-excel).

### Mes 2: Power Query

Instala Power BI Desktop. Importa un archivo desordenado, límpialo y guarda los pasos. Un [curso de Power BI](/curso-de-power-bi) ordena esta etapa y la siguiente.

### Mes 3: modelo y DAX

Separa los hechos (cada venta, cada desviación) de las tablas que los describen (producto, área, calendario). Escribe cinco medidas y comprueba cada una a mano con una muestra pequeña.

### Mes 4: tres tableros

Usa datos públicos o ficticios. Por cada uno escribe media página: qué pregunta respondes, de dónde salen los datos, qué encontraste y qué no se puede concluir.

### Mes 5: SQL

Aprende a consultar una base. Con selección, filtros, uniones y agrupaciones resuelves buena parte de las tareas iniciales. Puedes apoyarte en el [curso de SQL Server](/curso-de-sql-server).

### Mes 6: salida al mercado

Actualiza tu [hoja de vida](/hoja-de-vida), publica los tableros con datos que puedas mostrar y practica explicar uno en tres minutos.

## Un primer tablero, paso a paso

Ejemplo con datos ficticios: desviaciones de calidad de un laboratorio.

1. **Pregunta:** ¿qué áreas acumulan desviaciones abiertas por más de 30 días?
2. **Datos:** código, fecha de apertura, fecha de cierre, área y causa.
3. **Limpieza:** fechas en un solo formato y nombres de área unificados.
4. **Medidas:** total abiertas, días promedio y porcentaje fuera de plazo.
5. **Página:** una cifra grande, un gráfico por área y una tabla con las diez más antiguas.
6. **Conclusión:** «Dos áreas concentran la mayoría de las desviaciones vencidas; conviene revisar su carga antes de pedir más informes».

Fíjate en el paso 6. Es el que justifica tu trabajo.

## Cuidado con los datos de salud

No publiques en tu portafolio datos de pacientes ni de tu empleador, aunque borres los nombres. En Colombia, los datos de salud son sensibles y su tratamiento está restringido [4]. Revisa además con qué permisos compartes un tablero: un enlace público lo puede abrir cualquiera.

## ¿Vale la pena certificarse?

La credencial oficial es la de Asociado Analista de Datos de Power BI, con el examen PL-300. Es de nivel intermedio, dura 100 minutos, está disponible en español y se renueva cada 12 meses con una evaluación en línea sin costo. El precio del examen depende del país [1].

Preséntala cuando ya tengas un par de tableros hechos. Un certificado sin nada que mostrar convence poco.

## Salidas laborales y salario

Puedes buscar cargos como analista de datos, de información, de calidad, de inventarios o de inteligencia de negocios. En salud y farmacia aparecen también dentro de otras funciones: un profesional de calidad que maneja tableros sigue siendo de calidad, pero con una herramienta que otros no tienen.

No damos cifras de salario porque no encontramos una fuente oficial para este cargo. Revisa diez vacantes recientes de tu ciudad, anota rango y requisitos, y compara con dos personas del área. También te dirá qué herramientas piden de verdad.

## Cursos para cada parte de la ruta

Los de Excel, Power BI y SQL los imparten otras plataformas. Edvanta los seleccionó y puede recibir una comisión de afiliado; sus precios y certificados dependen de ellas.

Los cursos propios de Edvanta te dan el conocimiento del sector. Si quieres analizar datos de calidad, la capacitación en [gestión de desviaciones y CAPA](/curso-de-gestion-de-desviaciones-y-capa) explica qué estás midiendo. Para presentar resultados, sirve la de [presentaciones efectivas y storytelling](/curso-de-presentaciones-efectivas-y-storytelling). La primera unidad está abierta y el curso completo es pago. La [ruta de datos para la industria farmacéutica](/rutas/datos-para-la-industria-farmaceutica) los combina.

## Preguntas frecuentes

### ¿Necesito saber programar?

No para empezar. DAX y Power Query usan fórmulas y pasos. SQL ayuda pronto; Python o R pueden esperar.

### ¿Power BI es suficiente o necesito Tableau?

Mira qué piden las vacantes de tu ciudad y tu sector. Los conceptos de modelo, medida y visualización sirven en ambas herramientas.

### ¿Cuánto cuesta Power BI?

Con la licencia sin costo puedes crear informes en el servicio para tu propio uso. Para compartirlos y colaborar con otras personas, por lo general se necesita Power BI Pro o que la empresa tenga una capacidad de pago [5].

### ¿Cuánto tiempo toma conseguir el primer trabajo?

No hay un plazo que se pueda prometer. Lo que está en tus manos es tener tres tableros bien explicados y postularte con constancia. A veces el primer paso es hacer ese trabajo en tu cargo actual.

### ¿Un químico farmacéutico puede ser analista de datos?

Sí. Su ventaja es entender el proceso y la norma detrás del indicador. Le falta la herramienta, que es lo que se aprende en esta ruta.

## Tu siguiente paso

Elige un archivo que actualizas a mano cada mes y escribe la pregunta que debería responder. Ese será tu primer tablero.

> **Lo que un tablero no te enseña.** Para saber qué indicador medir y con qué meta, el [curso de gestión de calidad farmacéutica](/curso-de-gestion-de-calidad-farmaceutica) de Edvanta dedica una clase a fórmula, frecuencia y responsable. Son 20 horas y cuesta COP 120.000 en los primeros 7 días (COP 171.000 después), con certificado de educación informal. No enseña Power BI. La primera unidad es gratis.

## Referencias

1. Microsoft. Microsoft Certified: Asociado Analista de Datos de Power BI [Internet]. Redmond: Microsoft; actualizado 20 abr 2026 [citado 31 dic 2026]. Disponible en: [learn.microsoft.com](https://learn.microsoft.com/es-es/credentials/certifications/data-analyst-associate/)
2. Kinney A, Bui Q, Hodding J, Le J. Pharmacy Dashboard: An Innovative Process for Pharmacy Workload and Productivity. Hosp Pharm. 2017;52(3):198-206. doi: [10.1310/hpj5203-198](https://doi.org/10.1310/hpj5203-198). PMID: [28439134](https://pubmed.ncbi.nlm.nih.gov/28439134/).
3. Dehghani Mahmodabadi A, Langarizadeh M, Mosaddegh Mehrjardi MH, Emadi S. Development of Managerial Key Performance Indicators for A Hospital Pharmacy Digital Dashboard. Iran J Pharm Res. 2019;18(4):2124-2130. doi: [10.22037/ijpr.2019.1100822](https://doi.org/10.22037/ijpr.2019.1100822). PMID: [32184876](https://pubmed.ncbi.nlm.nih.gov/32184876/).
4. Colombia. Congreso de la República. Ley 1581 de 2012, por la cual se dictan disposiciones generales para la protección de datos personales [Internet]. Bogotá: Congreso de la República; 2012 [citado 31 dic 2026]. Disponible en: [secretariasenado.gov.co](http://www.secretariasenado.gov.co/senado/basedoc/ley_1581_2012.html)
5. Microsoft. Características del servicio Power BI por tipo de licencia [Internet]. Redmond: Microsoft; 2026 [citado 31 dic 2026]. Disponible en: [learn.microsoft.com](https://learn.microsoft.com/es-es/power-bi/fundamentals/service-features-license-type)
