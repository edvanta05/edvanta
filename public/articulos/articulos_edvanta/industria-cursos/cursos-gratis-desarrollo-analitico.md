# Cursos de desarrollo analítico: perfil analítico objetivo, ICH Q14, ICH Q2(R2) y ciclo de vida del método

Un curso de desarrollo analítico debe enseñarte a decidir qué necesitas medir antes de escoger la técnica, a encontrar qué condiciones alteran el resultado y a dejar listo el método para validarlo. En español puedes empezar por Validación de Métodos Analíticos, de Edvanta: es pago, con la primera unidad gratis.

> **En resumen**
>
> - La ICH Q14 trata del desarrollo del método y la ICH Q2(R2), de su validación. Ambas se adoptaron el 1 de noviembre de 2023.
> - El perfil analítico objetivo se escribe primero: propósito, atributo que se mide y desempeño que se necesita.
> - La robustez se estudia al desarrollar, no cuando el método ya falló en otro laboratorio.
> - No encontramos un curso en español dedicado solo a la ICH Q14. La combinación útil es un curso de validación más la lectura de la guía, que se descarga sin costo.

> **Curso recomendado: [Validación de Métodos Analíticos](/curso-de-validacion-de-metodos-analiticos).** Aprendes a fijar parámetros de desempeño, diseñar los experimentos y sustentar un método indicador de estabilidad. Le sirve al químico farmacéutico que desarrolla, valida o transfiere métodos en el laboratorio. Son 5 unidades y 20 horas. Cuesta COP 120.000 en tus primeros 7 días desde la inscripción y 171.000 después; la primera unidad es gratis. Incluye certificado verificable de educación informal.

## ¿Qué curso de desarrollo analítico te conviene?

| Curso | Qué te aporta | Idioma | Qué se paga |
|---|---|---|---|
| [Validación de Métodos Analíticos](/curso-de-validacion-de-metodos-analiticos) (Edvanta) | Parámetros de desempeño, diseño experimental, estadística y métodos indicadores de estabilidad | Español | Primera unidad gratis. COP 120.000 los primeros 7 días, luego 171.000 |
| [Estudios de Estabilidad](/curso-de-estudios-de-estabilidad-de-medicamentos) (Edvanta) | Protocolo, métodos indicadores y evaluación estadística | Español | Primera unidad gratis. COP 100.000 los primeros 7 días, luego 143.000 |
| [Control de Calidad de Medicamentos](/curso-de-control-de-calidad-de-medicamentos) (Edvanta) | Especificaciones, técnicas instrumentales y resultados fuera de especificación | Español | Primera unidad gratis. COP 120.000 los primeros 7 días, luego 171.000 |
| [Buenas Prácticas de Laboratorio](/curso-de-buenas-practicas-de-laboratorio-bpl) (Edvanta) | Metrología, estándares e integridad de datos | Español | Primera unidad gratis. COP 120.000 los primeros 7 días, luego 171.000 |
| [Pharmaceutical Quality Control](/curso-de-pharmaceutical-quality-control) | Control de calidad, según su título | Confírmalo en la página | [Ver en Udemy](https://trk.udemy.com/Gbq356) |
| [Introduction to Pharmaceutics and Biopharmaceutics](/curso-de-introduction-to-pharmaceutics-and-biopharmaceutics) | Base farmacéutica, según su título; no es un curso de análisis | Confírmalo en la página | [Ver en Udemy](https://trk.udemy.com/n4bJ3R) |

Udemy no permitió consultar sus páginas el 31 de diciembre de 2026. Por eso no describimos el temario ni el certificado de esos dos cursos.

Antes de pagar cualquier capacitación, busca tres palabras en el programa: *analytical target profile*, *robustness* y *design of experiments*. Si no aparecen, el curso enseña a validar o a operar equipos, no a desarrollar.

## Paso 1: escribe el perfil antes de prender el equipo

El perfil analítico objetivo (ATP, por su sigla en inglés) describe para qué sirve el método, qué atributo mide y qué desempeño necesita. De ahí sale la técnica, y no al revés. Presentarlo a la autoridad es opcional, pero ayuda a sustentar los cambios posteriores [1].

Un ejemplo ficticio para una tableta de 50 mg:

| Elemento | Perfil |
|---|---|
| Propósito | Valorar el activo en liberación y en estabilidad |
| Especificación | 95,0 % a 105,0 % de lo declarado |
| Rango que se debe informar | 80 % a 120 % de lo declarado |
| Exactitud | Sesgo máximo de 1 % |
| Precisión intermedia | Desviación estándar de 1 % o menos |
| Selectividad | Separar el activo de excipientes y productos de degradación |

El rango no es capricho: para la valoración de un producto, la ICH Q2(R2) propone de 80 % a 120 % del contenido declarado, y para uniformidad de contenido, de 70 % a 130 % [2].

### ¿Por qué exigir una precisión de 1 % y no de 2 %?

Haz la cuenta. Supón un lote que de verdad contiene 98 %, un método sin sesgo y un resultado único. El límite inferior es 95 %.

- Con una desviación estándar de 1 %, el límite queda a tres desviaciones. El lote bueno «falla» en el 0,1 % de los análisis.
- Con una de 2 %, queda a una desviación y media. Falla en el 6,7 %, es decir, uno de cada quince.

Es un cálculo nuestro con la distribución normal. Muestra lo que un perfil evita: investigaciones de resultados fuera de especificación que nacen del método y no del producto.

## Paso 2: escoge cuánto vas a estudiar el método

La ICH Q14 acepta dos caminos [1]:

- **Enfoque mínimo.** Es el tradicional y sigue siendo válido. Fija condiciones y puntos de operación.
- **Enfoque mejorado.** Agrega, según haga falta, evaluación de riesgos, experimentos de una o varias variables, y rangos demostrados para los parámetros que importan.

¿Qué ganas con el segundo? Flexibilidad. Moverse dentro de un rango aprobado se gestiona en el sistema de calidad de la empresa; salirse de él exige comunicarlo a la autoridad [1]. Un estudio de caso publicado por investigadores de la FDA advierte, eso sí, que ese potencial sigue sin aprovecharse porque no está claro cómo usar los datos de desarrollo [3]. En Colombia, confirma con el INVIMA cómo se tramita el cambio antes de contar con esa ventaja.

## Paso 3: busca lo que rompe el método

La robustez es la capacidad de cumplir en el uso normal. Se prueba con variaciones deliberadas, y lo usual es hacerlo en el desarrollo. Si ya la evaluaste ahí, no tienes que repetirla en la validación [1].

Mira este ensayo ficticio. El criterio del método es una resolución de 2,0 o más entre el activo y su impureza principal:

| Cambio | Resolución |
|---|---|
| Condición nominal (pH 3,0; 30 °C) | 2,8 |
| pH 2,8 | 2,7 |
| pH 3,2 | 1,6 |
| Temperatura 27 °C | 2,9 |
| Temperatura 33 °C | 2,6 |

La temperatura casi no importa. El pH hacia arriba, sí: con 0,2 unidades de más el método deja de separar. Tienes tres salidas: mover el valor nominal a 2,9, fijar una tolerancia estrecha al preparar la fase móvil, o cambiar el buffer. Lo que no sirve es escribir «ajustar el pH» sin límites y esperar que el analista de la noche adivine.

La resolución entre ese par también debe quedar en la prueba de aptitud del sistema, que forma parte del procedimiento [1]. En la guía de [cursos de HPLC](/articulos/cursos-gratis-hplc) explicamos cómo leerla.

## Paso 4: comprueba que el método ve la degradación

Un método indicador de estabilidad detecta los cambios de los atributos relevantes durante el almacenamiento. Para demostrarlo se incluyen muestras con productos de degradación: contaminadas a propósito, sometidas a estrés o envejecidas [2].

¿Hasta dónde degradar? No había acuerdo. Una revisión con datos de diez compañías propone dos finales posibles: alcanzar un porcentaje de degradación definido o aplicar una cantidad fija de estrés, aunque la molécula no se degrade [4]. Llevar todo al 50 % solo produce impurezas que nunca verás en un estante.

Cuidado con copiar métodos de la literatura. Una revisión de 143 estudios sobre combinaciones a dosis fija encontró pruebas explícitas de pureza de pico en el 53,8 % y balance de masa en el 11,9 %. Casi la mitad tenía inconsistencias en el reporte [5].

## Paso 5: valida y sigue mirando

Con lo anterior resuelto, la validación confirma en lugar de sorprender. Los parámetros y criterios están en la guía de [cursos de validación de métodos analíticos](/articulos/cursos-gratis-validacion-metodos-analiticos). Después, el perfil se conserva y sirve para vigilar el método y para juzgar si uno nuevo es equivalente [1].

Lleva una carta de control con la resolución, el factor de cola y el resultado de una muestra control. Una tendencia lenta en la resolución avisa que la columna o el pH están cambiando, semanas antes del primer resultado dudoso.

## Errores que salen caros

- Escoger la técnica porque es la que hay libre y escribir el perfil después.
- Variar un factor en el papel y no en el laboratorio.
- Probar la robustez con la muestra más fácil y no con la que trae impurezas.
- Entregar el método a otro sitio sin contar qué falló durante el desarrollo.

> **Aviso de afiliados:** algunos enlaces de esta página son de afiliado; si te inscribes a través de ellos, Edvanta puede recibir una comisión sin costo adicional para ti. Edvanta no administra los cursos de Udemy. Confirma precio, idioma y certificado en la plataforma.

## Preguntas frecuentes

### ¿Qué es la guía ICH Q14?

Es la guía internacional sobre desarrollo de procedimientos analíticos que se usan para liberar y estudiar la estabilidad de medicamentos comerciales. Complementa la ICH Q2(R2), que cubre la validación [1].

### ¿Qué diferencia hay entre desarrollar y validar un método?

Desarrollar es diseñar el método y entender qué lo afecta. Validar es demostrar, con criterios fijados de antemano, que sirve para su propósito. Los datos del desarrollo se pueden usar en la validación [1].

### ¿El enfoque mejorado de la ICH Q14 es obligatorio?

No. La guía dice que el enfoque mínimo sigue siendo aceptable y que puedes aplicar solo algunos elementos del mejorado [1].

### ¿Hay cursos gratis de desarrollo analítico con certificado?

No conocemos uno en español. En Edvanta es gratis la primera unidad; el curso completo es pago e incluye el certificado, que es de educación informal. Las guías ICH sí son gratuitas.

### ¿Quién puede trabajar en desarrollo analítico?

Químicos farmacéuticos, químicos y profesionales afines con bases de cromatografía y estadística. Un proyecto propio de robustez, aunque sea con un método sencillo, muestra más que una lista de cursos.

## Siguiente paso

Toma un método que uses hoy y escribe su perfil en seis líneas, como el del ejemplo. Si no puedes llenar la fila de precisión, ya sabes qué dato te falta y qué unidad del curso estudiar primero.

Para hacerlo con guía, empieza por la primera unidad gratis de [Validación de Métodos Analíticos](/curso-de-validacion-de-metodos-analiticos). El curso completo cuesta COP 120.000 en tus primeros 7 días.

## Referencias

1. International Council for Harmonisation. ICH harmonised guideline: analytical procedure development Q14 [Internet]. Ginebra: ICH; 2023 [citado 31 dic 2026]. Disponible en: [database.ich.org](https://database.ich.org/sites/default/files/ICH_Q14_Guideline_2023_1116.pdf)
2. International Council for Harmonisation. ICH harmonised guideline: validation of analytical procedures Q2(R2) [Internet]. Ginebra: ICH; 2023 [citado 31 dic 2026]. Disponible en: [database.ich.org](https://database.ich.org/sites/default/files/ICH_Q2%28R2%29_Guideline_2023_1130.pdf)
3. Kirkpatrick D, Gupta N, Gopalaswamy R, Kolhatkar R, Hudson-Davis M, Keire D. The Role of Enhanced Analytical Procedure Development in Facilitating Post-Approval Changes Via Established Conditions. AAPS J. 2025;27(2):61. doi: [10.1208/s12248-025-01037-6](https://doi.org/10.1208/s12248-025-01037-6). PMID: [40087229](https://pubmed.ncbi.nlm.nih.gov/40087229/).
4. Zelesky T, Baertschi SW, Foti C, Allain LR, Hostyn S, Franca JR, et al. Pharmaceutical Forced Degradation (Stress Testing) Endpoints: A Scientific Rationale and Industry Perspective. J Pharm Sci. 2023;112(12):2948-2964. doi: [10.1016/j.xphs.2023.09.003](https://doi.org/10.1016/j.xphs.2023.09.003). PMID: [37690775](https://pubmed.ncbi.nlm.nih.gov/37690775/).
5. Abu Alrub M. Stability-indicating reversed-phase liquid chromatography for fixed-dose combination pharmaceutical products: A systematic review and critical appraisal. J Pharm Sci. 2027;116(1):104586. doi: [10.1016/j.xphs.2026.104586](https://doi.org/10.1016/j.xphs.2026.104586). PMID: [42998790](https://pubmed.ncbi.nlm.nih.gov/42998790/).
