# Cursos de inteligencia artificial en la industria farmacéutica: usos reales, regulación y riesgos

No encontramos un curso de inteligencia artificial hecho para la industria farmacéutica regulada. Lo que hay son cursos generales de datos y documentos, más la lectura de lo que ya publicaron la FDA y la EMA. Esta guía compara lo disponible y te enseña a evaluar un modelo antes de dejarlo entrar en un proceso GMP.

> **En resumen**
>
> - La guía de la FDA sobre inteligencia artificial sigue siendo un borrador de enero de 2025: útil para trabajar, pero no es norma.
> - El nuevo anexo 22 de buenas prácticas de manufactura, sobre inteligencia artificial, todavía no se ha publicado en su versión final.
> - Lo que sí puedes aplicar ya: definir la pregunta, el contexto de uso y el riesgo del modelo antes de validarlo.
> - Si trabajas con lotes o con datos de pacientes, la responsabilidad sigue siendo de la persona que firma, no del modelo.

> **Curso recomendado: [Gestión de Riesgos en la Calidad Farmacéutica](/curso-de-gestion-de-riesgos-en-la-calidad-farmaceutica).** No enseña a programar modelos: enseña a clasificar y sustentar el riesgo según la ICH Q9(R1), que es lo que necesitas antes de aceptar uno. Le sirve al químico farmacéutico de calidad, validaciones o producción. Son 5 unidades y 20 horas. Cuesta COP 120.000 en tus primeros 7 días desde la inscripción y 171.000 después; la primera unidad es gratis. Incluye certificado verificable de educación informal.

## ¿Qué curso de IA para la industria farmacéutica te conviene?

| Curso | Qué cubre | Idioma | Qué se paga |
|---|---|---|---|
| [IA para análisis de datos](/curso-de-ia-para-analisis-de-datos) (Edutin Academy) | Uso de herramientas de inteligencia artificial para analizar datos. No es farmacéutico | Español | Contenido gratuito; el certificado se paga. [Ver en Edutin](https://edutin.com/sh-14528) |
| [IA para análisis de datos II](/curso-de-ia-para-analisis-de-datos-ii) (Edutin Academy) | El enlace abre el mismo curso anterior | Español | [Ver en Edutin](https://edutin.com/sh-22406) |
| [IA para gestión documental](/curso-de-ia-para-gestion-documental) (Edutin Academy) | Organización y búsqueda de documentos con apoyo de inteligencia artificial | Español | Contenido gratuito; el certificado se paga. [Ver en Edutin](https://edutin.com/sh-17245) |
| [Healthcare IT](/curso-de-especializacion-healthcare-it) (Johns Hopkins) | Soporte de tecnología en servicios de salud. No trata de inteligencia artificial | Inglés, principiante | [Ver en Coursera](https://imp.i384100.net/k4b2nL) |
| [Gestión de Riesgos en la Calidad](/curso-de-gestion-de-riesgos-en-la-calidad-farmaceutica) (Edvanta) | El método con el que se clasifica el riesgo de cualquier sistema nuevo | Español | Primera unidad gratis. COP 120.000 los primeros 7 días, luego 171.000 |
| [Validaciones y Calificaciones](/curso-de-validaciones-y-calificaciones) (Edvanta) | Cómo se demuestra que un sistema hace lo que debe | Español | Primera unidad gratis. COP 120.000 los primeros 7 días, luego 171.000 |

Si tu objetivo es usar inteligencia artificial dentro de un sistema de calidad, los dos últimos te sirven más que un curso de herramientas: el problema rara vez es la herramienta, es demostrar que el resultado es confiable.

## ¿Dónde se usa hoy en la industria?

| Etapa | Usos |
|---|---|
| Descubrimiento | Predicción de estructuras de proteínas, cribado virtual, diseño de moléculas |
| Desarrollo clínico | Selección de centros, búsqueda de pacientes elegibles, análisis de imágenes |
| Manufactura | Mantenimiento predictivo, inspección visual automatizada, verificación continua del proceso |
| Calidad | Clasificación de desviaciones y reclamos, análisis de tendencias |
| Farmacovigilancia | Lectura y codificación de reportes, búsqueda en literatura |
| Asuntos regulatorios | Redacción, comparación de versiones, búsqueda de requisitos |

No es una proyección: la FDA dice que ha visto un aumento significativo de solicitudes que incluyen componentes de inteligencia artificial, en fases no clínicas, clínicas, poscomercialización y de manufactura [1].

## ¿Qué piden las autoridades?

| | Qué es | Estado |
|---|---|---|
| Guía de la FDA sobre inteligencia artificial | Marco basado en riesgo para establecer la credibilidad de un modelo según su contexto de uso | Borrador de enero de 2025, no implementable [2] |
| Documento de reflexión de la EMA | Principios para usar inteligencia artificial en cualquier etapa del ciclo de vida del medicamento | Adoptado el 30 de septiembre de 2024 [3] |
| Anexo 22 de GMP | Reglas de inteligencia artificial en manufactura | Consulta pública cerrada en octubre de 2025 [4]; sin versión final [5] |
| Ley europea de inteligencia artificial | Clasifica los sistemas por nivel de riesgo y prohíbe nueve prácticas | Vigente, con aplicación escalonada [6] |

Que la guía de la FDA sea un borrador no la hace inútil. Te da un orden de trabajo concreto. Pero no la cites como requisito obligatorio en un documento interno; cítala como lo que es.

Quienes han analizado el borrador del anexo 22 coinciden en algo que vale la pena anticipar: define expectativas de uso previsto, validación, gestión del ciclo de vida, explicabilidad y supervisión humana en el circuito [7]. Esa supervisión humana no es decorativa. Para la persona que certifica la liberación de un lote en Europa, la inteligencia artificial puede apoyar con detección de anomalías y tendencias, pero hoy no reemplaza su juicio ni su responsabilidad legal [8].

## Evalúa un modelo en cinco preguntas

El borrador de la FDA ordena el trabajo en pasos que empiezan por definir la pregunta de interés y el contexto de uso, y luego evaluar el riesgo del modelo [2]. Llevado al día a día:

1. **¿Qué decisión apoya?** No es lo mismo sugerir bibliografía que proponer un ajuste de proceso.
2. **¿Qué pasa si se equivoca?** El daño posible define cuánta evidencia necesitas.
3. **¿Con qué datos se entrenó y se probó?** Si el modelo no vio tu producto, tu equipo y tu turno de noche, no sabes cómo se comporta ahí.
4. **¿Cómo mides el desempeño?** Con criterios escritos antes de probar.
5. **¿Quién lo vigila después?** Los datos cambian y el desempeño se degrada.

### Ejercicio: un caso ficticio

Una planta quiere reemplazar la inspección visual de ampollas con un modelo que detecta partículas. El equipo lo entrenó con 5.000 imágenes y reporta 98 % de aciertos.

- **Pregunta de interés:** ¿esta ampolla tiene partícula visible?
- **Contexto de uso:** decide el rechazo del envase, sin revisión humana. Riesgo alto, porque un falso negativo sale al mercado.
- **Lo que falta:** cuántas ampollas con defecto había entre esas 5.000. Si solo había 50, un modelo que diga «buena» siempre acierta el 99 %. El dato que importa es cuántos defectos reales detecta.
- **Decisión sensata:** correrlo en paralelo con la inspección actual, comparar sobre defectos conocidos y mantener la revisión humana hasta tener datos propios.

Ese razonamiento es gestión de riesgos de toda la vida aplicada a una herramienta nueva. Lo mismo que harías con un equipo: calificarlo antes de confiar en él. Si el tema te interesa, continúa con las guías de [cursos de validación de procesos](/articulos/cursos-gratis-validacion-de-procesos) y de [cursos de CSV y GAMP 5](/articulos/cursos-gratis-csv-gamp5).

## Asistentes generativos en el trabajo diario

Sirven para redactar, resumir, traducir y revisar. En un entorno regulado hay tres reglas que no cambian:

- **Confidencialidad.** Nada de información de la empresa ni de pacientes en herramientas que no autorizó tu organización.
- **Verificación.** Estos modelos inventan referencias con buena ortografía. Todo se comprueba contra la fuente.
- **Responsabilidad.** Quien firma responde. El modelo no firma.

Para usarlos mejor, revisa las guías de [cursos de inteligencia artificial para profesionales de la salud](/articulos/cursos-de-inteligencia-artificial-para-profesionales-de-la-salud) y de [cursos de Claude Code](/articulos/cursos-de-claude-code).

> **Aviso de afiliados:** algunos enlaces de esta página son de afiliado; si te inscribes a través de ellos, Edvanta puede recibir una comisión sin costo adicional para ti. Edvanta no administra los cursos de Edutin Academy ni de Coursera. Confirma precio y certificado en cada plataforma.

## Preguntas frecuentes

### ¿La FDA ya regula el uso de inteligencia artificial en medicamentos?

Publicó en enero de 2025 un borrador con un marco basado en el riesgo. Sigue marcado como no implementable y con recomendaciones no vinculantes [2].

### ¿Qué es el contexto de uso de un modelo?

La definición del papel y el alcance del modelo frente a la pregunta que se quiere responder. De ahí sale cuánta evidencia de credibilidad se necesita [2].

### ¿Puedo usar un asistente de inteligencia artificial en la industria farmacéutica?

Solo con las herramientas que autorice tu empresa, sin datos confidenciales ni de pacientes, y verificando cada resultado. La responsabilidad del documento es de quien lo firma.

### ¿Hay cursos gratis de inteligencia artificial para la industria farmacéutica?

De Edutin Academy puedes estudiar el contenido sin costo y pagar solo el certificado, aunque no son cursos farmacéuticos. Los documentos de la FDA y la EMA también son gratuitos.

### ¿Necesito saber programar?

No para evaluar un modelo. Sí ayuda si vas a construir análisis propios; en ese caso empieza por Python.

## Siguiente paso

Elige un uso de inteligencia artificial que alguien esté proponiendo en tu empresa y escribe sus cinco respuestas en una página. Si no puedes responder la tercera, ya sabes qué pedirle al proveedor antes de seguir.

Si te cuesta clasificar el riesgo, empieza por la primera unidad gratis de [Gestión de Riesgos en la Calidad Farmacéutica](/curso-de-gestion-de-riesgos-en-la-calidad-farmaceutica). El curso completo cuesta COP 120.000 en tus primeros 7 días. Para el análisis de datos, mira la guía de [cursos de Python para farmacia](/articulos/cursos-gratis-python-para-farmacia).

## Referencias

1. US Food and Drug Administration, Center for Drug Evaluation and Research. Artificial intelligence in drug development [Internet]. Silver Spring: FDA; [citado 31 dic 2026]. Disponible en: [fda.gov](https://www.fda.gov/about-fda/center-drug-evaluation-and-research-cder/artificial-intelligence-drug-development)
2. US Food and Drug Administration. Considerations for the use of artificial intelligence to support regulatory decision-making for drug and biological products: draft guidance for industry and other interested parties [Internet]. Silver Spring: FDA; ene 2025 [citado 31 dic 2026]. Disponible en: [fda.gov](https://www.fda.gov/regulatory-information/search-fda-guidance-documents/considerations-use-artificial-intelligence-support-regulatory-decision-making-drug-and-biological)
3. European Medicines Agency. Reflection paper on the use of artificial intelligence (AI) in the medicinal product lifecycle [Internet]. Ámsterdam: EMA; 30 sep 2024 [citado 31 dic 2026]. EMA/CHMP/CVMP/83833/2023. Disponible en: [ema.europa.eu](https://www.ema.europa.eu/en/use-artificial-intelligence-ai-medicinal-product-lifecycle-scientific-guideline)
4. Comisión Europea. Stakeholders' consultation on EudraLex volume 4, good manufacturing practice guidelines: chapter 4, annex 11 and new annex 22 [Internet]. Bruselas: Comisión Europea; 2025 [citado 31 dic 2026]. Disponible en: [health.ec.europa.eu](https://health.ec.europa.eu/consultations/stakeholders-consultation-eudralex-volume-4-good-manufacturing-practice-guidelines-chapter-4-annex_en)
5. Comisión Europea. EudraLex, volumen 4: good manufacturing practice (GMP) guidelines [Internet]. Bruselas: Comisión Europea; [citado 31 dic 2026]. Disponible en: [health.ec.europa.eu](https://health.ec.europa.eu/medicinal-products/eudralex/eudralex-volume-4_en)
6. Comisión Europea. Regulatory framework for artificial intelligence [Internet]. Bruselas: Comisión Europea; [citado 31 dic 2026]. Disponible en: [digital-strategy.ec.europa.eu](https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai)
7. Stassen M, Schmucki M, Valero F, Manzano T. Bridging Guidance and Regulation: Interpreting the Draft Annex 22 on Artificial Intelligence in GMP Manufacturing. PDA J Pharm Sci Technol. 2026;80(2):248-254. doi: [10.5731/pdajpst.2025-000076.1](https://doi.org/10.5731/pdajpst.2025-000076.1). PMID: [41698693](https://pubmed.ncbi.nlm.nih.gov/41698693/).
8. Stassen M. The European Qualified Person: Legal Accountability, Quality Leadership, and AI Integration in Modern Pharmaceutical Manufacturing: Navigating Complex Therapies and AI-Supported Oversight to Safeguard Patient Safety. PDA J Pharm Sci Technol. 2026;80(2):239-247. doi: [10.5731/pdajpst.2025-000067.1](https://doi.org/10.5731/pdajpst.2025-000067.1). PMID: [41402135](https://pubmed.ncbi.nlm.nih.gov/41402135/).
