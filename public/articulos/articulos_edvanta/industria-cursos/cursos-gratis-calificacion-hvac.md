# Cursos de calificación de HVAC y áreas limpias para la industria farmacéutica

Un curso de calificación HVAC te enseña a leer un informe de aire: cambios por hora, presiones, filtros y partículas. No necesitas ser ingeniero. Como químico farmacéutico de calidad, validación o producción, te toca decidir si un área se puede usar. Compara los cursos y practica con el informe de una sala que casi cumple.

> **En resumen**
>
> - El sistema de aire se califica con las mismas cuatro etapas que un equipo: DQ, IQ, OQ y PQ.
> - En estériles, la norma colombiana pide de 10 a 15 pascales entre áreas de distinto grado y prueba de fugas de los filtros HEPA cada 6 a 12 meses.
> - Una sala puede pasar el conteo de partículas y aun así tener dos hallazgos.
> - Para la base de calificación en español: Validaciones y Calificaciones, de Edvanta, COP 120.000 en los primeros siete días.

## Cursos de HVAC y áreas limpias comparados

| Curso | Te conviene si… | Precio | Ver |
|---|---|---|---|
| **Validaciones y Calificaciones**, Edvanta | Escribes, ejecutas o apruebas protocolos | COP 120.000 los primeros 7 días; COP 171.000 después | [Ver el curso](/curso-de-validaciones-y-calificaciones) |
| **BPM en la Industria Farmacéutica**, Edvanta | Necesitas entender la planta completa | Igual | [Ver el curso](/curso-de-bpm-en-la-industria-farmaceutica) |
| **Central de Mezclas**, Edvanta | Trabajas con preparaciones estériles en un hospital | Igual | [Ver el curso](/curso-de-central-de-mezclas) |
| HVAC Design for Cleanroom Facilities | Te interesa el diseño del sistema, según su título | Confírmalo en la página | [Ver en Udemy](https://trk.udemy.com/Ag5xzN) |

En los de Edvanta la primera unidad es gratis y el certificado, de educación informal, está incluido.

**¿Cuál comprar?** Si vas a revisar informes de calificación, Validaciones y Calificaciones. Ninguno de los cursos de Edvanta es de ingeniería de aire: te preparan para exigir, revisar y decidir, no para calcular ductos. Si tu trabajo es diseñar la instalación, busca un curso técnico como el de Udemy y confirma antes el temario.

## Qué pide la norma en Colombia

El manual de BPM de la Resolución 1160 de 2016 trae, para productos estériles, valores que conviene saber de memoria [1]:

| Qué se mide | Qué dice |
|---|---|
| Presión entre áreas de distinto grado | De 10 a 15 pascales, aproximadamente |
| Presión entre áreas del mismo grado | Mínimo 5 pascales |
| Cambios de aire en grados B, C y D | La guía de inspección pregunta por 20 o más por hora, o un número adecuado y justificado |
| Fugas en filtros HEPA instalados | Cada 6 meses recomendado, máximo 12 |
| Velocidad en flujo unidireccional (grado A) | De 0,36 a 0,54 m/s, como referencia |
| Recuperación después de trabajar | Alrededor de 15 a 20 minutos |

Estos son los límites de partículas de 0,5 micras por metro cúbico, según la misma norma [1]:

| Grado | En reposo | En operación |
|---|---|---|
| A | 3.520 | 3.520 |
| B | 3.520 | 352.000 |
| C | 352.000 | 3.520.000 |
| D | 3.520.000 | No definido |

«En reposo» es con los equipos funcionando y sin personas. «En operación», con el personal y el proceso.

¿Y fuera de Colombia? El Anexo 1 europeo pide 10 pascales como mínimo entre grados distintos, y recalificar cada 6 meses los grados A y B y cada 12 los C y D [2]. Para productos **no estériles**, la referencia es la guía de la OMS sobre sistemas de aire [3]. No copies los números de estériles en una planta de tabletas sin analizar el riesgo.

## Caso resuelto: una sala grado C que casi cumple

Datos ficticios. La sala mide 6,0 × 4,5 × 2,7 metros y se comunica con un pasillo grado D. El proveedor entrega este informe con la frase «CUMPLE»:

| Prueba | Resultado |
|---|---|
| Caudal de aire | 1.380 m³ por hora |
| Presión en la sala | 27 pascales |
| Presión en el pasillo | 19 pascales |
| Partículas de 0,5 micras, en reposo | 286.000 por m³ |
| Recuperación | 17 minutos |
| Fugas en filtros | Sin fugas |

### Paso 1: calcula los cambios de aire

- Volumen: 6,0 × 4,5 × 2,7 = **72,9 m³**.
- Cambios por hora: 1.380 ÷ 72,9 = **18,9**.

Está por debajo de 20. No es una falla automática, porque la norma admite otro número si es adecuado y se justifica. Pero el informe no trae justificación. Para llegar a 20 harían falta 20 × 72,9 = **1.458 m³ por hora**.

### Paso 2: resta las presiones

27 − 19 = **8 pascales**. Entre un grado C y uno D se esperan de 10 a 15. Primer hallazgo claro.

El proveedor había escrito «presión positiva: cumple». Era cierto y no bastaba.

### Paso 3: compara lo demás

- Partículas: 286.000 es menos que 352.000. **Cumple.**
- Recuperación: 17 minutos. **Cumple.**
- Filtros sin fugas. **Cumple.** Verifica la fecha y que se haya probado también el marco.

### Paso 4: decide

> **Conclusión:** la sala no se aprueba para uso. La diferencia de presión con el pasillo (8 pascales) está por debajo de lo exigido y los cambios de aire (18,9 por hora) no tienen justificación. Se abre desviación, se solicita ajuste del caudal y se repiten presiones, cambios de aire, partículas y recuperación.

¿Por qué repetir partículas, si habían pasado? Porque al mover el caudal cambia el comportamiento de toda la sala.

### Lo que hace bueno a un revisor

No fue saber de ventiladores. Fue hacer una división, una resta y leer la norma. El informe decía «CUMPLE» y nadie había hecho las cuentas.

## Tres preguntas para el proveedor antes de contratar

Un buen informe empieza en la cotización. Pregunta:

1. ¿El informe trae los datos crudos y los certificados de calibración de los instrumentos, o solo la palabra «cumple»?
2. ¿Contra qué documento comparan? Debe decir la resolución colombiana o tu especificación, no solo «ISO».
3. ¿Qué hacen si una prueba falla? La respuesta que buscas es «le avisamos ese mismo día», no «ajustamos y repetimos».

## Qué pruebas revisar en cada etapa

- **DQ.** El diseño define grado, presiones y dirección del aire de cada sala.
- **IQ.** Los filtros instalados son los comprados, los sensores están calibrados y los planos coinciden con la realidad.
- **OQ.** Caudal, presiones, fugas, flujo con humo, temperatura, humedad y alarmas.
- **PQ.** Partículas y microbiología con el personal trabajando, durante varios días.

Si estos términos son nuevos para ti, empieza por la guía de [calificación de equipos](/articulos/cursos-gratis-validacion-de-equipos).

## Después de calificar: vigilar

Calificar muestra que el sistema puede funcionar. Vigilar muestra que funciona hoy. Revisa:

1. **Presión con alarma** y un límite que alguien haya justificado.
2. **Qué pasa al abrir la puerta.** ¿Cuánto tarda en volver? La alarma debe avisar sin sonar todo el día.
3. **Tendencia, no solo el dato.** Una presión que baja 1 pascal cada mes anuncia un filtro saturado.
4. **Control de cambios** antes de mover un equipo grande o un muro.
5. **Resultados microbiológicos.** La guía de [microbiología farmacéutica](/articulos/cursos-gratis-microbiologia-farmaceutica) explica cómo investigar un resultado fuera de límite.

## Plan de dos semanas

- **Días 1 a 3.** Consigue el plano de presiones de tu planta y dibuja con flechas hacia dónde va el aire.
- **Días 4 a 7.** Toma un informe viejo y recalcula cambios de aire y diferencias de presión.
- **Días 8 a 11.** Escribe una conclusión de cinco líneas como la del ejemplo.
- **Días 12 a 14.** Propón un límite de alerta para una sala y defiéndelo con datos.

> **Aviso de afiliados:** algunos enlaces de esta página son de afiliado; si te inscribes a través de ellos, Edvanta puede recibir una comisión sin costo adicional para ti. Edvanta no administra los cursos de Udemy. Confirma idioma, precio y certificado en su página.

## Preguntas frecuentes

### ¿Qué significa HVAC?

Son las siglas en inglés de calefacción, ventilación y aire acondicionado.

### ¿Cómo se calculan los cambios de aire por hora?

Divides el caudal de aire, en metros cúbicos por hora, entre el volumen de la sala, en metros cúbicos.

### ¿Cada cuánto se prueban los filtros HEPA?

En estériles, la norma colombiana recomienda cada 6 meses y no pasar de 12. También después de cambiar o reparar el filtro.

### ¿Qué norma clasifica las áreas limpias?

La ISO 14644, a la que remite la Resolución 1160 de 2016. Los grados A, B, C y D vienen de las normas de fabricación de estériles.

### ¿Hay cursos gratis de HVAC farmacéutico?

En Edvanta es gratis la primera unidad de cada curso. El curso completo, con certificado, es pago.

## Siguiente paso

Busca el último informe de tu área y haz las dos cuentas: la división y la resta. Después empieza la primera unidad gratis de [Validaciones y Calificaciones](/curso-de-validaciones-y-calificaciones). El curso completo cuesta COP 120.000 en los primeros siete días e incluye certificado.

## Referencias

1. Colombia. Ministerio de Salud y Protección Social. Resolución 1160 de 2016, por la cual se establecen los manuales de Buenas Prácticas de Manufactura y las guías de inspección de laboratorios o establecimientos de producción de medicamentos [Internet]. Diario Oficial 49.840; 10 abr 2016 [citado 31 dic 2026]. Disponible en: [normograma.invima.gov.co](https://normograma.invima.gov.co/normograma/compilacion/docs/resolucion_minsaludps_1160_2016.htm)
2. Comisión Europea. EudraLex, volumen 4: good manufacturing practice, Annex 1: manufacture of sterile medicinal products [Internet]. Bruselas: Comisión Europea; 2022 [citado 31 dic 2026]. Disponible en: [health.ec.europa.eu](https://health.ec.europa.eu/document/download/e05af55b-38e9-42bf-8495-194bbf0b9262_en?filename=20220825_gmp-an1_en_0.pdf)
3. World Health Organization. Guidelines on heating, ventilation and air-conditioning systems for non-sterile pharmaceutical products. En: WHO Expert Committee on Specifications for Pharmaceutical Preparations: fifty-second report. WHO Technical Report Series, No. 1010, Annex 8 [Internet]. Ginebra: WHO; 2018 [citado 31 dic 2026]. Disponible en: [cdn.who.int](https://cdn.who.int/media/docs/default-source/medicines/norms-and-standards/guidelines/production/trs1010-annex8-who-gmp-heating-ventilation-airconditioning.pdf)
