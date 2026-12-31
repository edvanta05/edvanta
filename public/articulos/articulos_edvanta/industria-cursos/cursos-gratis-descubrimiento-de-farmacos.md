# Cursos de descubrimiento de fármacos: blancos terapéuticos, cribado, optimización de líderes y herramientas computacionales

Los cursos de descubrimiento de fármacos que encontramos están en inglés, en Coursera, y son introductorios: explican el camino del blanco al candidato, no te enseñan química medicinal. Aquí los comparamos y te damos lo que esos cursos suelen dejar afuera: qué evidencia hace que un blanco funcione y por qué fallan tantos proyectos.

> **En resumen**
>
> - El camino es: elegir el blanco, validarlo, buscar compuestos activos, convertirlos en líderes y optimizarlos hasta un candidato.
> - Elegir bien el blanco es lo que más cambia el resultado: con respaldo genético humano, la probabilidad de éxito se multiplica por 2,6.
> - La regla de los cinco de Lipinski sigue siendo útil, pero el peso molecular de los medicamentos orales aprobados ha subido en veinte años.
> - La predicción de estructuras de proteínas valió el Nobel de Química de 2024 y mejora los resultados, pero no reemplaza el experimento.

> **Curso recomendado: [Terapias Dirigidas en Oncología](/curso-de-terapias-dirigidas-en-oncologia).** Aprendes cómo se pasa de un biomarcador a un anticuerpo o a un inhibidor de cinasa que ya se usa en pacientes. Le sirve al químico farmacéutico de oncología, farmacia hospitalaria o asuntos médicos; no enseña química medicinal. Son 5 unidades y 20 horas. Cuesta COP 100.000 en tus primeros 7 días desde la inscripción y 143.000 después; la primera unidad es gratis. Incluye certificado verificable de educación informal.

## ¿Qué curso de descubrimiento de fármacos te conviene?

| Curso | Qué cubre | Idioma y nivel | Qué se paga |
|---|---|---|---|
| Drug Discovery (Universidad de California en San Diego) | El proceso completo, en 6 módulos y unas 9 horas | Inglés, principiante | [Ver en Coursera](https://imp.i384100.net/OY5d7N) |
| Introduction to Small Molecule Drug Discovery & Development (Universidad de Ciudad del Cabo) | Descubrimiento, metabolismo, farmacocinética y seguridad, en 4 módulos | Inglés, principiante | [Ver en Coursera](https://imp.i384100.net/NGPyjK) |
| Drug Development (Universidad de California en San Diego) | Lo que viene después: fases clínicas y regulación estadounidense | Inglés, principiante | [Ver en Coursera](https://imp.i384100.net/R0ad7g) |
| [Terapias Dirigidas en Oncología](/curso-de-terapias-dirigidas-en-oncologia) (Edvanta) | Biomarcadores, anticuerpos e inhibidores de cinasas ya en uso clínico | Español | Primera unidad gratis. COP 100.000 los primeros 7 días, luego 143.000 |
| [Farmacología Oncológica](/curso-de-farmacologia-oncologica) (Edvanta) | Biología del cáncer y bases de la farmacología antineoplásica | Español | Primera unidad gratis. COP 100.000 los primeros 7 días, luego 143.000 |

Coursera permite ver gratis una parte del curso y cobra el resto y el certificado [1]. Para un químico farmacéutico en Colombia, la ruta sensata es empezar por los cursos en español, que explican los mecanismos con medicamentos que ya dispensas, y usar los de Coursera para el lenguaje del descubrimiento.

## ¿Qué pasa en cada etapa?

| Etapa | Pregunta | Qué se hace |
|---|---|---|
| Identificación del blanco | ¿Qué molécula del cuerpo participa en la enfermedad? | Genética humana, biología de la enfermedad, literatura |
| Validación | ¿Modificarla cambia algo? | Edición genética, modelos celulares y animales |
| Búsqueda de activos | ¿Qué compuestos actúan sobre el blanco? | Cribado de alto rendimiento, cribado virtual, fragmentos |
| De activo a líder | ¿Cuál vale la pena? | Química medicinal, selectividad, primeras propiedades ADME |
| Optimización | ¿Cómo mejoro potencia, selectividad y farmacocinética? | Relaciones estructura-actividad, métricas de eficiencia |
| Candidato | ¿Cuál pasa a estudios preclínicos formales? | Paquete integrado de datos |

## El dato que más debería cambiar tu criterio

De cada diez programas que llegan a la clínica, aproximadamente uno termina aprobado. Un análisis publicado en 2024 estimó que los mecanismos con respaldo genético humano tienen 2,6 veces más probabilidad de éxito que los que no lo tienen, y que esa ventaja crece cuando hay confianza en cuál es el gen causal [2].

Las cifras de éxito también dependen del área. Con datos de más de 400.000 registros de ensayos entre 2000 y 2015, oncología mostró una tasa de éxito del 3,4 %, y los ensayos que seleccionaban pacientes con biomarcadores tuvieron mejores probabilidades que los que no [3]. Traducción práctica: antes de preguntarte si la molécula es buena, pregúntate qué tan firme es la evidencia de que el blanco importa, y si sabes a quién tratar.

## Química medicinal: la regla de los cinco, con su letra pequeña

La regla dice que la absorción o la permeabilidad son más probablemente malas cuando hay más de 5 donadores de enlaces de hidrógeno, más de 10 aceptores, un peso molecular mayor de 500 o un logP calculado mayor de 5 [4].

Pero una revisión de dos décadas de medicamentos orales aprobados encontró que el logP y los donadores se mantuvieron, mientras que el peso molecular y los aceptores subieron de manera sustancial. Los autores llegan a cuestionar que exista algo así como una propiedad «de fármaco» [5]. Es decir: úsala como semáforo, no como muro.

Por eso en optimización se miran métricas que relacionan potencia con lipofilia. Subir la potencia agregando grasa a la molécula suele pasar factura en solubilidad, metabolismo y seguridad [6].

*Ejercicio ficticio.* Tienes dos compuestos para el mismo blanco:

| | Compuesto A | Compuesto B |
|---|---|---|
| Potencia (pIC50) | 8,0 | 7,2 |
| logP | 5,5 | 3,0 |
| Potencia menos logP | 2,5 | 4,2 |

A es unas seis veces más potente y, aun así, B puede ser mejor punto de partida, porque consigue su potencia con mucha menos lipofilia. No es una regla automática: la decisión también depende de la solubilidad, el metabolismo y la seguridad que se midan después.

## Lo que la computación hace y lo que no

El Nobel de Química de 2024 premió el diseño computacional de proteínas y la predicción de su estructura [7]. Para el descubrimiento, eso abrió blancos que antes no tenían estructura resuelta.

Una revisión de 2027 pone números: contra un receptor donde se probó de forma prospectiva, acoplar compuestos sobre un modelo predicho dio 60 % de aciertos frente a 22 % con un modelo por homología. Los mismos autores advierten que la flexibilidad de las proteínas, los cambios de forma al unirse un ligando y la predicción de afinidad siguen sin resolverse, y que las estructuras predichas necesitan validación experimental antes de guiar una síntesis [8].

Con las moléculas descubiertas con inteligencia artificial pasa algo parecido. Un primer análisis de empresas nativas en esta tecnología encontró 80 a 90 % de éxito en fase 1, muy por encima del promedio histórico, y alrededor de 40 % en fase 2, es decir, comparable al promedio, con pocos casos [9]. Diseñar moléculas con buenas propiedades es más fácil que acertarle a la biología.

Si quieres entrar por ese lado, empieza por la guía de [cursos de Python para farmacia](/articulos/cursos-gratis-python-para-farmacia) y, para lo que viene después del candidato, por la de [cursos de estudios preclínicos](/articulos/cursos-gratis-estudios-preclinicos).

## Un blanco «imposible» que dejó de serlo

Las mutaciones de RAS están presentes en más del 90 % de los adenocarcinomas de páncreas, y durante cuatro décadas se consideró que RAS no se podía atacar con medicamentos [10].

Daraxonrasib cambió esa historia. No se pega a RAS directamente: se une a la ciclofilina A y el complejo resultante bloquea las proteínas RAS. En un ensayo de fase 3 con pacientes ya tratados, la supervivencia global mediana fue de 13,2 meses frente a 6,7 con quimioterapia [11]. En Europa, el comité de la EMA lo recomendó el 15 de octubre de 2026 y la autorización se expidió el 16 de noviembre [12]. Lo contamos en la nota sobre la [recomendación del CHMP](/articulos/chmp-recomienda-daraxonrasib-para-cancer-pancreatico-metastasico).

Dos lecciones para quien estudia descubrimiento. La primera: «no se puede» a veces significa «todavía no sabemos cómo». La segunda: la resistencia aparece rápido, por amplificación de RAS, mutaciones secundarias y otras vías, y por eso ya se estudian combinaciones [10].

## Errores que cuestan años

- Enamorarse de la potencia y dejar para después la farmacocinética.
- Validar el blanco con un solo modelo celular.
- Tomar una estructura predicha como si fuera resuelta experimentalmente [8].
- No pensar en cómo se fabricará la molécula a escala.

> **Aviso de afiliados:** algunos enlaces de esta página son de afiliado; si te inscribes a través de ellos, Edvanta puede recibir una comisión sin costo adicional para ti. Edvanta no administra los cursos de Coursera. Confirma precio y certificado en la plataforma.

## Preguntas frecuentes

### ¿Qué es un blanco terapéutico?

Una molécula del cuerpo, casi siempre una proteína, sobre la que actúa el medicamento. Cuando hay evidencia genética humana de que ese blanco influye en la enfermedad, el programa tiene más probabilidad de llegar a aprobación [2].

### ¿Qué es la regla de los cinco de Lipinski?

Una guía que anticipa problemas de absorción oral según peso molecular, lipofilia y enlaces de hidrógeno [4]. Las propiedades de los medicamentos orales aprobados han cambiado desde entonces [5].

### ¿Qué diferencia hay entre un hit y un líder?

El activo o *hit* muestra actividad en un cribado. El líder, además, tiene selectividad y propiedades que justifican invertir en optimizarlo.

### ¿La inteligencia artificial ya descubre medicamentos sola?

No. Ayuda a predecir estructuras y a proponer moléculas. Las descubiertas con esta tecnología pasan bien la fase 1, pero en fase 2 rinden como el promedio histórico [9].

### ¿Hay cursos gratis de descubrimiento de fármacos con certificado?

No conocemos uno. En Coursera se ve gratis una parte y el certificado se paga [1]; en Edvanta es gratis la primera unidad.

## Siguiente paso

Elige un medicamento oncológico que conozcas y reconstruye su historia: cuál es el blanco, qué evidencia había de que importaba y qué ensayo lo aprobó. Hacer eso con tres medicamentos enseña más que repetir las etapas de memoria.

Para ver esos mecanismos en español, empieza por la primera unidad gratis de [Terapias Dirigidas en Oncología](/curso-de-terapias-dirigidas-en-oncologia). El curso completo cuesta COP 100.000 en tus primeros 7 días. Si buscas otra área, revisa [Farmacología del Sistema Nervioso Central](/curso-de-farmacologia-del-sistema-nervioso-central).

## Referencias

1. Hannan T. Introducing Coursera's new course preview experience: a more meaningful way to start learning [Internet]. Mountain View: Coursera; 2025 [citado 31 dic 2026]. Disponible en: [blog.coursera.org](https://blog.coursera.org/introducing-courseras-new-course-preview-experience/)
2. Minikel EV, Painter JL, Dong CC, Nelson MR. Refining the impact of genetic evidence on clinical success. Nature. 2024;629(8012):624-629. doi: [10.1038/s41586-024-07316-0](https://doi.org/10.1038/s41586-024-07316-0). PMID: [38632401](https://pubmed.ncbi.nlm.nih.gov/38632401/).
3. Wong CH, Siah KW, Lo AW. Estimation of clinical trial success rates and related parameters. Biostatistics. 2019;20(2):273-286. doi: [10.1093/biostatistics/kxx069](https://doi.org/10.1093/biostatistics/kxx069). PMID: [29394327](https://pubmed.ncbi.nlm.nih.gov/29394327/).
4. Lipinski CA, Lombardo F, Dominy BW, Feeney PJ. Experimental and computational approaches to estimate solubility and permeability in drug discovery and development settings. Adv Drug Deliv Rev. 2001;46(1-3):3-26. doi: [10.1016/s0169-409x(00)00129-0](https://doi.org/10.1016/s0169-409x%2800%2900129-0). PMID: [11259830](https://pubmed.ncbi.nlm.nih.gov/11259830/).
5. Shultz MD. Two Decades under the Influence of the Rule of Five and the Changing Properties of Approved Oral Drugs. J Med Chem. 2019;62(4):1701-1714. doi: [10.1021/acs.jmedchem.8b00686](https://doi.org/10.1021/acs.jmedchem.8b00686). PMID: [30212196](https://pubmed.ncbi.nlm.nih.gov/30212196/).
6. Johnson TW, Gallego RA, Edwards MP. Lipophilic Efficiency as an Important Metric in Drug Design. J Med Chem. 2018;61(15):6401-6420. doi: [10.1021/acs.jmedchem.8b00077](https://doi.org/10.1021/acs.jmedchem.8b00077). PMID: [29589935](https://pubmed.ncbi.nlm.nih.gov/29589935/).
7. The Royal Swedish Academy of Sciences. The Nobel Prize in Chemistry 2024: press release [Internet]. Estocolmo: Nobel Prize Outreach; 9 oct 2024 [citado 31 dic 2026]. Disponible en: [nobelprize.org](https://www.nobelprize.org/prizes/chemistry/2024/press-release/)
8. Pathak M. AlphaFold-driven structure-based drug discovery: Capabilities, benchmarks and limitations for medicinal chemistry. Eur J Med Chem. 2027;321(Pt 2):119442. doi: [10.1016/j.ejmech.2026.119442](https://doi.org/10.1016/j.ejmech.2026.119442). PMID: [42906387](https://pubmed.ncbi.nlm.nih.gov/42906387/).
9. Kp Jayatunga M, Ayers M, Bruens L, Jayanth D, Meier C. How successful are AI-discovered drugs in clinical trials? A first analysis and emerging lessons. Drug Discov Today. 2024;29(6):104009. doi: [10.1016/j.drudis.2024.104009](https://doi.org/10.1016/j.drudis.2024.104009). PMID: [38692505](https://pubmed.ncbi.nlm.nih.gov/38692505/).
10. Boilève A, Facchinetti F, Carné Trécesson S, Blanchet-Deverly S, Swales L, Smolenschi C, et al. RAS-targeted therapies in pancreatic cancer, a rapidly evolving field. Eur J Cancer. 2027;251:118225. doi: [10.1016/j.ejca.2026.118225](https://doi.org/10.1016/j.ejca.2026.118225). PMID: [43171787](https://pubmed.ncbi.nlm.nih.gov/43171787/).
11. O'Reilly EM, Wainberg ZA, Hendifar AE, Borad MJ, Pietrantonio F, Pant S, et al. Daraxonrasib or Chemotherapy in Previously Treated Metastatic Pancreatic Cancer. N Engl J Med. 2026;395(4):325-337. doi: [10.1056/NEJMoa2605555](https://doi.org/10.1056/NEJMoa2605555). PMID: [42223072](https://pubmed.ncbi.nlm.nih.gov/42223072/).
12. European Medicines Agency. Rasonque (daraxonrasib): EPAR [Internet]. Ámsterdam: EMA; 2026 [citado 31 dic 2026]. Disponible en: [ema.europa.eu](https://www.ema.europa.eu/en/medicines/human/EPAR/rasonque)
