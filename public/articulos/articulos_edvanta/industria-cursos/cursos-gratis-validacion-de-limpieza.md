# Cursos de validación de limpieza: límites, muestreo y peor caso

La validación de limpieza demuestra que un equipo compartido queda limpio de verdad antes de fabricar otro producto. En español, el curso de Validaciones y Calificaciones de Edvanta la incluye junto con equipos y procesos; la primera unidad es gratis. Para trabajar en el área necesitas, además, saber calcular un límite. Aquí lo haces paso a paso.

> **En resumen**
>
> - El límite de residuo debe partir de una evaluación toxicológica: la exposición diaria permitida, o PDE.
> - El criterio de 10 partes por millón puede ser seguro o peligroso; depende del medicamento.
> - «Se ve limpio» es necesario, pero casi nunca es suficiente.
> - Limpiar y analizar una y otra vez hasta que cumpla no es validar.

## ¿Qué curso de validación de limpieza elegir?

| Curso | Para qué te sirve | Idioma | Precio |
|---|---|---|---|
| [Validaciones y Calificaciones](/curso-de-validaciones-y-calificaciones) | Protocolo, equipos, procesos, limpieza y métodos | Español | COP 120.000 los primeros 7 días, luego 171.000 |
| [Validación de Métodos Analíticos](/curso-de-validacion-de-metodos-analiticos) | Demostrar que el método detecta el residuo | Español | COP 120.000 los primeros 7 días, luego 171.000 |
| [BPM en la Industria Farmacéutica](/curso-de-bpm-en-la-industria-farmaceutica) | Las bases, si vienes de otra área | Español | COP 120.000 los primeros 7 días, luego 171.000 |
| Cleaning Validation in Pharmaceutical Industry | Tema específico, según su título | Confírmalo en la página | [Ver en Udemy](https://trk.udemy.com/aNDvJo) |
| Validation Requirements for Pharmaceuticals | Validación en general, según su título | Confírmalo en la página | [Ver en Udemy](https://trk.udemy.com/rEWkvy) |

Los tres primeros son de Edvanta e incluyen certificado. Si quieres formar a un equipo, existe la [capacitación institucional en validaciones](/empresas/validaciones-y-calificaciones). Udemy no permitió consultar sus páginas el 31 de diciembre de 2026.

**Pregunta que separa un curso actualizado de uno viejo:** ¿explica cómo pasar de una PDE a un límite por centímetro cuadrado? Si solo enseña «10 ppm y una milésima de la dosis», se quedó atrás.

## De dónde salen los límites

En 1993, la guía de inspección de la FDA mencionaba valores que usaba la industria: 10 ppm, una milésima de la dosis terapéutica y ausencia de residuo visible [1]. Son fáciles de calcular, pero no miran qué tan tóxico es el medicamento.

Hoy la referencia europea es otra. El Anexo 15 dice que los límites de arrastre deben basarse en una evaluación toxicológica, y que también se fijan límites para los agentes de limpieza [2]. La **PDE** es la dosis que probablemente no causa daño aunque una persona la reciba todos los días de su vida [3].

¿Quién calcula la PDE? Un toxicólogo o alguien con esa formación, no el analista. Y dos empresas pueden llegar a valores distintos: al comparar cinco principios activos entre compañías, la diferencia fue menor de diez veces [4]. Guarda siempre el informe que respalda la tuya.

## Calcula un límite completo

Caso ficticio. Se fabricó el producto A y sigue el B.

- PDE de A: 0,1 mg al día.
- Lote de B: 100 kg, es decir, 100.000.000 mg.
- Dosis diaria máxima de B: 1.000 mg de tableta.
- Superficie compartida: 200.000 cm².

**Paso 1. Arrastre máximo permitido.** PDE × tamaño del lote ÷ dosis diaria: 0,1 × 100.000.000 ÷ 1.000 = **10.000 mg**.

**Paso 2. Límite por superficie.** 10.000 ÷ 200.000 = **0,05 mg por cm²**.

**Paso 3. Límite por hisopo.** Si el hisopo cubre 25 cm²: 0,05 × 25 = **1,25 mg**.

**Paso 4. Corrige por la recuperación.** Si el estudio demostró que el hisopo recoge el 80 %, lo máximo que puedes leer en el laboratorio es 1,25 × 0,80 = **1,0 mg**.

### Ahora compáralo con 10 ppm

Con 10 ppm, el arrastre máximo sería 10 mg por kg × 100 kg = 1.000 mg.

| Producto A | Límite por PDE | Límite por 10 ppm | ¿Cuál protege? |
|---|---|---|---|
| PDE de 0,1 mg al día | 10.000 mg | 1.000 mg | Los dos; 10 ppm es más estricto |
| PDE de 0,001 mg al día (muy potente) | 100 mg | 1.000 mg | Solo la PDE: 10 ppm permitiría diez veces más de lo seguro |

La segunda fila explica por qué cambió el criterio.

## Cómo escoger el peor caso

No se valida cada producto en cada equipo. Se agrupa y se escoge el más difícil. El Anexo 15 propone mirar solubilidad, facilidad de limpieza, toxicidad y potencia, y pide justificar la elección [2].

| Producto | Solubilidad en agua | Facilidad de limpieza | PDE | Puntaje (1 a 3 cada uno) |
|---|---|---|---|---|
| Uno | Alta (1) | Fácil (1) | 5 mg (1) | 3 |
| Dos | Muy baja (3) | Difícil (3) | 1 mg (2) | **8** |
| Tres | Media (2) | Fácil (1) | 0,01 mg (3) | 6 |

En este ejemplo inventado, el producto dos es el más difícil de retirar. Pero el límite más bajo lo pone el tres. Una buena estrategia usa los dos datos: limpiar como si fuera el dos y cumplir el límite del tres.

## Hisopo, enjuague y recuperación

El **hisopo** toma muestra directa de un punto difícil, como una válvula o una esquina. El **enjuague** llega adonde la mano no llega, pero puede diluir un residuo concentrado en un solo lugar. Lo normal es combinarlos.

En ambos casos hay que probar que la muestra recoge el residuo, en cada material en contacto con el producto [2]. La diferencia es grande. En un estudio, la recuperación fue de 64 % con hisopo en acero inoxidable y de 98 % con enjuague en PVC [5]. Si usas el dato del plástico para una olla de acero, tu cálculo queda mal.

## Lo que un inspector va a preguntar

- **¿Cuánto tiempo puede esperar el equipo sucio?** ¿Y limpio, antes de usarse? Los dos tiempos se definen con datos [2].
- **¿Cuántos lotes seguidos fabrican antes de la limpieza completa?** La campaña más larga debe estar cubierta.
- **¿Qué hicieron cuando un hisopo no cumplió?** «Se volvió a limpiar y cumplió» no es una respuesta: el Anexo 15 no acepta repetir hasta obtener el resultado [2].
- **¿Cuántos lotes validaron?** La guía colombiana de la Resolución 1160 de 2016 pregunta por tres lotes, en las mismas áreas y con los mismos equipos, cuando se trabaja por campaña [6].

La limpieza es solo una barrera. El diseño de las áreas, los flujos y el orden de fabricación también cuentan. La guía de [gestión de riesgos](/articulos/cursos-gratis-gestion-de-riesgos) te ayuda a decidir dónde poner más control.

## Plan de estudio de cuatro semanas

1. **BPM y contaminación cruzada.** Dibuja los equipos que comparten dos productos.
2. **Límites.** Repite el cálculo de esta página con otros números.
3. **Muestreo y método.** Escoge cinco puntos difíciles de un equipo y explica por qué.
4. **Protocolo.** Escribe dos páginas: objetivo, peor caso, límites, puntos, lotes y criterios.

Ese protocolo de práctica, con datos inventados, te sirve para mostrar en una entrevista.

> **Aviso de afiliados:** algunos enlaces de esta página son de afiliado; si te inscribes a través de ellos, Edvanta puede recibir una comisión sin costo adicional para ti. Edvanta no administra los cursos de Udemy. Confirma precio y certificado en cada plataforma.

## Preguntas frecuentes

### ¿Qué es la validación de limpieza?

Es la evidencia documentada de que un procedimiento de limpieza retira los residuos de producto, detergente y microorganismos hasta un nivel aceptable, de forma repetida.

### ¿Todavía se puede usar el criterio de 10 ppm?

Puede servir como un límite más estricto que el toxicológico. No debe ser la única justificación, porque con un principio activo muy potente permitiría demasiado residuo.

### ¿Basta con la inspección visual?

No. Es una parte importante, pero por lo general no se acepta como único criterio [2].

### ¿Hay un curso gratis de validación de limpieza?

En Edvanta es gratis la primera unidad de Validaciones y Calificaciones. El Anexo 15 y la guía de la EMA se descargan sin costo.

### ¿Cuándo se repite la validación?

Cuando cambian el producto, el equipo, el detergente o el procedimiento, y cuando la verificación de rutina muestra resultados malos. Si llega un producto nuevo, se evalúa si cambia el peor caso.

## Siguiente paso

Haz el cálculo con una PDE de 0,01 mg al día y el mismo lote. Si obtienes 0,125 mg por hisopo antes de corregir la recuperación, ya entiendes la parte más difícil.

## Referencias

1. U.S. Food and Drug Administration. Validation of cleaning processes (7/93). Guide to inspections [Internet]. Silver Spring: FDA; 1993 [citado 31 dic 2026]. Disponible en: [fda.gov](https://www.fda.gov/inspections-compliance-enforcement-and-criminal-investigations/inspection-guides/validation-cleaning-processes-793)
2. Comisión Europea. EudraLex, volumen 4: good manufacturing practice, Annex 15: qualification and validation [Internet]. Bruselas: Comisión Europea; 2015 [citado 31 dic 2026]. Disponible en: [health.ec.europa.eu](https://health.ec.europa.eu/system/files/2016-11/2015-10_annex15_0.pdf)
3. European Medicines Agency. Guideline on setting health based exposure limits for use in risk identification in the manufacture of different medicinal products in shared facilities. EMA/CHMP/CVMP/SWP/169430/2012 [Internet]. Londres: EMA; 2014 [citado 31 dic 2026]. Disponible en: [ema.europa.eu](https://www.ema.europa.eu/en/documents/scientific-guideline/guideline-setting-health-based-exposure-limits-use-risk-identification-manufacture-different-medicinal-products-shared-facilities_en.pdf)
4. Sehner C, Bernier T, Blum K, Clemann N, Glogovac M, Hawkins WA, et al. Comparison of permitted daily exposure (PDE) values for active pharmaceutical ingredients (APIs) - Evidence of a robust approach. Regul Toxicol Pharmacol. 2024;150:105649. doi: [10.1016/j.yrtph.2024.105649](https://doi.org/10.1016/j.yrtph.2024.105649). PMID: [38782234](https://pubmed.ncbi.nlm.nih.gov/38782234/).
5. Lamei Ramandi S, Asgharian R. Evaluation of Swab and Rinse Sampling Procedures and Recovery Rate Determination in Cleaning Validation Considering Various Surfaces, Amount and Nature of the Residues and Contaminants. Iran J Pharm Res. 2020;19(3):383-390. doi: [10.22037/ijpr.2020.1101173](https://doi.org/10.22037/ijpr.2020.1101173). PMID: [33680038](https://pubmed.ncbi.nlm.nih.gov/33680038/).
6. Colombia. Ministerio de Salud y Protección Social. Resolución 1160 de 2016, por la cual se establecen los manuales de Buenas Prácticas de Manufactura y las guías de inspección de laboratorios o establecimientos de producción de medicamentos [Internet]. Diario Oficial 49.840; 10 abr 2016 [citado 31 dic 2026]. Disponible en: [normograma.invima.gov.co](https://normograma.invima.gov.co/normograma/compilacion/docs/resolucion_minsaludps_1160_2016.htm)
