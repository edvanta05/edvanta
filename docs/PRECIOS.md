# Precios de los cursos

Decisión de la propietaria del 27-dic-2026. Esto es lo que entra en producción cuando se fusiona a `main`. Fuente única: `api/lib/precio-certificado.js`. El precio de cada curso es `aula_courses.certificate_price`.

## Niveles

El precio del nivel es lo que paga en Colombia quien compra al inscribirse o en sus primeros 7 días. Después rige el precio de lista, que sí se cobra (Ley 1480 de 2011, arts. 29, 30 y 33): precio ÷ 0,70, redondeado a mil, con tope de COP 180.000.

| Nivel | Primeros 7 días | Lista | Para qué cursos |
|---|---|---|---|
| Especializado | COP 120.000 | COP 171.000 | Calidad farmacéutica (gestión de calidad, BPM, BPL, BPE, auditoría, validaciones, central de mezclas) y los dos cursos regulatorios de 24 horas (registro ante el INVIMA y dossiers) |
| Avanzado | COP 100.000 | COP 143.000 | Asuntos regulatorios, farmacología y farmacoterapia |
| Profesional | COP 80.000 | COP 114.000 | Habilidades blandas, marketing farmacéutico y visita médica, de nivel intermedio o avanzado |
| Esencial | COP 60.000 | COP 86.000 | Los mismos de nivel básico, y manipulación de alimentos |

- **Comisión incluida.** La comisión de Mercado Pago o de PayPal va dentro del precio: no se le suma al comprador. Ningún precio pasa de COP 180.000.
- **Cada curso se puede mover de nivel** cambiando su `certificate_price` desde la administración del aula. Un valor fuera de la tabla también funciona: su lista sale con la misma regla.

## Descuento por país

Lo decide el país de la IP de quien compra (`api/lib/pais-por-ip.js`, con una base de datos incluida en la API: la IP no se envía a terceros). Si no se sabe el país, se cobra el precio de Colombia. Hasta el 28-dic-2026 dependía de la cabecera `CF-IPCountry` de Cloudflare, que no llega a `api.edvanta.co` («solo DNS»): en producción nadie recibía el descuento ni veía el equivalente en su moneda. Si algún día la API pasa por el proxy de Cloudflare, hay que poner `CLOUDFLARE_PROXY=si`. El descuento baja el precio y también la lista de ese país, así que el «antes» sigue siendo un precio que de verdad se cobra allí.

| Descuento | Países |
|---|---|
| 15 % | Perú, Ecuador, Paraguay, Guatemala, El Salvador |
| 30 % | Bolivia, Honduras, Nicaragua, Venezuela, Cuba, Haití |
| 0 % | Colombia y los demás países (ya no hay recargo: antes se cobraba 65.000 fuera de Colombia) |

Ejemplos para un curso especializado: Perú COP 102.000 (lista 146.000); Bolivia COP 84.000 (lista 120.000). Se cambia en `OFERTA_CERTIFICADO.descuentoPorPais`.

## Quien se inscribió antes del cambio

Hasta el día del cambio, los correos prometían «COP 60.000 hasta el <fecha>» (65.000 desde otros países). Por la Ley 1480, art. 33, esa oferta se respeta: quien se inscribió antes de `promesaAnterior.desde` paga lo menor entre esa promesa y el precio nuevo, hasta que venza su plazo. Después paga la lista nueva, que es menor que la anterior de 199.000.

Los precios nuevos entraron en producción el 27-dic-2026: `promesaAnterior.desde` es `2026-12-27T04:00:00-05:00`. Si en el futuro se suben precios otra vez, actualiza esa fecha y la promesa al día en que el cambio llega a producción.

## PayPal

Los cursos se cobran en USD a la TRM oficial del día: el precio en pesos de esa persona ÷ TRM. Sin TRM vigente, el curso no se ofrece con PayPal. La administración puede fijar un precio en USD por producto en `paypal_precios_usd`. Detalle en `docs/PAYPAL.md`.

## Contabilidad

- Cada pago de Mercado Pago guarda lo que Mercado Pago se quedó y lo que llegó neto, tal como lo informa su API (`orders.comision_medio` y `orders.neto_recibido`, en `api/lib/mp-comision.js`).
- PayPal guarda lo mismo en `paypal_ordenes.comision_paypal` y `neto_recibido`.
- Finanzas (`/aula/admin`, Excel del año) suma esas comisiones solas como gasto en «Comisiones de pago». La hoja «Ventas» trae, por venta, la comisión y el neto.
- Las comisiones de Hotmart, y las de pagos anteriores a esta versión, se siguen registrando a mano.
- Cada cambio de precio queda en `aula_cambios_de_precio`: curso, precio anterior, precio nuevo, nivel, motivo y fecha.

## Cursos por nivel

Catálogo público de producción del 27-dic-2026: 86 cursos.

### Especializado: COP 120.000 (lista COP 171.000) · 16 cursos

| Curso | Área | Nivel | Horas |
|---|---|---|---|
| Curso de Elaboración de Dossiers Farmacéuticos | Asuntos Regulatorios | intermedio | 24 |
| Curso de Registro Sanitario de Medicamentos ante el INVIMA | Asuntos Regulatorios | intermedio | 24 |
| Buenas Prácticas de Elaboración (BPE) y Preparaciones Magistrales | Calidad | intermedio | 22 |
| Buenas Prácticas de Manufactura (BPM) en la Industria Farmacéutica | Calidad | intermedio | 18 |
| Central de Mezclas: Preparaciones Estériles, BPE y Gestión de la Calidad | Calidad | avanzado | — |
| Curso de Aseguramiento de la Calidad Farmacéutica | Calidad | intermedio | 20 |
| Curso de Auditoría de Calidad Farmacéutica | Calidad | intermedio | 20 |
| Curso de Buenas Prácticas de Documentación Farmacéutica | Calidad | intermedio | 20 |
| Curso de Buenas Prácticas de Laboratorio — BPL | Calidad | intermedio | 20 |
| Curso de Buenas Prácticas de Manufactura — BPM | Calidad | intermedio | 20 |
| Curso de Control de Calidad de Medicamentos | Calidad | intermedio | 20 |
| Curso de Gestión de Calidad Farmacéutica | Calidad | intermedio | 20 |
| Curso de Gestión de Desviaciones y Acciones Correctivas y Preventivas — CAPA | Calidad | intermedio | 20 |
| Curso de Gestión de Riesgos en la Calidad Farmacéutica | Calidad | intermedio | 20 |
| Curso de Validación de Métodos Analíticos | Calidad | intermedio | 20 |
| Validaciones y Calificaciones en la Industria Farmacéutica | Calidad | avanzado | — |

### Avanzado: COP 100.000 (lista COP 143.000) · 35 cursos

| Curso | Área | Nivel | Horas |
|---|---|---|---|
| Asuntos Regulatorios Sanitarios ante INVIMA | Asuntos Regulatorios | intermedio | — |
| Curso de Asuntos Regulatorios Farmacéuticos en Colombia | Asuntos Regulatorios | intermedio | 20 |
| Curso de Asuntos Regulatorios de Radiofármacos | Asuntos Regulatorios | intermedio | 20 |
| Curso de Bioequivalencia y Requisitos Regulatorios en Colombia | Asuntos Regulatorios | intermedio | 20 |
| Curso de Estudios de Estabilidad para el Registro de Medicamentos | Asuntos Regulatorios | intermedio | 20 |
| Curso de Etiquetado e Insertos de Medicamentos | Asuntos Regulatorios | intermedio | 20 |
| Curso de Gestión Documental de Trámites ante el INVIMA | Asuntos Regulatorios | intermedio | 20 |
| Curso de Importación de Medicamentos Vitales No Disponibles | Asuntos Regulatorios | intermedio | 20 |
| Curso de Modificaciones al Registro Sanitario de Medicamentos | Asuntos Regulatorios | intermedio | 20 |
| Curso de Registro Sanitario de Medicamentos Biológicos | Asuntos Regulatorios | intermedio | 20 |
| Curso de Registro Sanitario de Productos Fitoterapéuticos | Asuntos Regulatorios | intermedio | 20 |
| Curso de Registro Sanitario de Suplementos Dietarios | Asuntos Regulatorios | intermedio | 20 |
| Curso de Registro Sanitario de Vacunas | Asuntos Regulatorios | intermedio | 20 |
| Curso de Regulación Sanitaria de Gases Medicinales | Asuntos Regulatorios | intermedio | 20 |
| Curso de Regulación Sanitaria del Cannabis Medicinal en Colombia | Asuntos Regulatorios | intermedio | 20 |
| Curso de Regulación de Medicamentos Biosimilares | Asuntos Regulatorios | intermedio | 20 |
| Curso de Regulación de Medicamentos Homeopáticos | Asuntos Regulatorios | intermedio | 20 |
| Curso de Renovación de Registros Sanitarios de Medicamentos | Asuntos Regulatorios | intermedio | 20 |
| Curso de Respuesta a Requerimientos del INVIMA | Asuntos Regulatorios | intermedio | 20 |
| Curso de Farmacología Cardiovascular | Farmacología | intermedio | 20 |
| Curso de Farmacología Endocrina | Farmacología | intermedio | 20 |
| Curso de Farmacología Gastrointestinal | Farmacología | intermedio | 20 |
| Curso de Farmacología Oncológica | Farmacología | intermedio | 20 |
| Curso de Farmacología Renal | Farmacología | intermedio | 20 |
| Curso de Farmacología Respiratoria | Farmacología | intermedio | 20 |
| Curso de Farmacología de Anticoagulantes y Antiagregantes | Farmacología | intermedio | 20 |
| Curso de Farmacología del Sistema Nervioso Central | Farmacología | intermedio | 20 |
| Curso de Farmacoterapia de la Diabetes | Farmacología | intermedio | 20 |
| Curso de Farmacoterapia de la Hipertensión Arterial | Farmacología | intermedio | 20 |
| Curso de Farmacoterapia de la Insuficiencia Cardíaca | Farmacología | intermedio | 20 |
| Curso de Farmacoterapia del Asma y la EPOC | Farmacología | intermedio | 20 |
| Curso de Inmunoterapia Oncológica | Farmacología | intermedio | 20 |
| Curso de Psicofarmacología | Farmacología | intermedio | 20 |
| Curso de Quimioterapia Antineoplásica | Farmacología | intermedio | 20 |
| Curso de Terapias Dirigidas en Oncología | Farmacología | intermedio | 20 |

### Profesional: COP 80.000 (lista COP 114.000) · 13 cursos

| Curso | Área | Nivel | Horas |
|---|---|---|---|
| Curso de Liderazgo y Trabajo en Equipo | Habilidades Blandas | intermedio | 18 |
| Curso de Negociación y Persuasión | Habilidades Blandas | intermedio | 16 |
| Curso de Presentaciones Efectivas y Storytelling | Habilidades Blandas | intermedio | 16 |
| Curso de Marketing Digital Farmacéutico | Marketing Farmacéutico | intermedio | 6 |
| Curso de Publicidad y Promoción Ética de Medicamentos | Marketing Farmacéutico | intermedio | 6 |
| Curso de Visita Médica y Comunicación Basada en Evidencia | Marketing Farmacéutico | intermedio | 6 |
| Curso de bexaroteno para visitadores médicos | Visita Médica por Producto | avanzado | 6 |
| Curso de dapoxetina para visitadores médicos | Visita Médica por Producto | intermedio | 6 |
| Curso de interferón alfa-2b en colirio para visitadores médicos | Visita Médica por Producto | avanzado | 6 |
| Curso de lidocaína en parche para visitadores médicos | Visita Médica por Producto | intermedio | 6 |
| Curso de liraglutida para visitadores médicos | Visita Médica por Producto | intermedio | 6 |
| Curso de metoprolol para visitadores médicos | Visita Médica por Producto | intermedio | 6 |
| Curso de pidotimod para visitadores médicos | Visita Médica por Producto | intermedio | 6 |

### Esencial: COP 60.000 (lista COP 86.000) · 12 cursos

| Curso | Área | Nivel | Horas |
|---|---|---|---|
| Curso de Manipulación de Alimentos | Calidad | basico | 10 |
| Curso de Comunicación Asertiva en el Trabajo | Habilidades Blandas | basico | 14 |
| Curso de Inteligencia Emocional en el Trabajo | Habilidades Blandas | basico | 14 |
| Curso de Lenguaje Corporal y Comunicación No Verbal | Habilidades Blandas | basico | 12 |
| Curso de Oratoria: cómo hablar en público con seguridad | Habilidades Blandas | basico | 16 |
| Curso de Servicio al Cliente y Comunicación con el Paciente | Habilidades Blandas | basico | 14 |
| Curso para Hablar Frente a la Cámara: Oratoria Digital para Videos y Videollamadas | Habilidades Blandas | basico | 12 |
| Curso para perder el miedo a hablar en público | Habilidades Blandas | basico | 12 |
| Curso de Fundamentos del Marketing Farmacéutico | Marketing Farmacéutico | basico | 6 |
| Curso de Marketing en Droguerías y Farmacias | Marketing Farmacéutico | basico | 6 |
| Curso de cosméticos para visitadores médicos | Visita Médica por Producto | basico | 6 |
| Curso de vitamina D para visitadores médicos | Visita Médica por Producto | basico | 6 |

### Sin costo · 10 cursos

Los cursos para pacientes («Mi Tratamiento») y el de autocuidado de la tiroides siguen gratuitos: la migración solo cambia cursos que ya cobraban.

