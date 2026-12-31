# Cursos de Python para farmacia: análisis de datos, automatización y quimioinformática

Para aprender Python desde cero y en español, el curso de Edutin Academy es un buen inicio: el contenido es gratis, dura unas cinco semanas y solo pagas si quieres el certificado. Enseña el lenguaje, no farmacia. Por eso esta guía te muestra qué practicar después con datos de temperatura, calidad y estabilidad.

> **En resumen**
>
> - Empieza por variables, ciclos y funciones; luego pasa a pandas, la librería para trabajar con tablas.
> - Con nueve líneas de código ya puedes encontrar temperaturas fuera de rango.
> - Los certificados de Google e IBM en Coursera están en inglés y toman varios meses.
> - Un script personal no reemplaza un sistema validado en una empresa regulada.

## Cursos de Python comparados

| Curso | Qué enseña | Idioma y nivel | Tiempo anunciado | Enlace |
|---|---|---|---|---|
| [Python](/curso-de-python) | Variables, condicionales, ciclos, funciones y objetos | Español, desde cero | 5 semanas | [Ver en Edutin](https://edutin.com/sh-16658) |
| [SQL Server](/curso-de-sql-server) | Crear tablas y consultar bases de datos | Español | 4 semanas | [Ver en Edutin](https://edutin.com/sh-16657) |
| [IBM Data Analyst](/curso-de-certificado-profesional-de-ibm-data-analyst) | Análisis de datos; programa de 11 cursos | Inglés, principiante | 4 meses a 10 horas semanales | [Ver en Coursera](https://imp.i384100.net/NGPydV) |
| [Google Advanced Data Analytics](/curso-de-certificado-profesional-de-analisis-avanzado-de-datos) | Estadística y modelos; programa de 7 cursos | Inglés, avanzado | 6 meses a 10 horas semanales | [Ver en Coursera](https://imp.i384100.net/WOKQjA) |
| [Statistics, Biostatistics and Data Analysis from Scratch](/curso-de-statistics-biostatistics-and-data-analysis-from-scratch) | Estadística, según su título | Confírmalo en la página | Sin verificar | [Ver en Udemy](https://trk.udemy.com/bky9zm) |

En Edutin el contenido es gratis y el certificado se paga. Udemy no permitió revisar su página el 31 de diciembre de 2026. El curso de Edutin no incluye pandas en su programa: lo aprenderás después, con práctica.

**¿Y el tutorial oficial de Python?** Está traducido al español y es gratuito. Pero su primera página aclara que se escribió para programadores nuevos en Python, no para quien nunca ha programado [1]. Úsalo como segunda lectura.

## Tu primer script útil: neveras fuera de rango

Tienes registros de temperatura de dos neveras que deben estar entre 2 y 8 °C. Los datos son inventados; el código lo ejecutamos y funciona.

```python
import pandas as pd

datos = pd.DataFrame({
    "nevera": ["N1", "N1", "N1", "N2", "N2", "N2"],
    "hora": ["08:00", "14:00", "20:00", "08:00", "14:00", "20:00"],
    "temp": [4.1, 5.0, 4.6, 6.9, 8.7, 9.2],
})

fuera = datos[(datos["temp"] < 2) | (datos["temp"] > 8)]
print(fuera)
print(datos.groupby("nevera")["temp"].agg(["mean", "max"]))
```

El resultado dice dos cosas. La nevera N2 estuvo fuera de rango a las 14:00 y a las 20:00. Su promedio fue 8,3 °C y su máximo 9,2 °C, mientras que N1 nunca pasó de 5,0 °C.

Léelo por partes:

- `DataFrame` es una tabla, como una hoja de Excel.
- El símbolo `|` significa «o»: menor que 2 **o** mayor que 8.
- `groupby` junta las filas de cada nevera y calcula sobre ellas.

Cuando lo entiendas, cambia la primera parte por `pd.read_excel("registros.xlsx")` y ya trabajas con tu archivo.

## Un segundo proyecto: ver una tendencia de estabilidad

Caso ficticio. Un lote se analiza durante 18 meses. El límite inferior es 95,0 % del contenido declarado.

| Meses | 0 | 3 | 6 | 9 | 12 | 18 |
|---|---|---|---|---|---|---|
| Contenido (%) | 100,2 | 99,6 | 99,3 | 98,5 | 98,1 | 96,9 |

Una regresión lineal da una pérdida de 0,18 puntos por mes. La recta llegaría a 95 % después del mes 28. Pero esa no es la respuesta correcta.

La guía ICH Q1 pide buscar el momento en que **el límite de confianza del 95 %**, y no la recta, cruza el criterio de aceptación [2]. Con estos datos eso ocurre antes: en el mes 26 todavía cumple y en el 27 ya no. La diferencia es la incertidumbre de tener pocos puntos.

Dos advertencias. Extrapolar más allá de los datos tiene condiciones en la guía. Y la versión final de ICH Q1 se adoptó en noviembre de 2026; muchos cursos siguen enseñando la antigua Q1E. Si quieres entender el tema antes de programarlo, revisa el curso de [Estudios de Estabilidad de Medicamentos](/curso-de-estudios-de-estabilidad-de-medicamentos) de Edvanta. La primera unidad es gratis; el curso completo cuesta COP 100.000 los primeros siete días y COP 143.000 después, con certificado.

## ¿Dónde se usa Python en farmacia?

| Área | Tarea concreta | Herramienta |
|---|---|---|
| Servicio farmacéutico | Unir los consumos mensuales de varias sedes | pandas |
| Calidad | Ver tendencias de resultados y desviaciones | pandas, Matplotlib |
| Farmacia clínica | Automatizar un puntaje de riesgo | Python y una interfaz web |
| Investigación | Calcular propiedades de moléculas | RDKit |
| Farmacoepidemiología | Analizar bases de dispensación | pandas, statsmodels |

La tercera fila tiene un ejemplo publicado. Un equipo creó con Python una calculadora web que estima el riesgo de la medicación a partir de los fármacos y la función renal; voluntarios de ocho países hicieron 383 cálculos de prueba [3].

RDKit, por su parte, es un conjunto de herramientas de código abierto para quimioinformática que se maneja desde Python [4]. Tiene sentido si trabajas en [descubrimiento de fármacos](/articulos/cursos-gratis-descubrimiento-de-farmacos); si estás en un hospital, déjalo para después.

## Cinco reglas para no meterte en problemas

1. **Protege los datos.** La información de salud es un dato sensible según la Ley 1581 de 2012 [5]. Practica con datos inventados.
2. **No toques el archivo original.** Lee una copia y guarda el resultado con otro nombre.
3. **Comprueba a mano.** Toma cinco filas y calcula el resultado con calculadora. Si no coincide, el error está en tu código.
4. **Anota la versión** de Python y de las librerías. Un resultado que no se puede repetir no sirve.
5. **No uses tu script para liberar un lote.** En un entorno regulado, primero hay que validarlo. La guía de [validación de sistemas computarizados](/articulos/cursos-gratis-csv-gamp5) te explica cómo.

La inteligencia artificial puede escribir código por ti, y la guía de [cursos de Claude Code](/articulos/cursos-de-claude-code) te muestra cómo. Aplica igual la regla 3: si no puedes comprobarlo, no lo uses.

## Ruta de ocho semanas

| Semanas | Qué hacer | Prueba de que aprendiste |
|---|---|---|
| 1 a 5 | Curso de Python de Edutin | Escribes una función sin copiarla |
| 6 | Repetir el ejemplo de las neveras con 100 filas inventadas | Encuentras los valores fuera de rango |
| 7 | Leer un Excel, agrupar y hacer un gráfico | Entregas un informe de una página |
| 8 | Consultas básicas de SQL | Extraes una tabla sin pedir ayuda |

Si tu trabajo es sobre todo mostrar tableros, puede que te sirva más [Power BI para farmacia](/articulos/cursos-gratis-power-bi-farmacia). Si vas a estudiar pacientes y tratamientos, sigue con la [evidencia del mundo real](/articulos/cursos-gratis-evidencia-del-mundo-real).

> **Aviso de afiliados:** algunos enlaces de esta página son de afiliado; si te inscribes a través de ellos, Edvanta puede recibir una comisión sin costo adicional para ti. Edvanta no administra los cursos de Edutin, Coursera ni Udemy. Confirma precio y certificado en cada plataforma.

## Preguntas frecuentes

### ¿Para qué sirve Python en farmacia?

Para unir y limpiar tablas, encontrar datos fuera de rango, hacer gráficos y repetir un informe sin copiar y pegar. En investigación también permite trabajar con estructuras químicas.

### ¿Hay un curso de Python gratis en español?

Sí. En Edutin Academy el contenido se estudia sin pagar y el certificado tiene costo. Confirma las condiciones al inscribirte.

### ¿Cuánto tiempo toma aprender?

El curso inicial está estimado en cinco semanas. Para resolver una tarea real de tu trabajo, calcula dos o tres meses con práctica semanal.

### ¿Python o Excel?

Excel es suficiente para una tabla pequeña que miras una vez. Python conviene cuando repites la misma tarea cada mes o cuando el archivo es muy grande.

### ¿Qué aprendo primero, Python o SQL?

Si los datos te llegan en Excel, Python. Si están en una base de datos de la empresa, SQL.

## Siguiente paso

Escoge una tarea que hagas todos los meses en Excel y escribe en una hoja los pasos exactos. Esa lista es el guion de tu primer programa.

## Referencias

1. Python Software Foundation. El tutorial de Python [Internet]. Beaverton: Python Software Foundation; 2026 [citado 31 dic 2026]. Disponible en: [docs.python.org](https://docs.python.org/es/3/tutorial/index.html)
2. International Council for Harmonisation. ICH Q1: stability testing of drug substances and drug products. Final guideline, step 4 [Internet]. Ginebra: ICH; 17 nov 2026 [citado 31 dic 2026]. Disponible en: [ich.org](https://ich.org/wp-content/uploads/2026/11/ICH_Q1_Step4_FinalGuideline_2026_1222.pdf)
3. Bertalan Á, Angyal V, Domján P, Sædder EA, Király G, Erdélyi L, et al. Development of an Artificial Intelligence Powered Medication Risk Score Calculator Application. Basic Clin Pharmacol Toxicol. 2025;137(4):e70109. doi: [10.1111/bcpt.70109](https://doi.org/10.1111/bcpt.70109). PMID: [40976950](https://pubmed.ncbi.nlm.nih.gov/40976950/).
4. RDKit. An overview of the RDKit [Internet]. RDKit documentation; 2026 [citado 31 dic 2026]. Disponible en: [rdkit.org](https://www.rdkit.org/docs/Overview.html)
5. Colombia. Congreso de la República. Ley 1581 de 2012, por la cual se dictan disposiciones generales para la protección de datos personales [Internet]. Bogotá: Congreso de la República; 2012 [citado 31 dic 2026]. Disponible en: [secretariasenado.gov.co](http://www.secretariasenado.gov.co/senado/basedoc/ley_1581_2012.html)
