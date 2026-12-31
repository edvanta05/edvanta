# Cursos de validación de métodos analíticos: ICH Q2(R2) y Q14 explicadas

Validar un método es probar, con datos y criterios fijados antes, que mide lo que debe medir. Para aprenderlo en español, Edvanta tiene un curso de cinco unidades y 33 clases con estadística y casos; la primera unidad es gratis. La ICH ofrece además siete módulos gratuitos en inglés sobre las guías Q2(R2) y Q14.

> **En resumen**
>
> - En la Q2(R2) vigente, la linealidad es una de las formas de demostrar la respuesta dentro del rango. No es obligatorio que todo sea una línea recta.
> - La robustez se estudia durante el desarrollo, antes de validar.
> - Un coeficiente de 0,999 no prueba que un método sea lineal. Hay que mirar los residuos.
> - Los métodos de farmacopea no se validan desde cero, pero sí se comprueban con tu producto.

## Cursos comparados

| Curso | Cuándo te conviene | Idioma | Precio |
|---|---|---|---|
| [Validación de Métodos Analíticos](/curso-de-validacion-de-metodos-analiticos) | Quieres el tema completo, con diseño experimental y métodos microbiológicos | Español | COP 120.000 los primeros 7 días, luego 171.000 |
| [Control de Calidad de Medicamentos](/curso-de-control-de-calidad-de-medicamentos) | Todavía no conoces las técnicas ni las especificaciones | Español | COP 120.000 los primeros 7 días, luego 171.000 |
| [Estudios de Estabilidad](/curso-de-estudios-de-estabilidad-de-medicamentos) | Trabajas con métodos indicadores de estabilidad | Español | COP 100.000 los primeros 7 días, luego 143.000 |
| [Validaciones y Calificaciones](/curso-de-validaciones-y-calificaciones) | Necesitas la visión de toda la planta | Español | COP 120.000 los primeros 7 días, luego 171.000 |
| [Módulos de la ICH](https://ich.org/training-materials/q2-r2-q14-training/) | Lees inglés y ya manejas lo básico | Inglés | Gratis |
| A Complete Guide to Analytical Method Validation | Tema específico, según su título | Confírmalo en la página | [Ver en Udemy](https://trk.udemy.com/OYEVNr) |
| Detailed Introduction to Pharmaceutical Analysis | Introducción, según su título | Confírmalo en la página | [Ver en Udemy](https://trk.udemy.com/m4196a) |

Los cuatro primeros son de Edvanta e incluyen el certificado. Los siete módulos de la ICH están fechados en julio de 2025 [1]. Udemy no permitió consultar sus páginas el 31 de diciembre de 2026: antes de pagar, revisa que el curso explique la versión R2 y no la anterior.

## ¿Validar, verificar o comparar?

| Situación | Qué se hace |
|---|---|
| Creaste un método o cambiaste uno a fondo | Validación completa |
| Vas a usar un método de farmacopea por primera vez con tu producto | Verificación: confirmar, por ejemplo, que los excipientes no interfieren |
| Usas pH, pérdida por secado o química húmeda de farmacopea | No requiere verificación |
| Cambió de forma importante el método, la fórmula del producto o la síntesis del activo | Revalidación |

Las tres últimas filas vienen del numeral 16 de la Resolución 3619 de 2013 [2]. Conocerlo te ahorra trabajo y discusiones. Si el método pasa a otro laboratorio, el camino es la [transferencia](/articulos/cursos-gratis-transferencia-de-tecnologia).

## Qué se demuestra, según el tipo de prueba

| Característica | Identidad | Impurezas (cuantitativa) | Prueba límite | Valoración |
|---|---|---|---|---|
| Especificidad | Sí | Sí | Sí | Sí |
| Respuesta en el rango | No | Sí | No | Sí |
| Límite inferior | No | Cuantificación | Detección | No |
| Exactitud | No | Sí | No | Sí |
| Precisión | No | Sí | No | Sí |

Es un resumen de la tabla 1 de la ICH Q2(R2) [3]. Fíjate en la valoración: **no** pide límite de detección. Ponerlo en tu protocolo «por si acaso» solo te da más trabajo.

### Los mínimos que recomienda la guía

- **Linealidad:** cinco concentraciones distribuidas en el rango.
- **Exactitud:** por ejemplo, tres concentraciones con tres réplicas cada una.
- **Repetibilidad:** nueve determinaciones en el rango, o seis al 100 %.
- **Rango de una valoración:** por lo general, de 80 a 120 % del contenido declarado.

Todos salen de la Q2(R2) [3].

## La trampa del 0,999

Datos ficticios. Este es un HPLC con cinco niveles:

| Concentración (%) | 50 | 75 | 100 | 125 | 150 |
|---|---|---|---|---|---|
| Área medida | 497 | 749 | 990 | 1.219 | 1.436 |
| Diferencia con la recta | −11,6 | +5,6 | +11,8 | +6,0 | −11,8 |

El coeficiente de determinación es 0,9991. Parece perfecto. Pero mira la última fila: negativo, positivo, positivo, positivo, negativo. Eso no es azar, es una **curva**. El detector empieza a saturarse.

La ICH pide justamente revisar si los residuos siguen un patrón [3]. ¿La solución? Diluir más, estrechar el rango o usar un modelo no lineal bien justificado. Lo que no sirve es escribir «R² mayor que 0,999, cumple» y seguir.

## Exactitud: no te quedes en el promedio

Otro ejemplo ficticio, con recuperaciones en tres niveles:

| Nivel | Recuperaciones (%) | Promedio |
|---|---|---|
| 80 % | 98,9 · 99,4 · 99,1 | 99,1 |
| 100 % | 100,2 · 99,6 · 100,1 | 100,0 |
| 120 % | 100,6 · 100,9 · 100,3 | 100,6 |

El promedio general es 99,9 % y el intervalo de confianza del 95 % va de 99,4 a 100,4 %. Con un criterio de 98 a 102 %, cumple.

Ahora lee la tercera columna de arriba abajo. La recuperación sube con la concentración. Cumple, sí, pero un buen analista lo anota y busca la causa antes de que se vuelva un problema.

La Q2(R2) pide informar la exactitud con su intervalo de confianza, no solo el promedio [3]. Hay enfoques que van más lejos y juntan exactitud y precisión en un solo perfil. Un estudio con azitromicina lo hizo con límites de ±5 % [4].

## Q14: lo que pasa antes de validar

La guía ICH Q14 trata del desarrollo del método. Acepta un enfoque mínimo, el tradicional, y uno mejorado, más sistemático [5]. Su idea más útil es escribir primero qué necesitas del método y después escoger la técnica. Si ese es tu trabajo, lee la guía de [cursos de desarrollo analítico](/articulos/cursos-gratis-desarrollo-analitico).

## Protocolo en una página

1. Método, producto y uso previsto.
2. Características que se evalúan y por qué.
3. Diseño: niveles, réplicas, días y analistas.
4. Criterios de aceptación, con fecha **anterior** al primer análisis.
5. Equipos, estándares y placebo.
6. Qué se hará si algo no cumple.
7. Cálculos y programa usado.

El punto 4 es el que más se incumple. Un criterio escogido después de ver los datos no prueba nada.

Para el punto 7, una hoja de cálculo verificada es suficiente al comienzo. Si quieres automatizar, el curso de [Python](/curso-de-python) de Edutin es en español y tiene contenido gratis.

> **Aviso de afiliados:** algunos enlaces de esta página son de afiliado; si te inscribes a través de ellos, Edvanta puede recibir una comisión sin costo adicional para ti. Edvanta no administra los cursos de Udemy, Edutin ni de la ICH. Confirma precio y certificado en cada plataforma.

## Preguntas frecuentes

### ¿Hay cursos de validación de métodos analíticos gratis?

Los módulos de la ICH son gratuitos y están en inglés. En Edvanta es gratis la primera unidad; el curso completo, con certificado, es pago.

### ¿Qué guía rige la validación de métodos?

La referencia internacional es la ICH Q2(R2), de 2023. En Colombia, la Resolución 3619 de 2013 exige que los procedimientos analíticos sean adecuados para su uso y que eso se demuestre con validación [2].

### ¿Qué diferencia hay entre validar y verificar?

Validar demuestra que un método nuevo funciona. Verificar confirma que un método ya validado funciona en tu laboratorio y con tu muestra.

### ¿Qué es un método indicador de estabilidad?

El que mide el principio activo sin que lo confundan sus productos de degradación. Lo explicamos en [cursos de estudios de estabilidad](/articulos/cursos-gratis-estudios-de-estabilidad).

### ¿Cuánta estadística necesito?

Promedio, desviación estándar, regresión lineal, residuos e intervalos de confianza. Con eso entiendes la mayoría de los informes.

## Siguiente paso

Busca un informe de validación de tu laboratorio y grafica los residuos de la linealidad. Es un ejercicio de diez minutos y te dirá más que el coeficiente de correlación.

## Referencias

1. International Council for Harmonisation. Q2(R2)/Q14: validation of analytical procedures and analytical procedure development: training material [Internet]. Ginebra: ICH; 2025 [citado 31 dic 2026]. Disponible en: [ich.org](https://ich.org/training-materials/q2-r2-q14-training/)
2. Colombia. Ministerio de Salud y Protección Social. Resolución 3619 de 2013, por la cual se expide el Manual de Buenas Prácticas de Laboratorio de Control de Calidad de Productos Farmacéuticos y su guía de evaluación [Internet]. Bogotá: Minsalud; 2013 [citado 31 dic 2026]. Disponible en: [normograma.invima.gov.co](https://normograma.invima.gov.co/normograma/compilacion/docs/resolucion_minsaludps_3619_2013.htm)
3. International Council for Harmonisation. ICH harmonised guideline: validation of analytical procedures Q2(R2) [Internet]. Ginebra: ICH; 2023 [citado 31 dic 2026]. Disponible en: [database.ich.org](https://database.ich.org/sites/default/files/ICH_Q2%28R2%29_Guideline_2023_1130.pdf)
4. El-Ghaly W, Elouari A, Zaari Lambarki L, Ahid S, El Kamli T, Benmoussa A, et al. Full Validation of an HPLC-UV Analytical Method for Azithromycin Quantification Using Comparative Approaches: Total Error and ISO-GUM for Assessment of Uncertainty. J AOAC Int. 2025;108(4):506-518. doi: [10.1093/jaoacint/qsaf044](https://doi.org/10.1093/jaoacint/qsaf044). PMID: [40280891](https://pubmed.ncbi.nlm.nih.gov/40280891/).
5. International Council for Harmonisation. ICH harmonised guideline: analytical procedure development Q14 [Internet]. Ginebra: ICH; 2023 [citado 31 dic 2026]. Disponible en: [database.ich.org](https://database.ich.org/sites/default/files/ICH_Q14_Guideline_2023_1116.pdf)
