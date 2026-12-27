# Cursos por producto: visitadores médicos y pacientes

Diseño del 26-dic-2026. Datos de los cursos: `scripts/datos/cursos-de-producto.mjs`. Migración: `api/migrations/277_cursos_de_producto.sql` (se genera con `node scripts/generar-cursos-de-producto.mjs`). Temarios con los títulos exactos: `docs/temarios/*-para-visitadores-medicos.md` y `docs/temarios/*-para-pacientes.md`.

## El enfoque

Cada producto de la carpeta «Lanzamiento de productos» tiene dos cursos sobre la misma molécula:

| | Curso para visitadores médicos | Curso para pacientes |
|---|---|---|
| Dónde vive | En el aula, para instituciones: el laboratorio, la distribuidora o el operador asigna el curso a su fuerza de visita (`aula_assignments`, destino `empresa`). Lo lista la página para instituciones. | En Edvanta Contigo, el programa de pacientes. Lo lista la página del programa. |
| Público en la base | `profesionales` | `pacientes` |
| Área | `Visita Médica por Producto` | `Mi Tratamiento` |
| Estructura | 4 unidades × 3 clases × 30 min (6 horas) | 3 unidades × 3 clases × 20 min (3 horas) |
| Certificado | COP 60.000, como los demás cursos para profesionales | Gratis |
| Tono | Científico. Norma Vancouver, fuentes de los últimos cinco años. | Lenguaje sencillo, educativo y neutral. |

Las dos áreas nuevas sirven para que cada página pida solo lo suyo: `/api/cursos-edvanta?area=Visita Médica por Producto` y `?publico=pacientes&area=Mi Tratamiento`. Profesionales y pacientes nunca se listan juntos.

Todos los cursos nacen en **borrador**. Se publican cuando sus clases estén escritas y Karla las haya revisado.

## Por qué nombran la molécula y no la marca

1. **El repositorio es público.** El material de la carpeta de Drive marcado BORRADOR (matriz de claims, mapas competitivos, precios, plan de marketing, cartillas internas) es confidencial y no entra aquí.
2. **La norma lo pide.** La publicidad de un medicamento de venta con fórmula solo puede ir en publicaciones de distribución restringida, dirigidas exclusivamente a profesionales en medicina y odontología. Debe identificar el principio activo con su nombre genérico y citar siempre su bibliografía. Queda prohibida en medios masivos, plataformas digitales, mensajería y redes sociales (Decreto 334 de 2022, art. 11, que derogó el art. 79 del Decreto 677 de 1995). Un curso abierto en edvanta.co no es una publicación restringida, así que enseña la molécula y no promociona una marca.
3. **Un curso de marca va en el aula de la empresa.** Si el laboratorio quiere el módulo de su marca (su registro, su presentación, sus mensajes aprobados), ese módulo se crea como curso de empresa (`kind = 'empresa'`). Solo lo ven las personas que el laboratorio inscribe.

## Reglas para escribir las clases

- **Plantilla.** La misma de las escuelas: `docs/PLANTILLA-CLASE.md` y `contenido/experiencias/<clave>/`. Cada clase tiene caso inicial, lectura citada, figuras CC BY de artículos de PMC, mapa, tablas o flujos, pausas, ejemplo resuelto, práctica, caso y repaso. Se valida con `node scripts/generar-migracion-experiencias.mjs <clave> validar`.
- **Fuentes.** Artículos de 2021 a 2026 leídos en PubMed o en el texto completo de PMC, y la ficha técnica del producto. Una cifra de un estudio anterior a 2021 solo entra si sigue siendo la referencia y se cita a través de una revisión o guía reciente que la recoge.
- **Imágenes.** Solo CC0, CC BY o CC BY-SA, científicas y sin caras reconocibles. Se sacan del conjunto Open Access de PMC.
- **Indicación.** Solo lo aprobado en la ficha técnica. Un uso fuera de indicación se nombra como tal, nunca como mensaje de visita.
- **Pacientes.** Para el público se usa la denominación común y no se comparan marcas. Edvanta no diagnostica, no prescribe y no cambia dosis. Cada clase con síntomas de alarma remite a urgencias. Un curso para pacientes queda en noindex hasta que Karla lo revise y quede anotado en `src/data/revisionClinica.js`.

## Los productos

| Producto (carpeta) | Molécula del curso | Situación regulatoria leída en la ficha | Qué cuidar |
|---|---|---|---|
| Liraglutida Pen | Liraglutida 6 mg/mL, pluma de 18 mg/3 mL | Sin registro INVIMA todavía: se prepara por la ruta de comparabilidad de biológicos (Decreto 1782 de 2014). | No se puede promocionar la marca antes del registro: el Decreto 334 de 2022, art. 16.1, prohíbe divulgar información no aprobada en el registro sanitario. El curso enseña la molécula con la evidencia publicada. Los dos esquemas de dosis (diabetes tipo 2 y manejo del peso) son un riesgo de error de medicación. |
| Lidocaína parches 5 % | Lidocaína 700 mg en parche de 10 × 14 cm | Registro por completar en la ficha (revisión de mayo de 2025). | Indicación: dolor neuropático localizado. Según la posología de la ficha, el parche se retira a las 8 horas como máximo, no se usan más de 4 parches consecutivos en la misma área y el tratamiento se reevalúa a las 2 a 4 semanas. **La ficha se contradice en dos puntos.** La posología dice «adultos y niños a partir de 12 años», pero la sección de población pediátrica dice que no hay datos de seguridad ni eficacia en menores de 18 años. La farmacocinética habla de una «dosis máxima recomendada» de 3 parches simultáneos durante 12 horas, que no es la posología de la sección 4.2. Hay que aclarar ambos puntos con el titular antes de escribir la unidad 2. |
| Metoprolol 25, 50, 100 y 200 mg ER | Metoprolol succinato de liberación prolongada | Número de registro por completar en el material. | Diferenciar succinato y tartrato. Titulación en falla cardiaca cada dos semanas. Nunca suspender de golpe. |
| Vitamina D | Colecalciferol 5.000 UI | Reg. INVIMA 2024M-0021281, venta con fórmula médica. | Es medicamento, no suplemento. No prometer beneficios extraóseos que los grandes ensayos no muestran. Riesgo de hipercalcemia. |
| Dapoxetina | Dapoxetina 30 y 60 mg | Reg. INVIMA 2019M-0019135 y 2019M-0019134. | Salud sexual: lenguaje clínico y respetuoso. Prueba ortostática previa, riesgo de síncope y contraindicaciones cardiacas y psiquiátricas. |
| Bexaroteno | Bexaroteno 75 mg | Medicamento vital no disponible (Decreto 481 de 2004). | Un vital no disponible se define por ser indispensable e irremplazable y por no estar disponible en el país (Decreto 481 de 2004, art. 2). La visita es de información científica para el especialista. Exige anticoncepción y controles de lípidos y tiroides. |
| Adimod | Pidotimod 400 mg/7 mL | Medicamento vital no disponible (Decreto 481 de 2004). | La calidad de la evidencia es baja a moderada: el curso la enseña a leer con espíritu crítico. |
| Interferón alfa-2b magistral gotas | Interferón alfa-2b 5 MUI/5 mL, colirio magistral | Preparación magistral de la Central de Mezclas de la Universidad de Antioquia. | Una preparación magistral atiende la prescripción de un paciente individual y es de dispensación inmediata (Decreto 2200 de 2005, art. 3, modificado por el Decreto 2330 de 2006). No es un producto que se promocione: la visita es de información científica. Su uso en neoplasia escamosa de la superficie ocular es «según la literatura», no una indicación de registro. |
| Cosméticos y Relax Elixir | Cosméticos; el aceite relajante es el caso | NSO NSOC04479-21CO (Decisión 516 de la CAN), vigente hasta el 24-feb-2028. | Un cosmético no puede atribuirse efectos terapéuticos. Con el salicilato de metilo, el alcanfor y el mentol hay que cuidar a los niños y la piel lesionada. Antes de escribir esta unidad hay que leer el texto de la Decisión 516, que no está en el normograma del INVIMA. |

## Activos visuales

Las infografías de cada producto se arman con la fábrica de `docs/infografias/DISENO.md`: el contenido vive en `contenido/infografias/<producto>.mjs` y la misma pieza sale en web, cuadrado, vertical y A4. Liraglutida ya tiene seis piezas en borrador, cuatro para pacientes y dos para la carpeta de visita. Las piezas nombran la molécula y no usan la paleta del laboratorio: el producto no tiene registro INVIMA y los canales abiertos no admiten publicidad de un medicamento de venta con fórmula.

## Pendientes de verificar antes de publicar

1. **Ficha de la lidocaína en parche.** Resolver con el titular las dos contradicciones de la tabla: la edad mínima y el número de parches y horas.
2. **Indicaciones aprobadas en Colombia.** Revisar en el CUM del INVIMA el registro de la liraglutida de referencia y el de cada molécula. Las clases de la unidad 4 citan lo que diga el registro.
3. **Decisión 516 de la CAN.** Leer su texto para la unidad 2 del curso de cosméticos.
4. **Resolución 1896 de 2023 frente al Decreto 334 de 2022.** Leídos los artículos 3, 7, 10, 11 y 21 de la resolución; la clase 1 de liraglutida ya los cita. Queda una duda para el área regulatoria: el parágrafo del artículo 11 del decreto prohíbe la información y la publicidad de venta con fórmula en «plataformas digitales» y «aplicaciones de mensajería instantánea», y el artículo 10 de la resolución permite la publicidad digital individualizada («mailing; mensaje de texto») y las plataformas con clave y validación del acceso. La clase lo presenta así y le pide al visitador consultar al área regulatoria antes de usar un canal digital. La unidad 4 de cada curso necesita la respuesta.
5. **¿Uno o dos cursos de cosméticos?** Hoy hay un solo par (cosméticos en general, con el aceite relajante como caso). Si la carpeta «Cosméticos» trae otros productos, se puede separar.

## Orden de escritura

1. Unidad 1 del curso de liraglutida para visitadores médicos: es el primer lanzamiento de la hoja de seguimiento. **Escrita** el 26-dic-2026: tres clases en `contenido/experiencias/liraglutida-visita-1/`, migración `278_clases_texto_liraglutida_visita_1.sql`, 7 figuras CC BY de PMC y 21 fuentes de 2021 a 2026: 19 artículos y páginas de la OMS, y dos normas. El curso sigue en borrador.
   Unidad 2 **escrita** el 26-dic-2026: farmacología, posología y titulación, y la pluma con su conservación. Son tres clases en `contenido/experiencias/liraglutida-visita-2/`, con la migración `279_clases_texto_liraglutida_visita_2.sql`. Usa 8 figuras CC BY de PMC y 20 fuentes de 2021 a 2026: 16 artículos, las dos fichas técnicas europeas de la liraglutida, una alerta de la EMA y una de la OMS. Las fichas se citan como información del producto de referencia; el texto nombra la molécula, no la marca. De la guía FITTER Forward (2025) solo se leyó el resumen de PubMed, porque el texto completo no está en un repositorio abierto. La clase cita únicamente lo que dice ese resumen.
   Unidad 3 **escrita** el 26-dic-2026: evidencia cardiovascular, evidencia en el manejo del peso y seguridad con farmacovigilancia. Está en `contenido/experiencias/liraglutida-visita-3/`, con la migración `281_clases_texto_liraglutida_visita_3.sql` y 6 figuras de acceso abierto. Los ensayos originales LEADER y SCALE no se abrieron: sus cifras se citan de la ficha técnica europea y de los artículos leídos.
   Unidad 4 **escrita** el 26-dic-2026: biosimilares, lo que se puede decir y proyecto final. Está en `contenido/experiencias/liraglutida-visita-4/`, con la migración `283_clases_texto_liraglutida_visita_4.sql` y 6 figuras CC BY de PMC. Con ella el curso para visitadores tiene sus 12 clases escritas y sigue en borrador. Antes de publicar falta: la revisión clínica y regulatoria, comparar las indicaciones europeas con el registro Invima de cada producto, y resolver qué canales digitales admite la norma (Decreto 334 de 2022 frente a la Resolución 1896 de 2023). Las normas se citaron por lecturas anteriores del repositorio; no se reabrieron.
2. Unidad 1 del curso de interferón alfa-2b en colirio para visitadores médicos: **escrita** el 26-dic-2026. Son tres clases en `contenido/experiencias/interferon-visita-1/`, con la migración `282_clases_texto_interferon_visita_1.sql` y 6 figuras de acceso abierto. El uso en la neoplasia escamosa se presenta siempre como «según la literatura»: el colirio es una preparación magistral, sin indicación de registro.
3. Unidad 2 del curso de interferón alfa-2b en colirio para visitadores médicos: **escrita** el 26-dic-2026. Son tres clases en `contenido/experiencias/interferon-visita-2/`, con la migración `284_clases_texto_interferon_visita_2.sql` y 6 figuras de acceso abierto. Cubre farmacología, preparación magistral y esquemas publicados. No se encontró la ficha técnica del colirio de la central de mezclas, así que las clases no dan una fecha límite de uso concreta: remiten a la etiqueta de quien prepara.
4. Las unidades 3 y 4 de interferón. Después, los dos cursos para pacientes.
5. Los demás productos, en el orden de la hoja «Seguimiento de productos».
6. La página para instituciones (`/instituciones/visitadores-medicos`) y la sección de cursos de «Mi tratamiento» en Edvanta Contigo, cuando haya cursos publicados que mostrar.
