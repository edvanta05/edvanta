# Cursos de CSV y GAMP 5: validación de sistemas computarizados

Un curso de CSV y GAMP 5 te enseña a demostrar que el software de una planta farmacéutica hace lo que debe y protege los datos. El marco se está moviendo: la FDA tiene guía nueva desde febrero de 2026 y Europa revisa su Anexo 11. Aquí comparamos los cursos y lo que debes estudiar.

> **En resumen**
>
> - La guía final de la FDA sobre aseguramiento de software informático se emitió el 3 de febrero de 2026 y reemplaza la versión de septiembre de 2025.
> - Ese enfoque ajusta el esfuerzo al riesgo y admite pruebas no guionadas y monitoreo continuo.
> - El Anexo 11 europeo sigue siendo el de la revisión de enero de 2011; la consulta pública para actualizarlo y para un nuevo Anexo 22 sobre inteligencia artificial ya se realizó.
> - GAMP 5 segunda edición es una guía de la ISPE que se compra: no es una norma gratuita.

> **Curso recomendado: [Validaciones y Calificaciones](/curso-de-validaciones-y-calificaciones).** No es un curso de software: te da la base de calificación, protocolos y validación sobre la que se construye el CSV. Le sirve al químico farmacéutico que entra a validaciones o a aseguramiento de calidad. Tiene 3 unidades, de nivel avanzado. Cuesta COP 120.000 en tus primeros 7 días desde la inscripción y 171.000 después; la primera unidad es gratis. Incluye certificado verificable de educación informal.

## Qué sistemas se validan

Los que afectan la calidad del producto, la seguridad del paciente o la integridad de los datos regulados:

- Software de cromatografía y de otros equipos de laboratorio.
- Sistemas de gestión de información de laboratorio.
- Registros de lote electrónicos y gestión documental.
- Módulos del ERP que controlan el estado de los materiales.
- Monitoreo de temperatura y humedad.

## Lo que cambió en la FDA

La guía de aseguramiento de software informático para software de producción y del sistema de gestión de calidad se emitió el 3 de febrero de 2026 y reemplaza la de 24 de septiembre de 2025 [1].

| Idea de la guía | Qué significa en la práctica |
|---|---|
| El esfuerzo de aseguramiento es basado en riesgo y sigue un enfoque de la menor carga posible: la validación no debe ser mayor de lo necesario para atender el riesgo [1] | Menos páginas en lo trivial, más pruebas donde el fallo afecta al producto |
| Se pueden aprovechar pruebas basadas en riesgo, pruebas no guionadas, monitoreo continuo del desempeño y de los datos [1] | La captura de pantalla de cada clic deja de ser el objetivo |
| Se pueden aprovechar actividades de validación hechas por otros, como desarrolladores, proveedores y servicios en la nube [1] | La documentación del proveedor sirve, si se evalúa |
| El software debe mantenerse en estado validado a lo largo de su ciclo de vida [1] | La validación no termina con el informe |

Un matiz que conviene decir en una entrevista: esa guía se dirige a la industria y al personal de la FDA, y habla del software de producción y del sistema de gestión de calidad de los fabricantes de dispositivos [1]. Sus principios se citan de forma general, pero no es la norma de medicamentos.

## Lo que está pasando en Europa

El Anexo 11 de las buenas prácticas de manufactura, sobre sistemas computarizados, aparece en el volumen 4 como revisión de enero de 2011 [2]. La Comisión Europea abrió una consulta a las partes interesadas sobre el capítulo 4, el Anexo 11 y un nuevo Anexo 22 [3]. El Anexo 22 borrador trata la inteligencia artificial en la fabricación, y ya hay literatura que interpreta sus implicaciones para la verificación continua del proceso [4].

Para quien estudia hoy: aprende el Anexo 11 vigente, pero no te sorprendas si en 2027 el temario cambia.

## GAMP 5, sin confusiones

GAMP 5, segunda edición, se publicó en julio de 2022, tiene 404 páginas y se vende: 540 dólares para miembros y 1.125 para no miembros [5]. Mantiene los principios de la primera edición y actualiza su aplicación: mayor importancia de los proveedores de servicios, nuevos enfoques de desarrollo de software y más uso de herramientas y automatización [5]. 

Subraya además el pensamiento crítico de expertos con conocimiento y experiencia para definir el enfoque adecuado en cada caso [5]. La segunda edición añadió además la discusión de la actividad de la FDA sobre aseguramiento de software y enlaces a la guía de integridad de datos de ISPE, y amplió los apéndices a temas como blockchain e inteligencia artificial [5].

Si un curso promete «la guía GAMP 5 incluida», desconfía: la guía es un producto con precio.

### Las categorías de software, para orientarte

| Categoría | Tipo | Esfuerzo típico |
|---|---|---|
| 1 | Infraestructura: sistemas operativos, bases de datos | Se califica y se controla |
| 3 | Software no configurado, usado tal como viene | Verificar que cumple el uso previsto |
| 4 | Software configurado para el proceso de la empresa | Verificar configuración y requisitos |
| 5 | Software a la medida | Ciclo completo, con revisión de diseño |

Esta clasificación es la de uso común en la industria; el detalle exacto está en la guía, que es de pago. Clasificar bien evita sobrevalidar lo simple y quedarse corto en lo complejo.

## El ciclo de vida, en siete pasos

1. **Requisitos de usuario:** qué necesita el proceso, escrito de forma verificable.
2. **Evaluación de riesgos:** qué funciones son críticas y qué podría fallar.
3. **Especificaciones** funcionales y de configuración.
4. **Verificación:** pruebas de instalación, funcionamiento y desempeño, enfocadas en el riesgo.
5. **Matriz de trazabilidad:** cada requisito enlazado con su prueba.
6. **Informe y liberación para uso.**
7. **Operación:** control de cambios, incidentes, copias de seguridad, revisión periódica y retiro con conservación de los datos.

*Caso ficticio.* Un laboratorio compra un software de cromatografía. Requisito de usuario mal escrito: «el sistema debe ser seguro». No se puede probar. Bien escrito: «el sistema debe impedir que un analista modifique un resultado integrado sin dejar registro de auditoría con usuario, fecha y motivo». Eso sí se puede probar, con un resultado de cumple o no cumple.

## El marco regulatorio que debes conocer

- **21 CFR parte 11:** la norma estadounidense de registros y firmas electrónicas, con una parte de registros electrónicos y otra de firmas electrónicas [6].
- **Anexo 11 europeo:** sistemas computarizados, revisión de enero de 2011 [2].
- **Validación de procesos:** la misma lógica de riesgo aplicada a la fabricación, en la guía de [cursos de validación de procesos](/articulos/cursos-gratis-validacion-de-procesos).
- **Integridad de datos:** los principios que estos sistemas deben proteger. La guía de [cursos de integridad de datos](/articulos/cursos-gratis-integridad-de-datos) los explica con los principios ALCOA+.

## ¿Qué curso de CSV y GAMP 5 te conviene?

| Curso | Qué cubre | Idioma | Qué se paga |
|---|---|---|---|
| [Validaciones y Calificaciones](/curso-de-validaciones-y-calificaciones) (Edvanta) | Calificación y validación, la lógica que sostiene el CSV | Español | Primera unidad gratis. COP 120.000 los primeros 7 días, luego 171.000 |
| [Buenas Prácticas de Documentación Farmacéutica](/curso-de-buenas-practicas-de-documentacion-farmaceutica) (Edvanta) | Registros, trazabilidad y control documental | Español | Primera unidad gratis. COP 120.000 los primeros 7 días, luego 171.000 |
| [Gestión de Riesgos en la Calidad Farmacéutica](/curso-de-gestion-de-riesgos-en-la-calidad-farmaceutica) (Edvanta) | El análisis de riesgo que define el alcance de las pruebas | Español | Primera unidad gratis. COP 120.000 los primeros 7 días, luego 171.000 |
| Computerised System Validation (CSV) as per GAMP 5 | CSV según GAMP 5, según su título | Confírmalo en la página | [Ver en Udemy](https://trk.udemy.com/k4ADn3) |
| Computer System Validation (CSV) Mastermind: Level 1 | CSV de nivel inicial, según su título | Confírmalo en la página | [Ver en Udemy](https://trk.udemy.com/5kz2e3) |
| Computer System Validation Introduction | Introducción al CSV, según su título | Confírmalo en la página | [Ver en Udemy](https://trk.udemy.com/PznJLN) |

Udemy no permitió consultar sus páginas el 31 de diciembre de 2026, así que de esos tres cursos no afirmamos temario, idioma ni certificado. Lo que sí es gratis: la guía de la FDA y el Anexo 11, que se descargan de sus sitios oficiales.

## Cómo entrar al mundo del CSV

- **Si vienes de calidad:** aprende bases de datos, redes, usuarios y permisos, y cómo funcionan las copias de seguridad.
- **Si vienes de sistemas:** aprende BPM, integridad de datos y la lógica de los procesos farmacéuticos.
- **En ambos casos:** practica escribiendo requisitos verificables y casos de prueba con criterios claros.

Para el trabajo documental que acompaña a la validación, el curso curado de [IA para gestión documental](/curso-de-ia-para-gestion-documental) y la guía [Claude para automatización de tareas farmacéuticas](/guia/claude-automatizacion-de-tareas-farmaceuticas) muestran cómo apoyarse en herramientas sin perder la revisión humana.

> **Aviso de afiliados:** algunos enlaces de esta página son de afiliado; si te inscribes a través de ellos, Edvanta puede recibir una comisión sin costo adicional para ti. Edvanta no administra los cursos de Udemy. Confirma precio y certificado en la plataforma.

## Preguntas frecuentes

### ¿Qué es CSV en la industria farmacéutica?

La validación de sistemas computarizados: la evidencia documentada de que un sistema hace lo que debe y mantiene su estado validado durante todo el ciclo de vida [1].

### ¿Qué es GAMP 5?

La guía de la ISPE para sistemas computarizados en entornos regulados. Su segunda edición es de julio de 2022 y se compra [5].

### ¿La FDA ya no exige validar?

La sigue exigiendo. Lo que cambió, en la guía para fabricantes de dispositivos, es el enfoque: el esfuerzo se ajusta al riesgo, con la menor carga necesaria para atenderlo, y se admiten pruebas no guionadas y monitoreo continuo [1].

### ¿Qué va a pasar con el Anexo 11?

Sigue vigente la revisión de enero de 2011 [2]. La Comisión Europea consultó a las partes interesadas una actualización y un nuevo Anexo 22 sobre inteligencia artificial [3].

### ¿Hay cursos de CSV gratis?

Gratis están los documentos: la guía de la FDA y el Anexo 11. Los cursos de Edvanta abren la primera unidad y cobran el resto; los de Udemy tienen sus propias condiciones.

## Siguiente paso

Abre el expediente de validación de un sistema de tu empresa y busca la matriz de trazabilidad. Si hay requisitos sin prueba, o pruebas que no responden a ningún requisito, ya tienes el primer informe útil que puedes escribir esta semana.

Si te falta la base de validación, empieza por la primera unidad gratis de [Validaciones y Calificaciones](/curso-de-validaciones-y-calificaciones). El curso completo cuesta COP 120.000 en tus primeros 7 días.

## Referencias

1. Food and Drug Administration. Computer software assurance for production and quality management system software: guidance for industry and Food and Drug Administration staff [Internet]. Silver Spring: FDA; 2026 [citado 31 dic 2026]. Disponible en: [fda.gov](https://www.fda.gov/regulatory-information/search-fda-guidance-documents/computer-software-assurance-production-and-quality-management-system-software)
2. Comisión Europea. EudraLex, volumen 4: good manufacturing practice (GMP) guidelines [Internet]. Bruselas: Comisión Europea; [citado 31 dic 2026]. Disponible en: [health.ec.europa.eu](https://health.ec.europa.eu/medicinal-products/eudralex/eudralex-volume-4_en)
3. Comisión Europea. Stakeholders' consultation on EudraLex volume 4, good manufacturing practice guidelines: chapter 4, annex 11 and new annex 22 [Internet]. Bruselas: Comisión Europea; 2025 [citado 31 dic 2026]. Disponible en: [health.ec.europa.eu](https://health.ec.europa.eu/consultations/stakeholders-consultation-eudralex-volume-4-good-manufacturing-practice-guidelines-chapter-4-annex_en)
4. Stassen M, Schmucki M, Valero F, Manzano T. Bridging Guidance and Regulation: Interpreting the Draft Annex 22 on Artificial Intelligence in GMP Manufacturing. PDA J Pharm Sci Technol. 2026;80(2):248-254. doi: [10.5731/pdajpst.2025-000076.1](https://doi.org/10.5731/pdajpst.2025-000076.1). PMID: [41698693](https://pubmed.ncbi.nlm.nih.gov/41698693/).
5. International Society for Pharmaceutical Engineering. GAMP 5: a risk-based approach to compliant GxP computerized systems. 2.ª ed. [Internet]. North Bethesda: ISPE; 2022 [citado 31 dic 2026]. Disponible en: [ispe.org](https://ispe.org/publications/guidance-documents/gamp-5-guide-2nd-edition)
6. Legal Information Institute. 21 CFR part 11: electronic records; electronic signatures [Internet]. Ithaca: Cornell Law School [citado 31 dic 2026]. Disponible en: [law.cornell.edu](https://www.law.cornell.edu/cfr/text/21/part-11)
