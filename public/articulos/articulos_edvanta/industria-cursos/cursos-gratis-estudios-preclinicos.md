# Cursos de estudios preclínicos: farmacología de seguridad, toxicología y el paso a los ensayos en humanos

Un buen curso de estudios preclínicos cubre tres cosas: farmacología y toxicología, las guías ICH que dicen qué estudio va antes de cada ensayo clínico, y buenas prácticas de laboratorio. No encontramos uno en español que reúna las tres. Lo más cercano son cursos introductorios en inglés y capacitaciones por separado, que aquí comparamos.

> **En resumen**
>
> - Un estudio preclínico responde una pregunta concreta: si el compuesto hace lo que se espera, qué daña, a qué exposición y con qué dosis es prudente empezar en personas.
> - La ICH M3(R2) fija qué estudios se piden y de qué duración, según el ensayo clínico que sigue.
> - La dosis inicial en humanos se calcula. Abajo está el cálculo resuelto.
> - Las buenas prácticas de laboratorio para estos estudios no son las mismas de la Resolución 3619 de 2013.

> **Curso recomendado: [Buenas Prácticas de Laboratorio](/curso-de-buenas-practicas-de-laboratorio-bpl).** No es un curso de toxicología: te da la base de metrología, estándares, muestras e integridad de datos. Le sirve al químico farmacéutico que genera o revisa datos de laboratorio. Son 5 unidades y 20 horas. Cuesta COP 120.000 en tus primeros 7 días desde la inscripción y 171.000 después; la primera unidad es gratis. Incluye certificado verificable de educación informal.

## ¿Qué curso de estudios preclínicos te conviene?

| Curso | Qué cubre de esta etapa | Idioma y nivel | Qué se paga |
|---|---|---|---|
| Introduction to Small Molecule Drug Discovery & Development (Universidad de Ciudad del Cabo) | El más cercano: metabolismo, farmacocinética y seguridad de moléculas pequeñas, en 4 módulos | Inglés, principiante | [Ver en Coursera](https://imp.i384100.net/NGPyjK) |
| Drug Development (Universidad de California en San Diego) | Toca el paso a humanos; se concentra en las fases clínicas y la regulación de Estados Unidos | Inglés, principiante | [Ver en Coursera](https://imp.i384100.net/R0ad7g) |
| Drug Development Product Management (Universidad de California en San Diego) | Panorama de negocio, del descubrimiento a la comercialización, en 3 cursos | Inglés, principiante | [Ver en Coursera](https://imp.i384100.net/m4by6M) |
| [Buenas Prácticas de Laboratorio](/curso-de-buenas-practicas-de-laboratorio-bpl) (Edvanta) | Trazabilidad, metrología e integridad de datos en control de calidad. No enseña toxicología | Español | Primera unidad gratis. COP 120.000 los primeros 7 días, luego 171.000 |
| [Buenas Prácticas de Documentación](/curso-de-buenas-practicas-de-documentacion-farmaceutica) (Edvanta) | Registros y corrección de datos | Español | Primera unidad gratis. COP 120.000 los primeros 7 días, luego 171.000 |
| [Farmacología Cardiovascular](/curso-de-farmacologia-cardiovascular) (Edvanta) | Base para entender la seguridad cardiovascular | Español | Primera unidad gratis. COP 100.000 los primeros 7 días, luego 143.000 |

Coursera deja ver gratis una parte del curso y cobra el resto y el certificado [1].

## ¿Qué pregunta responde cada estudio?

| Estudio | Pregunta | Cuándo se necesita |
|---|---|---|
| Farmacología primaria | ¿Actúa sobre el blanco buscado? | Desde el principio |
| Farmacología de seguridad | ¿Altera el corazón, la respiración o el sistema nervioso central? | Antes de la primera persona [2] |
| Toxicidad de dosis repetida | ¿Qué órgano se daña y con qué exposición? | Antes de cada ensayo, con duración igual o mayor [3] |
| Genotoxicidad | ¿Daña el material genético? | Una prueba de mutación antes de dosis únicas; la batería completa antes de la fase 2 [3] |
| Carcinogenicidad | ¿Causa tumores con el uso largo? | Si el uso previsto lo requiere, para sustentar la autorización [3] |

La exposición importa tanto como la dosis. Si a la rata le diste mucho pero absorbió poco, el estudio no demuestra seguridad. Por eso la toxicocinética acompaña a los estudios de toxicidad.

## ¿Cuánto deben durar los estudios de toxicidad?

La regla general es una especie roedora y otra no roedora, por un tiempo igual o mayor que el ensayo en humanos [3]:

| Duración del ensayo clínico | Roedor | No roedor |
|---|---|---|
| Hasta 2 semanas | 2 semanas | 2 semanas |
| De 2 semanas a 6 meses | Igual al ensayo | Igual al ensayo |
| Más de 6 meses | 6 meses | 9 meses |

La tabla tiene notas y excepciones que debes leer en la guía. Practica con una pregunta: si quieres un ensayo de fase 2 de 12 semanas y solo tienes estudios de 4 semanas, ¿puedes arrancar? No con esos datos. Haz esa revisión antes de escribir el protocolo clínico, no después.

## De la rata a la primera persona: el cálculo

La FDA describe un método en cinco pasos. Se toma la dosis sin efectos adversos observados en cada especie, se convierte a dosis equivalente humana por superficie corporal, se elige la especie más apropiada y se divide por un factor de seguridad, que por defecto es 10 [4].

*Caso ficticio, con un compuesto inventado:*

| Paso | Rata | Perro |
|---|---|---|
| Dosis sin efecto adverso | 50 mg/kg | 10 mg/kg |
| Factor de conversión [4] | Dividir por 6,2 | Dividir por 1,8 |
| Dosis equivalente humana | 8,1 mg/kg | 5,6 mg/kg |

El perro resulta más sensible. Con él, 5,6 dividido por 10 da 0,56 mg/kg, unos 33 mg para un adulto de 60 kg. Es un máximo: se puede empezar por debajo. Fíjate en el error típico: dividir 50 mg/kg por 10 sin convertir por especie habría dado 5 mg/kg, casi nueve veces más.

El último paso es comparar con la dosis que ya produce efecto farmacológico. Si es menor, conviene bajar la inicial [4]. La EMA pide estimar ese nivel mínimo de efecto biológico, y recomienda que en cada grupo una sola persona reciba primero el producto [5]. Este ejercicio enseña el razonamiento. Una dosis real la define un equipo de toxicología y farmacología clínica, y la revisan un comité de ética y la autoridad.

## ¿Sirven los animales para predecir lo que pasará?

Sí, con límites. Un análisis de 3.290 medicamentos y más de 1,6 millones de eventos adversos confirmó que muchos hallazgos se trasladan a humanos, como la prolongación del QT y las arritmias en perros [6]. En cambio, un estudio de 2025 encontró que la coincidencia entre los efectos en roedores y en personas era baja, aunque los factores de seguridad habituales sí protegían en más del 95 % de los casos [7].

La regulación se mueve en esa dirección. En Estados Unidos, una ley eliminó la exigencia de estudios en animales para las licencias de productos biológicos [8]. En abril de 2025 la FDA anunció un plan para reducirlos en anticuerpos monoclonales y otros fármacos, con modelos computacionales, organoides y órganos en chip [9]. No es una prohibición. Otros autores piden prudencia: el cambio promete, pero no se puede apresurar [10].

## Dos «buenas prácticas de laboratorio» que se confunden

| | Estudios no clínicos | Control de calidad |
|---|---|---|
| Qué cubren | Estudios de seguridad que sustentan una solicitud | Análisis de productos farmacéuticos |
| Norma de referencia | En Estados Unidos, la parte 58 del título 21 [11]. En muchos países, los principios de la OCDE | En Colombia, la Resolución 3619 de 2013 [12] |
| Rasgo distintivo | Unidad de aseguramiento independiente de quienes hacen el estudio [11] | Se exige a laboratorios del fabricante y externos [12] |

Si una oferta de empleo dice «BPL», pregunta cuál. Haber trabajado en control de calidad ayuda, pero no equivale a experiencia en estudios de toxicología.

La etapa anterior está en la guía de [cursos de descubrimiento de fármacos](/articulos/cursos-gratis-descubrimiento-de-farmacos) y la siguiente, en la de [cursos de desarrollo de medicamentos](/articulos/cursos-gratis-desarrollo-de-medicamentos).

> **Aviso de afiliados:** algunos enlaces de esta página son de afiliado; si te inscribes a través de ellos, Edvanta puede recibir una comisión sin costo adicional para ti. Edvanta no administra los cursos de Coursera. Confirma precio y certificado en la plataforma.

## Preguntas frecuentes

### ¿Qué son los estudios preclínicos?

Son los estudios en células, modelos computacionales y animales que evalúan el efecto y la seguridad de un compuesto. Empiezan antes del primer ensayo en humanos y continúan en paralelo con las fases clínicas.

### ¿Cuánto duran los estudios de toxicidad antes de la fase 1?

Para ensayos de hasta dos semanas, la ICH M3(R2) recomienda estudios de dosis repetida de dos semanas en dos especies, una no roedora [3].

### ¿Los medicamentos ya no se prueban en animales?

Todavía se prueban. Estados Unidos admite alternativas y planea reducir las pruebas en algunos productos [9], pero la ICH M3(R2) sigue recomendando estudios en dos especies como regla general [3].

### ¿Hay cursos gratis de estudios preclínicos con certificado?

No hallamos uno con certificado gratuito. En Coursera el certificado se paga y en Edvanta es gratis solo la primera unidad. Las guías ICH, FDA y EMA que citamos se descargan sin costo.

### ¿Un químico farmacéutico puede trabajar en esta etapa?

Sí, por ejemplo en análisis de muestras, formulación para estudios, aseguramiento de calidad o asuntos regulatorios. Dirigir un estudio de toxicología suele pedir formación de posgrado.

## Siguiente paso

Descarga la ICH M3(R2) y ubica la tabla de duración de toxicidad. Luego toma un medicamento de uso crónico y escribe qué estudios habría necesitado. Si te pierdes en los términos, empieza por el curso de Ciudad del Cabo.

Si lo que te falta es la base de laboratorio en español, prueba la primera unidad gratis de [Buenas Prácticas de Laboratorio](/curso-de-buenas-practicas-de-laboratorio-bpl). El curso completo cuesta COP 120.000 en tus primeros 7 días.

## Referencias

1. Hannan T. Introducing Coursera's new course preview experience: a more meaningful way to start learning [Internet]. Mountain View: Coursera; 2025 [citado 31 dic 2026]. Disponible en: [blog.coursera.org](https://blog.coursera.org/introducing-courseras-new-course-preview-experience/)
2. International Council for Harmonisation. ICH harmonised tripartite guideline: safety pharmacology studies for human pharmaceuticals S7A [Internet]. Ginebra: ICH; 2000 [citado 31 dic 2026]. Disponible en: [database.ich.org](https://database.ich.org/sites/default/files/S7A_Guideline.pdf)
3. International Council for Harmonisation. ICH harmonised tripartite guideline: guidance on nonclinical safety studies for the conduct of human clinical trials and marketing authorization for pharmaceuticals M3(R2) [Internet]. Ginebra: ICH; 2009 [citado 31 dic 2026]. Disponible en: [database.ich.org](https://database.ich.org/sites/default/files/M3_R2__Guideline.pdf)
4. US Food and Drug Administration. Guidance for industry: estimating the maximum safe starting dose in initial clinical trials for therapeutics in adult healthy volunteers [Internet]. Rockville: FDA; 2005 [citado 31 dic 2026]. Disponible en: [fda.gov](https://www.fda.gov/media/72309/download)
5. European Medicines Agency. Guideline on strategies to identify and mitigate risks for first-in-human and early clinical trials with investigational medicinal products [Internet]. Londres: EMA; 2017 [citado 31 dic 2026]. Disponible en: [ema.europa.eu](https://www.ema.europa.eu/en/documents/scientific-guideline/guideline-strategies-identify-and-mitigate-risks-first-human-and-early-clinical-trials-investigational-medicinal-products-revision-1_en.pdf)
6. Clark M, Steger-Hartmann T. A big data approach to the concordance of the toxicity of pharmaceuticals in animals and humans. Regul Toxicol Pharmacol. 2018;96:94-105. doi: [10.1016/j.yrtph.2018.04.018](https://doi.org/10.1016/j.yrtph.2018.04.018). PMID: [29730448](https://pubmed.ncbi.nlm.nih.gov/29730448/).
7. Weitekamp CA, Paul Friedman K, Harrill AH, Auerbach S, Bandele O, Barton-Maclaren TS, et al. Quantitative and qualitative concordance between clinical and nonclinical toxicity data. Toxicol Sci. 2025;206(2):253-272. doi: [10.1093/toxsci/kfaf071](https://doi.org/10.1093/toxsci/kfaf071). PMID: [40378198](https://pubmed.ncbi.nlm.nih.gov/40378198/).
8. Kocadal K, Battal D, Saygi S. The future of toxicity testing: the emerging role of organ-on-a-chip platforms. Toxicol Res. 2026;42(2):149-170. doi: [10.1007/s43188-025-00327-7](https://doi.org/10.1007/s43188-025-00327-7). PMID: [41769371](https://pubmed.ncbi.nlm.nih.gov/41769371/).
9. US Food and Drug Administration. FDA announces plan to phase out animal testing requirement for monoclonal antibodies and other drugs [Internet]. Silver Spring: FDA; 10 abr 2025 [citado 31 dic 2026]. Disponible en: [fda.gov](https://www.fda.gov/news-events/press-announcements/fda-announces-plan-phase-out-animal-testing-requirement-monoclonal-antibodies-and-other-drugs)
10. Gerke S, Balamut J, Wagner JK. The FDA's plan to phase out animal testing. Trends Biotechnol. 2026;44(8):2178-2181. doi: [10.1016/j.tibtech.2025.12.011](https://doi.org/10.1016/j.tibtech.2025.12.011). PMID: [41571550](https://pubmed.ncbi.nlm.nih.gov/41571550/).
11. Legal Information Institute. 21 CFR part 58: good laboratory practice for nonclinical laboratory studies [Internet]. Ithaca: Cornell Law School; [citado 31 dic 2026]. Disponible en: [law.cornell.edu](https://www.law.cornell.edu/cfr/text/21/part-58)
12. Colombia. Ministerio de Salud y Protección Social. Resolución 3619 de 2013, por la cual se expide el Manual de Buenas Prácticas de Laboratorio de Control de Calidad de Productos Farmacéuticos y su guía de evaluación [Internet]. Bogotá: Minsalud; 2013 [citado 31 dic 2026]. Disponible en: [normograma.invima.gov.co](https://normograma.invima.gov.co/normograma/compilacion/docs/resolucion_minsaludps_3619_2013.htm)
