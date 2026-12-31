---
title: "Ruta para aprender Power BI desde cero"
meta_title: "Aprender Power BI desde cero: ruta paso a paso"
meta_description: "Qué aprender primero en Power BI y en qué orden: datos, Power Query, modelo, DAX, gráficos y portafolio, con ejercicios y límites de la versión gratis."
slug: "/articulos/ruta-para-aprender-power-bi-desde-cero"
canonical: "https://edvanta.co/articulos/ruta-para-aprender-power-bi-desde-cero"
category: "Power BI"
author: "Edvanta"
author_url: "/"
date_published: "2026-07-08"
date_modified: "2026-12-31"
reading_time: "12 minutos"
og_title: "Aprender Power BI desde cero: ruta paso a paso"
og_description: "Qué aprender primero en Power BI y en qué orden: datos, Power Query, modelo, DAX, gráficos y portafolio, con ejercicios y límites de la versión gratis."
twitter_card: "summary_large_image"
robots: "index, follow"
---

**Autor:** Edvanta · Equipo editorial
**Publicación:** 8 de julio de 2026

# Ruta para aprender Power BI desde cero

**Para aprender Power BI desde cero sigue este orden: entiende tus datos, límpialos con Power Query, relaciona las tablas, crea medidas con DAX, diseña el reporte y publícalo. Power BI Desktop se descarga gratis** [1]**, así que puedes practicar casi toda la ruta sin pagar una licencia.**

La mayoría empieza al revés: arrastra campos a un gráfico y se frustra porque los números no cuadran. El problema casi nunca es el gráfico. Es lo que hay detrás.

## En resumen

| Etapa | Qué aprendes | Señal de que puedes avanzar |
|---|---|---|
| 1. Datos | Tablas, tipos de dato, hechos y dimensiones | Detectas errores en una hoja sin que te los digan |
| 2. Power Query | Conectar, limpiar y combinar | Actualizas el archivo y la limpieza se repite sola |
| 3. Modelo | Relaciones y esquema de estrella | Un filtro cambia todos los gráficos como esperas |
| 4. DAX | Medidas | Comparas un mes con el del año anterior |
| 5. Visualización | Gráficos y diseño | Otra persona entiende el reporte sin ayuda |
| 6. Publicación | Servicio Power BI, permisos, actualización | Compartes sin exponer datos |
| 7. Portafolio | Contar tu trabajo | Tienes tres reportes que puedes mostrar |

## Si eres químico farmacéutico

Power BI te sirve para seguir desviaciones, vencimientos, consumos o quejas. Pero el tablero vale lo que valen sus datos. Por eso, además de la herramienta, conviene saber registrar bien. La [ruta de datos para la industria farmacéutica](/rutas/datos-para-la-industria-farmaceutica) ordena los pasos, y el [curso de buenas prácticas de documentación farmacéutica](/curso-de-buenas-practicas-de-documentacion-farmaceutica) cubre la integridad de los datos.

El curso es nuestro: dura 20 horas y cuesta COP 120.000 si compras al inscribirte o en los 7 días siguientes; después, COP 171.000. La primera unidad es gratis y el certificado es de educación informal. No enseña a usar Power BI.

## Tabla de contenido

1. [Qué necesitas para empezar](#que-necesitas-para-empezar)
2. [Etapa 1: fundamentos de datos](#etapa-1-fundamentos-de-datos)
3. [Etapa 2: Power Query](#etapa-2-power-query-y-limpieza)
4. [Etapa 3: modelo de datos](#etapa-3-modelo-de-datos)
5. [Etapa 4: DAX básico](#etapa-4-dax-basico)
6. [Etapa 5: visualizaciones](#etapa-5-visualizaciones)
7. [Etapa 6: publicación](#etapa-6-publicacion)
8. [Etapa 7: portafolio](#etapa-7-portafolio)
9. [Preguntas frecuentes](#preguntas-frecuentes)

## Qué necesitas para empezar

- **Un computador con Windows.** Power BI Desktop es un programa para Windows.
- **Power BI Desktop,** que es gratuito [1].
- **Un archivo de datos que te importe.** Aprendes más con las ventas de tu droguería que con un ejemplo de bicicletas.
- **Un correo de trabajo o de estudio,** cuando quieras publicar. El registro en el servicio no funciona con correos personales; hay que crear antes una cuenta de prueba de Microsoft 365 [2].

> **Cuida los datos ajenos.** No practiques con nombres, documentos o diagnósticos de pacientes. Usa datos públicos o inventados. En Colombia, los datos de salud son sensibles y tienen protección especial [3].

## Etapa 1: Fundamentos de datos

Antes de abrir el programa, domina cuatro ideas:

- **Filas y columnas.** Cada fila es un registro (una venta). Cada columna es un atributo (fecha, producto, valor).
- **Tipos de dato.** Texto, número, fecha, verdadero o falso. Si una fecha está guardada como texto, no podrás agruparla por mes.
- **Datos limpios.** Un solo tipo de dato por columna, sin duplicados y sin vacíos inexplicables.
- **Hechos y dimensiones.** Los hechos son lo que mides (ventas, incidentes). Las dimensiones lo describen (producto, sede, fecha).

**Ejercicio.** Abre una hoja real y busca cinco problemas: fechas mezcladas, celdas combinadas, totales metidos entre los datos, nombres escritos de tres formas, columnas vacías.

## Etapa 2: Power Query y limpieza

Power Query es el motor de Power BI para conectarse a los datos y transformarlos [4]. Su gran ventaja es que recuerda los pasos. Limpias una vez y, cuando llega el archivo del mes siguiente, solo actualizas.

Aprende a:

- conectarte a Excel, CSV, una carpeta con varios archivos o una base de datos;
- cambiar tipos de dato, quitar columnas, filtrar y reemplazar valores;
- **combinar** consultas, que une dos tablas por una columna común, parecido a BUSCARV;
- **anexar** consultas, que pone una tabla debajo de otra;
- agrupar y resumir.

**Ejercicio.** Con el archivo de la etapa 1:

1. Asigna el tipo de dato correcto a cada columna.
2. Quita las columnas que no usarás.
3. Decide qué hacer con los vacíos. Ojo: poner cero donde no hay dato cambia los promedios. «Sin dato» y «cero» no son lo mismo.
4. Agrupa por categoría y calcula suma y promedio.

## Etapa 3: Modelo de datos

Aquí se gana o se pierde el reporte. Microsoft recomienda organizar el modelo en **esquema de estrella**: tablas de hechos relacionadas con tablas de dimensiones [5].

Imagina una farmacia. En el centro está la tabla de ventas. Alrededor, producto, sede, vendedor y calendario. Cuando eliges una sede, el filtro viaja de la dimensión a las ventas.

Lo que debes aprender:

- **Relación de uno a varios:** un producto aparece en muchas ventas.
- **Dirección del filtro:** de la dimensión hacia los hechos.
- **Tabla de fechas.** Power BI crea una oculta de forma automática, y también puedes especificar la tuya para tener más control [6].

**Ejercicio.** Separa tu archivo en una tabla de hechos y dos dimensiones. Agrega una tabla de fechas con año, trimestre, mes y día. Relaciónalas y prueba un filtro.

## Etapa 4: DAX básico

DAX es el lenguaje de fórmulas de Power BI. Con pocas funciones llegas lejos:

| Función | Para qué sirve |
|---|---|
| SUM, AVERAGE, DISTINCTCOUNT | Sumar, promediar, contar valores distintos |
| CALCULATE | Evaluar una expresión en un contexto de filtro modificado [7] |
| DIVIDE | Dividir y devolver un valor alternativo o vacío si el divisor es cero [8] |
| TOTALYTD | Acumular desde el inicio del año hasta la fecha [9] |
| SAMEPERIODLASTYEAR | Traer el mismo periodo del año anterior |

**Ejercicio.** Crea estas medidas, en este orden:

1. `Ventas = SUM(Ventas[Valor])`
2. `Ventas año anterior = CALCULATE([Ventas], SAMEPERIODLASTYEAR(Calendario[Fecha]))`
3. `Crecimiento = DIVIDE([Ventas] - [Ventas año anterior], [Ventas año anterior])`
4. `Acumulado del año = TOTALYTD([Ventas], Calendario[Fecha])`

Comprueba una a mano, con la calculadora. Es la mejor forma de descubrir un modelo mal relacionado.

## Etapa 5: Visualizaciones

Elige el gráfico según la pregunta:

| Pregunta | Gráfico |
|---|---|
| ¿Qué categoría vende más? | Barras |
| ¿Cómo cambió en el tiempo? | Líneas |
| ¿Cuál es el dato clave hoy? | Tarjeta, con la meta al lado |
| ¿Qué parte representa del total? | Barras; circular solo con pocas categorías |
| ¿Cuál es el detalle? | Tabla o matriz |

Los gráficos circulares funcionan mejor con menos de ocho categorías y no sirven para comparar elementos entre sí. Microsoft también aconseja evitar los gráficos 3D [10].

Cuatro reglas de diseño que casi nunca fallan:

- lo más importante, arriba y más grande;
- un color por categoría, siempre el mismo;
- pocos indicadores, cada uno con su meta o su periodo anterior;
- títulos que digan algo: «Las devoluciones bajaron en marzo» enseña más que «Devoluciones por mes».

**Ejercicio.** Haz una sola página con dos tarjetas, barras, una línea de tendencia y un filtro de fecha. Muéstrasela a alguien que no conozca el tema y pregúntale qué entendió. No le expliques nada.

## Etapa 6: Publicación

### Informe y panel no son lo mismo

El **informe** puede tener muchas páginas y se arma en Power BI Desktop. El **panel** (*dashboard*) vive en el servicio en la nube, tiene una sola página y reúne visualizaciones ancladas desde los informes [11].

### Lo que cambia con la licencia

Con la licencia gratuita puedes trabajar y publicar para ti. Para compartir, quien publica y quienes reciben suelen necesitar una licencia Pro o Premium por usuario, salvo que la organización tenga una capacidad contratada. Con Pro puedes programar hasta ocho actualizaciones diarias [12].

### Qué practicar

1. Publica tu informe en el servicio.
2. Crea un panel con dos visualizaciones.
3. Pon una alerta que te avise si un valor pasa de un límite [13].
4. Programa la actualización de los datos.
5. Ábrelo en el celular y corrige lo que no se lea.

### El error que más cuesta

La opción **«Publicar en web»** deja el informe abierto para cualquier persona en Internet, sin autenticación, y permite llegar a los datos detallados que hay detrás, aunque el gráfico solo muestre totales [14]. Úsala únicamente con datos públicos o inventados. Nunca con datos de clientes o pacientes.

## Etapa 7: Portafolio

Tres reportes bien explicados bastan para empezar.

1. **Elige temas distintos.** Uno de tu sector. Para farmacia: inventario y vencimientos, consumo de medicamentos o reclamos.
2. **Usa datos abiertos.** El portal [datos.gov.co](https://www.datos.gov.co/) tiene conjuntos públicos de Colombia.
3. **Cuenta una historia.** Problema, análisis, hallazgo y qué decisión sugiere.
4. **Muestra el proceso.** Qué limpiaste, cómo quedó el modelo y qué medidas creaste.
5. **Di lo que no se puede concluir.** Un analista que reconoce los límites de sus datos genera confianza.

Si quieres orientarlo a un empleo, lee [cómo ser analista de datos con Power BI](/articulos/como-ser-analista-de-datos-con-power-bi).

## Un curso para acompañar la ruta

- La [ruta de datos para la industria farmacéutica](/rutas/datos-para-la-industria-farmaceutica) ordena los cursos de Edvanta por etapas.
- El [curso de Power BI](/curso-de-power-bi) y el [curso de Lean Six Sigma](/curso-de-lean-six-sigma) que recomendamos son de una plataforma externa, Edutin, que fija sus condiciones y el costo del certificado.
- Microsoft ofrece documentación en español en su sitio Microsoft Learn.

## Preguntas frecuentes

### ¿Cuánto tiempo toma aprender Power BI?

Depende de tu punto de partida y de cuánto practiques. Como plan de trabajo, con cinco a siete horas semanales puedes proponerte las etapas 1 a 3 en el primer mes, las etapas 4 a 6 en el segundo y el portafolio en el tercero. Es una propuesta nuestra, no una promesa.

### ¿Necesito pagar una licencia para aprender?

No para empezar. Power BI Desktop es gratuito [1]. La licencia se vuelve necesaria al compartir con otras personas. Microsoft ofrece periodos de prueba; revisa las condiciones vigentes en su página, porque cambian.

### ¿Puedo aprender si solo sé Excel básico?

Sí. Si sabes ordenar una tabla, filtrar y sumar, tienes con qué arrancar. Lo que cambia es la forma de pensar: en vez de fórmulas celda por celda, trabajas con tablas relacionadas.

### ¿Hay una certificación oficial?

Sí. Microsoft certifica como analista de datos de Power BI con el examen PL-300 [15]. No es un requisito para aprender ni garantiza un empleo. Preséntalo cuando ya hayas hecho proyectos.

### ¿Qué estudio después?

Contexto de evaluación en DAX, el lenguaje M de Power Query, optimización de modelos grandes y seguridad por filas. Y si todavía dudas de si es tu herramienta, mira [qué es Power BI y para qué sirve](/articulos/que-es-power-bi-y-para-que-sirve).

## Referencias

1. Microsoft. Obtener Power BI Desktop [Internet]. Redmond: Microsoft; [citado 31 dic 2026]. Disponible en: [learn.microsoft.com](https://learn.microsoft.com/es-es/power-bi/fundamentals/desktop-get-the-desktop)
2. Microsoft. Registro o compra de Power BI como individuo [Internet]. Redmond: Microsoft; [citado 31 dic 2026]. Disponible en: [learn.microsoft.com](https://learn.microsoft.com/es-es/power-bi/fundamentals/service-self-service-signup-purchase-for-power-bi)
3. Colombia. Congreso de la República. Ley 1581 de 2012, por la cual se dictan disposiciones generales para la protección de datos personales [Internet]. Bogotá: Congreso de la República; 2012 [citado 31 dic 2026]. Disponible en: [secretariasenado.gov.co](http://www.secretariasenado.gov.co/senado/basedoc/ley_1581_2012.html)
4. Microsoft. ¿Qué es Power Query? [Internet]. Redmond: Microsoft; [citado 31 dic 2026]. Disponible en: [learn.microsoft.com](https://learn.microsoft.com/es-es/power-query/power-query-what-is-power-query)
5. Microsoft. Comprender el esquema de estrella y su importancia para Power BI [Internet]. Redmond: Microsoft; [citado 31 dic 2026]. Disponible en: [learn.microsoft.com](https://learn.microsoft.com/es-es/power-bi/guidance/star-schema)
6. Microsoft. Configurar y usar tablas de fechas en Power BI Desktop [Internet]. Redmond: Microsoft; [citado 31 dic 2026]. Disponible en: [learn.microsoft.com](https://learn.microsoft.com/es-es/power-bi/transform-model/desktop-date-tables)
7. Microsoft. Función CALCULATE (DAX) [Internet]. Redmond: Microsoft; [citado 31 dic 2026]. Disponible en: [learn.microsoft.com](https://learn.microsoft.com/es-es/dax/calculate-function-dax)
8. Microsoft. Función DIVIDE (DAX) [Internet]. Redmond: Microsoft; [citado 31 dic 2026]. Disponible en: [learn.microsoft.com](https://learn.microsoft.com/es-es/dax/divide-function-dax)
9. Microsoft. Función TOTALYTD (DAX) [Internet]. Redmond: Microsoft; [citado 31 dic 2026]. Disponible en: [learn.microsoft.com](https://learn.microsoft.com/es-es/dax/totalytd-function-dax)
10. Microsoft. Sugerencias para diseñar un panel de Power BI excelente [Internet]. Redmond: Microsoft; [citado 31 dic 2026]. Disponible en: [learn.microsoft.com](https://learn.microsoft.com/es-es/power-bi/create-reports/service-dashboards-design-tips)
11. Microsoft. Introducción a los paneles para los diseñadores de Power BI [Internet]. Redmond: Microsoft; [citado 31 dic 2026]. Disponible en: [learn.microsoft.com](https://learn.microsoft.com/es-es/power-bi/create-reports/service-dashboards)
12. Microsoft. Características del servicio Power BI por tipo de licencia [Internet]. Redmond: Microsoft; 2026 [citado 31 dic 2026]. Disponible en: [learn.microsoft.com](https://learn.microsoft.com/es-es/power-bi/fundamentals/service-features-license-type)
13. Microsoft. Establecer alertas de datos en el servicio Power BI [Internet]. Redmond: Microsoft; [citado 31 dic 2026]. Disponible en: [learn.microsoft.com](https://learn.microsoft.com/es-es/power-bi/create-reports/service-set-data-alerts)
14. Microsoft. Publicación en web desde Power BI [Internet]. Redmond: Microsoft; [citado 31 dic 2026]. Disponible en: [learn.microsoft.com](https://learn.microsoft.com/es-es/power-bi/collaborate-share/service-publish-to-web)
15. Microsoft. Microsoft Certified: Asociado Analista de Datos de Power BI [Internet]. Redmond: Microsoft; actualizado 20 abr 2026 [citado 31 dic 2026]. Disponible en: [learn.microsoft.com](https://learn.microsoft.com/es-es/credentials/certifications/data-analyst-associate/)
