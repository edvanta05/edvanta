# Clases del catálogo en Edvanta Studio

Generado por `node scripts/medir-clases-studio.mjs --escribir` con el catálogo de las migraciones (no incluye lo que se haya editado a mano en producción).

Cada clase se abre en Studio y se compara bloque por bloque con la del aula: mismos ids, mismo orden, mismos datos. Luego se guarda sin tocar nada: la huella, el estado y el número de versiones deben quedar iguales.

**Resultado: 1963 de 1963 clases sin pérdida** (7223 bloques en 86 cursos). 1899 quedan idénticas carácter por carácter.

En 64 clases la limpieza de siempre del aula normaliza marcas que no se ven: quita atributos `class` sin estilo, pone `target` y `rel` a los enlaces externos o codifica los espacios de una dirección. El texto, la estructura y el destino de los enlaces son los mismos. Es lo que ya pasaba al guardar el bloque en el editor del aula, y solo ocurre si la clase se publica desde Studio.

Ninguna clase pierde contenido al abrirse ni al guardarse.

## Asuntos regulatorios, marketing farmacéutico y gestión de calidad

| Curso | Clases | Bloques | Sin pérdida | De ellas, con marcas normalizadas | Con algo por completar |
| --- | ---: | ---: | ---: | ---: | ---: |
| Asuntos Regulatorios Sanitarios ante INVIMA | 9 | 43 | 9 | 9 | 0 |
| Curso de Gestión de Calidad Farmacéutica | 35 | 120 | 35 | 0 | 0 |
| Curso de Aseguramiento de la Calidad Farmacéutica | 35 | 118 | 35 | 0 | 0 |
| Curso de Auditoría de Calidad Farmacéutica | 32 | 106 | 32 | 1 | 0 |
| Curso de Gestión de Riesgos en la Calidad Farmacéutica | 33 | 117 | 33 | 0 | 0 |
| Curso de Asuntos Regulatorios Farmacéuticos en Colombia | 33 | 118 | 33 | 3 | 0 |
| Curso de Bioequivalencia y Requisitos Regulatorios en Colombia | 34 | 126 | 34 | 0 | 0 |
| Curso de Asuntos Regulatorios de Radiofármacos | 34 | 95 | 34 | 0 | 0 |
| Curso de Fundamentos del Marketing Farmacéutico | 12 | 24 | 12 | 0 | 0 |
| Curso de Marketing Digital Farmacéutico | 12 | 24 | 12 | 0 | 0 |
| Curso de Marketing en Droguerías y Farmacias | 12 | 24 | 12 | 0 | 0 |

## Todos los cursos

| Curso | Clases | Bloques | Sin pérdida | De ellas, con marcas normalizadas | Con algo por completar |
| --- | ---: | ---: | ---: | ---: | ---: |
| Autocuidado de la tiroides | 8 | 16 | 8 | 0 | 0 |
| Buenas Prácticas de Manufactura (BPM) en la Industria Farmacéutica | 9 | 43 | 9 | 9 | 0 |
| Buenas Prácticas de Elaboración (BPE) y Preparaciones Magistrales | 9 | 24 | 9 | 0 | 0 |
| Central de Mezclas: Preparaciones Estériles, BPE y Gestión de la Calidad | 9 | 43 | 9 | 9 | 0 |
| Asuntos Regulatorios Sanitarios ante INVIMA | 9 | 43 | 9 | 9 | 0 |
| Validaciones y Calificaciones en la Industria Farmacéutica | 9 | 41 | 9 | 9 | 0 |
| Curso de Gestión de Calidad Farmacéutica | 35 | 120 | 35 | 0 | 0 |
| Curso de Aseguramiento de la Calidad Farmacéutica | 35 | 118 | 35 | 0 | 0 |
| Curso de Control de Calidad de Medicamentos | 35 | 117 | 35 | 2 | 0 |
| Curso de Buenas Prácticas de Manufactura — BPM | 35 | 132 | 35 | 1 | 0 |
| Curso de Buenas Prácticas de Laboratorio — BPL | 35 | 108 | 35 | 0 | 0 |
| Curso de Buenas Prácticas de Documentación Farmacéutica | 30 | 102 | 30 | 0 | 0 |
| Curso de Auditoría de Calidad Farmacéutica | 32 | 106 | 32 | 1 | 0 |
| Curso de Gestión de Riesgos en la Calidad Farmacéutica | 33 | 117 | 33 | 0 | 0 |
| Curso de Gestión de Desviaciones y Acciones Correctivas y Preventivas — CAPA | 35 | 114 | 35 | 1 | 0 |
| Curso de Validación de Métodos Analíticos | 33 | 127 | 33 | 0 | 0 |
| Curso de Asuntos Regulatorios Farmacéuticos en Colombia | 33 | 118 | 33 | 3 | 0 |
| Curso de Registro Sanitario de Medicamentos ante el INVIMA | 35 | 99 | 35 | 6 | 0 |
| Curso de Renovación de Registros Sanitarios de Medicamentos | 32 | 84 | 32 | 0 | 0 |
| Curso de Modificaciones al Registro Sanitario de Medicamentos | 35 | 101 | 35 | 0 | 0 |
| Curso de Elaboración de Dossiers Farmacéuticos | 31 | 102 | 31 | 0 | 0 |
| Curso de Respuesta a Requerimientos del INVIMA | 33 | 82 | 33 | 0 | 0 |
| Curso de Etiquetado e Insertos de Medicamentos | 33 | 89 | 33 | 1 | 0 |
| Curso de Estudios de Estabilidad para el Registro de Medicamentos | 33 | 95 | 33 | 0 | 0 |
| Curso de Bioequivalencia y Requisitos Regulatorios en Colombia | 34 | 126 | 34 | 0 | 0 |
| Curso de Gestión Documental de Trámites ante el INVIMA | 34 | 96 | 34 | 0 | 0 |
| Curso de Registro Sanitario de Medicamentos Biológicos | 34 | 102 | 34 | 1 | 0 |
| Curso de Regulación de Medicamentos Biosimilares | 34 | 109 | 34 | 2 | 0 |
| Curso de Registro Sanitario de Vacunas | 35 | 98 | 35 | 0 | 0 |
| Curso de Registro Sanitario de Productos Fitoterapéuticos | 31 | 110 | 31 | 0 | 0 |
| Curso de Regulación de Medicamentos Homeopáticos | 35 | 126 | 35 | 0 | 0 |
| Curso de Registro Sanitario de Suplementos Dietarios | 32 | 86 | 32 | 0 | 0 |
| Curso de Regulación Sanitaria del Cannabis Medicinal en Colombia | 35 | 88 | 35 | 2 | 0 |
| Curso de Asuntos Regulatorios de Radiofármacos | 34 | 95 | 34 | 0 | 0 |
| Curso de Regulación Sanitaria de Gases Medicinales | 33 | 118 | 33 | 0 | 0 |
| Curso de Importación de Medicamentos Vitales No Disponibles | 33 | 120 | 33 | 1 | 0 |
| Curso de Farmacología Oncológica | 31 | 82 | 31 | 1 | 0 |
| Curso de Quimioterapia Antineoplásica | 32 | 88 | 32 | 0 | 0 |
| Curso de Inmunoterapia Oncológica | 33 | 89 | 33 | 0 | 0 |
| Curso de Terapias Dirigidas en Oncología | 34 | 100 | 34 | 0 | 0 |
| Curso de Farmacología Cardiovascular | 33 | 91 | 33 | 1 | 0 |
| Curso de Farmacología Endocrina | 35 | 96 | 35 | 1 | 0 |
| Curso de Farmacología del Sistema Nervioso Central | 34 | 82 | 34 | 0 | 0 |
| Curso de Psicofarmacología | 33 | 108 | 33 | 4 | 0 |
| Curso de Farmacología Respiratoria | 32 | 94 | 32 | 0 | 0 |
| Curso de Farmacología Gastrointestinal | 40 | 114 | 40 | 0 | 0 |
| Curso de Farmacología Renal | 35 | 98 | 35 | 0 | 0 |
| Curso de Farmacología de Anticoagulantes y Antiagregantes | 33 | 81 | 33 | 0 | 0 |
| Curso de Farmacoterapia de la Diabetes | 40 | 399 | 40 | 0 | 0 |
| Curso de Farmacoterapia de la Hipertensión Arterial | 37 | 389 | 37 | 0 | 0 |
| Curso de Farmacoterapia de la Insuficiencia Cardíaca | 39 | 403 | 39 | 0 | 0 |
| Curso de Farmacoterapia del Asma y la EPOC | 38 | 409 | 38 | 0 | 0 |
| Curso de Oratoria: cómo hablar en público con seguridad | 8 | 54 | 8 | 0 | 0 |
| Curso para perder el miedo a hablar en público | 8 | 50 | 8 | 0 | 0 |
| Curso de Presentaciones Efectivas y Storytelling | 8 | 48 | 8 | 0 | 0 |
| Curso de Comunicación Asertiva en el Trabajo | 8 | 46 | 8 | 0 | 0 |
| Curso de Lenguaje Corporal y Comunicación No Verbal | 8 | 47 | 8 | 0 | 0 |
| Curso de Negociación y Persuasión | 8 | 48 | 8 | 0 | 0 |
| Curso de Inteligencia Emocional en el Trabajo | 8 | 47 | 8 | 0 | 0 |
| Curso de Liderazgo y Trabajo en Equipo | 8 | 48 | 8 | 0 | 0 |
| Curso de Servicio al Cliente y Comunicación con el Paciente | 8 | 47 | 8 | 0 | 0 |
| Curso para Hablar Frente a la Cámara: Oratoria Digital para Videos y Videollamadas | 8 | 47 | 8 | 0 | 0 |
| Curso de Manipulación de Alimentos | 15 | 105 | 15 | 0 | 0 |
| Curso de Fundamentos del Marketing Farmacéutico | 12 | 24 | 12 | 0 | 0 |
| Curso de Publicidad y Promoción Ética de Medicamentos | 12 | 24 | 12 | 0 | 0 |
| Curso de Visita Médica y Comunicación Basada en Evidencia | 12 | 24 | 12 | 0 | 0 |
| Curso de Marketing Digital Farmacéutico | 12 | 24 | 12 | 0 | 0 |
| Curso de Marketing en Droguerías y Farmacias | 12 | 24 | 12 | 0 | 0 |
| Curso de liraglutida para visitadores médicos | 12 | 24 | 12 | 0 | 0 |
| Curso de liraglutida para pacientes | 9 | 18 | 9 | 0 | 0 |
| Curso de lidocaína en parche para visitadores médicos | 12 | 24 | 12 | 0 | 0 |
| Curso de lidocaína en parche para pacientes | 9 | 18 | 9 | 0 | 0 |
| Curso de metoprolol para visitadores médicos | 12 | 24 | 12 | 0 | 0 |
| Curso de metoprolol para pacientes | 9 | 18 | 9 | 0 | 0 |
| Curso de vitamina D para visitadores médicos | 12 | 24 | 12 | 0 | 0 |
| Curso de vitamina D para pacientes | 9 | 18 | 9 | 0 | 0 |
| Curso de dapoxetina para visitadores médicos | 12 | 24 | 12 | 0 | 0 |
| Curso de dapoxetina para pacientes | 9 | 18 | 9 | 0 | 0 |
| Curso de bexaroteno para visitadores médicos | 12 | 24 | 12 | 0 | 0 |
| Curso de bexaroteno para pacientes | 9 | 18 | 9 | 0 | 0 |
| Curso de pidotimod para visitadores médicos | 12 | 24 | 12 | 0 | 0 |
| Curso de pidotimod para pacientes | 9 | 18 | 9 | 0 | 0 |
| Curso de interferón alfa-2b en colirio para visitadores médicos | 12 | 24 | 12 | 0 | 0 |
| Curso de interferón alfa-2b en colirio para pacientes | 9 | 18 | 9 | 0 | 0 |
| Curso de cosméticos para visitadores médicos | 12 | 24 | 12 | 0 | 0 |
| Curso de uso seguro de cosméticos para pacientes | 9 | 18 | 9 | 0 | 0 |

## Clases con algo por completar antes de volver a publicarlas

Se abren y se editan sin problema. Al aprobarlas, Studio pedirá resolver esto:

Ninguna.
