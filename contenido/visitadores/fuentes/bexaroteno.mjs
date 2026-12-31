/**
 * Expediente de fuentes del curso de bexaroteno 75 mg en cápsulas para
 * visitadores médicos. Solo fuentes: aquí no hay clases.
 *
 * Cada `literal` se copió de la fuente abierta el 31 de diciembre de 2026.
 * `solo_resumen: true` = solo se leyó el resumen de PubMed; no apoya nada más
 * que lo que el resumen dice.
 *
 * Cómo leerlo:
 * - OJO con «vital no disponible». Bexaroteno NO aparece en el listado del
 *   INVIMA del 12 de noviembre de 2026 (b1). Tampoco se halló en los listados
 *   anteriores publicados desde marzo de 2016. Eso es el resultado de una
 *   búsqueda en los archivos, no una frase del INVIMA: por eso no lleva cita.
 * - Lo que sí hay son 15 autorizaciones de importación, todas para paciente
 *   específico, entre 2018 y 2025 (b2). Una autorización por paciente no es
 *   una indicación aprobada ni un registro sanitario.
 * - No se halló indicación autorizada por el INVIMA. En 2013 dijo que no
 *   cumplía para ser vital no disponible (b4) y en 2014 recomendó negarlo (b3).
 *   En 2017 repitió que está negado y fuera del listado (b23), aunque justificó
 *   casos de pacientes. Las autorizaciones de b2 están en la base de «vitales no
 *   disponibles»: el INVIMA revisa caso por caso (b24). Son 15 autorizaciones,
 *   no 15 pacientes. Las actas traen datos de pacientes: no copiarlos. No se halló registro sanitario
 *   en los datos abiertos del INVIMA. Lo debe confirmar la dueña del curso.
 * - Todo lo clínico sale de España (b9), Estados Unidos (b10) y guías de fuera.
 *   NO es lo aprobado en Colombia. Cada frase dice de qué país es.
 * - Si es vital no disponible, no puede tener publicidad de ninguna clase (b8).
 *
 * Fuentes que no coinciden (van juntas, no se escoge una):
 * - Estadio: España solo avanzados (b9); Estados Unidos no pone estadio (b10).
 * - Contraindicaciones: España da una lista larga (b9); Estados Unidos solo dos (b10).
 * - Controles: España cada mes (b9); Estados Unidos cada ocho semanas en lípidos
 *   e hígado (b10).
 * - Anticoncepción: la ficha técnica española la cuenta desde la prueba negativa (b9);
 *   el prospecto español (b26) y Estados Unidos (b10), desde un mes antes. Estados
 *   Unidos pide además prueba de embarazo cada mes. El curso usa lo más prudente:
 *   un mes antes.
 * - Fiebre: Estados Unidos pide llamar de inmediato (b10); el Instituto Nacional del
 *   Cáncer, atención urgente (b25). El curso usa lo más prudente: atención urgente.
 * - Ketoconazol: España dice que en teoría puede subir el bexaroteno (b9); Estados
 *   Unidos no vio cambio en un estudio (b10).
 * - Dosis inicial: 300 mg/m² en las fichas (b9, b10); el consenso internacional
 *   de 2026 acepta empezar con 150 a 225 (b11).
 * - Tiroides: el resumen británico de 2013 dice hipotiroidismo «primario» (b13).
 *   El estudio de 1999, los ensayos y la guía de 2026 dicen central (b14, b15, b11).
 * - Respuesta con 300 mg/m²: 51 o 31 % en España según la escala (b9), cerca de
 *   32 % en Estados Unidos (b10) y 45 % en la publicación (b16).
 * - Con PUVA: el consenso de 2026 lo nombra (b11); Cochrane no halló ventaja clara (b19).
 *
 * No se pudo abrir: ESMO 2018, guía británica BAD 2018 y NCCN. De EORTC 2023 solo
 * se leyó el resumen, que no menciona bexaroteno (b12). No se cita nada de su texto.
 * No se halló ningún estudio de bexaroteno hecho en Colombia (b22 no lo menciona).
 */
export const FUENTES = {
  b1: {
    cita: 'Instituto Nacional de Vigilancia de Medicamentos y Alimentos. Listado de medicamentos vitales no disponibles. Bogotá: INVIMA; 12 de noviembre de 2026 [consultado el 31 de diciembre de 2026].',
    url: 'https://www.invima.gov.co/biblioteca/download/146189',
    dice: [
      { es: 'Colombia: el listado de vitales no disponibles reúne los conceptos de la Comisión Revisora del INVIMA.', literal: 'Este listado de Medicamentos Vitales No disponibles corresponde al consolidado periódico de los conceptos que han sido emitidos por la Comisión Revisora' },
      { es: 'Colombia: en el listado, la indicación autorizada es la que aprueban las Salas Especializadas del INVIMA.', literal: 'La indicación autorizada es la aprobada por las Salas Especializadas de la Comisión Revisora del Invima.' },
    ],
  },
  b2: {
    cita: 'Instituto Nacional de Vigilancia de Medicamentos y Alimentos. Medicamentos vitales no disponibles: autorizaciones de importación [conjunto de datos]. Bogotá: Datos Abiertos Colombia; actualizado el 16 de diciembre de 2026 [consultado el 31 de diciembre de 2026].',
    url: 'https://www.datos.gov.co/d/sdmr-tfmf',
    dice: [
      { es: 'Colombia: el INVIMA registra 15 autorizaciones de importación de bexaroteno, todas para paciente específico.', literal: '"principio_activo1":"BEXAROTENO","tipo_de_solicitud":"PACIENTE ESPECIFICO","autorizaciones":"15"' },
      { es: 'Colombia: la primera autorización de esa base es del 9 de febrero de 2018 y la última del 19 de junio de 2025.', literal: '"primera":"2018-02-09T05:00:00.000","ultima":"2025-06-19T05:00:00.000"' },
      { es: 'Colombia: en 14 de las 15 autorizaciones el diagnóstico anotado es enfermedad de Sézary.', literal: '"diagnostico_cie_1no_reporta":"ENFERMEDAD DE SEZARY","c_digo_diagnostico_cie_10":"C841","autorizaciones":"14"' },
      { es: 'Colombia: solo 1 de las 15 autorizaciones anota micosis fungoide.', literal: '"diagnostico_cie_1no_reporta":"MICOSIS FUNGOIDE","c_digo_diagnostico_cie_10":"C840","autorizaciones":"1"' },
    ],
  },
  b3: {
    cita: 'Instituto Nacional de Vigilancia de Medicamentos y Alimentos, Comisión Revisora, Sala Especializada de Medicamentos y Productos Biológicos. Acta No. 11 de 2014 SEMPB, segunda parte, sesión del 16 al 18 de junio de 2014, numeral 3.1.1.4, bexaroteno 75 mg en cápsulas blandas. Bogotá: INVIMA; 2014.',
    url: 'https://www.invima.gov.co/invima_website/static/attachments/medicamentos_sala_especializada_medicamentos_sintesis/Acta_20No._2011_20de_202014_20SEMPB_20SEGUNDA_20PARTE.pdf',
    dice: [
      { es: 'Colombia, 2014: la indicación que pidió el interesado era para estadios avanzados, tras al menos un tratamiento sistémico. Es lo pedido, no lo aprobado.', literal: 'cutáneas de pacientes en estadios avanzados de linfoma cutáneo de células T (LCCT) resistentes, al menos, a un tratamiento sistémico.' },
      { es: 'Colombia, 2014: la Sala del INVIMA recomendó negar el producto, porque los argumentos no bastaban para saber su utilidad y su seguridad.', literal: 'recomienda negar el producto de la referencia, por cuanto la argumentación presentada no es suficiente para determinar la verdadera utilidad y seguridad del producto en la indicación propuesta' },
      { es: 'Colombia, 2014: el INVIMA señaló que no llegó evidencia clínica nueva, como la había pedido en 2013.', literal: 'sin allegar nueva evidencia clínica como se solicitó mediante Acta No. 39 de 2013, numeral 3.1.1.2.' },
      { es: 'Colombia: entre los datos que el INVIMA había pedido estaban la supervivencia global y la calidad de vida.', literal: '1. Datos de supervivencia global 2. Calidad de vida' },
    ],
  },
  b4: {
    cita: 'Instituto Nacional de Vigilancia de Medicamentos y Alimentos, Comisión Revisora, Sala Especializada de Medicamentos y Productos Biológicos. Acta No. 43 de 2013 SEMPB, sesión extraordinaria del 20 de septiembre de 2013, numeral 3.9.68, bexaroteno 75 mg. Bogotá: INVIMA; 2013.',
    url: 'https://www.invima.gov.co/invima_website/static/attachments/medicamentos_sala_especializada_medicamentos_sintesis/Acta_20No_2043_20de_202013_20SEMPB.pdf',
    dice: [
      { es: 'Colombia, 2013: el INVIMA consideró que bexaroteno no cumplía las condiciones para ser declarado vital no disponible.', literal: 'no cumple las condiciones para ser declarado Medicamento Vital No Disponible según el Artículo 2° del Decreto 481 del 2004.' },
      { es: 'Colombia, 2013: en ese mismo caso recomendó usarlo, porque estaba bien justificado. Vale para un caso clínico, no para todos.', literal: 'la Sala recomienda el uso del producto solicitado por cuanto está suficientemente justificado.' },
    ],
  },
  b5: {
    cita: 'Colombia, Ministerio de la Protección Social. Decreto 481 de 2004, por el cual se dictan normas tendientes a incentivar la oferta de medicamentos vitales no disponibles en el país. Bogotá; 18 de febrero de 2004.',
    url: 'https://normograma.invima.gov.co/normograma/compilacion/docs/decreto_0481_2004.htm',
    dice: [
      { es: 'Colombia: un vital no disponible es indispensable e irremplazable, y no está en el país o no alcanza, por su baja rentabilidad.', literal: 'Es un medicamento indispensable e irremplazable para salvaguardar la vida o aliviar el sufrimiento de un paciente o un grupo de pacientes y que por condiciones de baja rentabilidad en su comercialización, no se encuentra disponible en el país o las cantidades no son suficientes.' },
      { es: 'Colombia: la Sala Especializada del INVIMA hace el listado y lo mantiene al día.', literal: 'establecerá y actualizará en forma permanente el listado de los medicamentos vitales no disponibles.' },
      { es: 'Colombia: uno de los criterios es que no tenga sustitutos en el mercado.', literal: 'Que no cuente con sustitutos en el mercado.' },
      { es: 'Colombia: otro criterio es que no esté en investigación clínica.', literal: 'Que no se encuentre en fase de investigación clínica;' },
      { es: 'Colombia: los que la Comisión Revisora define como vitales no disponibles no necesitan registro sanitario.', literal: 'no requerirán registro sanitario para su producción, importación y/o comercialización.' },
      { es: 'Colombia: la importación para un paciente la puede hacer el mismo paciente, otra persona o una empresa constituida.', literal: 'podrá ser realizada por el mismo paciente o por una persona natural o jurídica pública o privada legalmente constituida' },
      { es: 'Colombia: se piden la fórmula y el resumen de la historia, con dosis, duración y cantidad, firmados por el médico tratante.', literal: 'Fórmula médica y resumen de la historia clínica en donde se indique la dosis, tiempo de duración del tratamiento, nombre del medicamento y cantidad, la cual debe estar firmada por el médico tratante' },
      { es: 'Colombia: la autorización sirve una sola vez. Se puede pedir de nuevo con otra fórmula.', literal: 'se concede por una sola vez y podrá ser nuevamente solicitada según prescripción médica.' },
      { es: 'Colombia: también se puede autorizar para más de un paciente, con otros requisitos.', literal: 'El Invima podrá autorizar la importación de medicamentos vitales no disponibles para más de un paciente, siempre que se cumplan los siguientes requisitos:' },
      { es: 'Colombia: para más de un paciente, quien lo pide debe estar autorizado para distribuir medicamentos.', literal: 'El solicitante podrá ser cualquier entidad pública o privada legalmente constituida, debidamente autorizada para la distribución de medicamentos' },
    ],
  },
  b6: {
    cita: 'Colombia, Ministerio de Salud y Protección Social. Decreto 2498 de 2018, por el cual se determina la permanencia de un reglamento técnico en materia de medicamentos vitales no disponibles en el país. Bogotá; 29 de diciembre de 2018.',
    url: 'https://normograma.invima.gov.co/normograma/compilacion/docs/decreto_2498_2018.htm',
    dice: [
      { es: 'Colombia: en 2018 el Gobierno decidió que el Decreto 481 de 2004 sigue vigente.', literal: 'Determinar la permanencia del reglamento técnico contenido en el Decreto 481 de 2004' },
    ],
  },
  b7: {
    cita: 'Instituto Nacional de Vigilancia de Medicamentos y Alimentos. Resolución 2024015321 de 2024, reportes de eventos adversos y programas de farmacovigilancia, artículos 18, 19 y 23. Bogotá: INVIMA; 2024.',
    url: 'https://normograma.invima.gov.co/normograma/compilacion/docs/resolucion_invima_15321_2024.htm',
    dice: [
      { es: 'Colombia: quien importa un vital no disponible reporta todo evento adverso, serio o no serio, en 15 días calendario.', literal: 'los eventos adversos serios y no serios dentro de los quince (15) días calendario a partir del día siguiente al que se haya tenido conocimiento del evento adverso.' },
      { es: 'Colombia: si al importador no le aplica eReporting Industria, el prestador de salud reporta en VigiFlow.', literal: 'será el prestador de servicios de salud el responsable de notificar en el Sistema VigiFlow cualquier evento adverso asociado a un medicamento vital no disponible.' },
      { es: 'Colombia: el paciente o el profesional independiente reporta en la plataforma eReporting.', literal: 'deberá notificar directamente en la plataforma de eReporting de paciente y profesionales de la salud.' },
      { es: 'Colombia: si se importó para más de un paciente, hay un informe a los tres meses y luego cada tres meses.', literal: 'dentro de los tres (3) meses siguientes a la fecha de autorización de importación y posteriormente cada tres (3) meses, hasta el agotamiento o vencimiento del producto' },
      { es: 'Colombia: esta resolución rige desde el 1 de marzo de 2025.', literal: 'La presente resolución rige a partir del 1 de marzo de 2025' },
    ],
  },
  b8: {
    cita: 'Colombia, Ministerio de Salud y Protección Social. Resolución 1896 de 2023, información, promoción y publicidad de medicamentos y productos fitoterapéuticos, artículos 2 y 13. Bogotá; 2023.',
    url: 'https://normograma.invima.gov.co/normograma/compilacion/docs/resolucion_minsaludps_1896_2023.htm',
    dice: [
      { es: 'Colombia: los vitales no disponibles no pueden tener ninguna publicidad.', literal: 'No podrán ser objeto de publicidad alguna: 1. Los medicamentos vitales no disponibles y las preparaciones magistrales.' },
      { es: 'Colombia: responder por escrito, sin publicidad, una duda técnica o científica no entra en esta resolución.', literal: 'Correspondencia acompañada de cualquier documento o comunicación electrónica no publicitario necesario para atender inquietudes técnicas y científicas de un determinado medicamento.' },
      { es: 'Colombia: tampoco entra la información científica que se da en conferencias y eventos.', literal: 'Que incluya la información científica proporcionada en conferencias y eventos.' },
    ],
  },
  b9: {
    cita: 'Agencia Española de Medicamentos y Productos Sanitarios, CIMA. Ficha técnica de bexaroteno 75 mg cápsulas blandas, registro 86479. Madrid: AEMPS; revisión de septiembre de 2026 [consultado el 31 de diciembre de 2026].',
    url: 'https://cima.aemps.es/cima/dochtml/ft/86479/FT_86479.html',
    dice: [
      { es: 'Ficha española: está contraindicado si hay alergia al bexaroteno o a sus excipientes.', literal: 'Hipersensibilidad al principio activo o a alguno de los excipientes' },
      { es: 'Ficha española: no se sabe si pasa a la leche; quien amamanta no debe tomarlo.', literal: 'Se desconoce si el bexaroteno se excreta en la leche humana. Las madres que están amamantando no deberán tomar bexaroteno.' },
      { es: 'Ficha española: los triglicéridos deben estar normales, o corregirse, antes de empezar.', literal: 'deberán ser normales o normalizarse con la intervención apropiada antes del tratamiento de bexaroteno' },
      { es: 'Ficha española: se han comunicado depresión, ansiedad y cambios de ánimo.', literal: 'Se han comunicado depresión, empeoramiento de la depresión, ansiedad y alteraciones del estado de ánimo' },
      { es: 'Ficha española: hay que reducir la exposición al sol y evitar las lámparas ultravioleta.', literal: 'reduzcan al mínimo su exposición al sol y eviten las lámparas de luz ultravioleta' },
      { es: 'Ficha española: con mareo o dificultad para ver no se debe conducir.', literal: 'se han comunicado mareos y dificultades visuales en pacientes tratados' },
      { es: 'Ficha española: la vitamina A en suplementos se limita a 15.000 UI al día.', literal: 'se aconseja a los pacientes limitar los suplementos de vitamina A a ?15,000' },
      { es: 'Ficha española: es para la piel en estadios avanzados del linfoma cutáneo de células T, en adultos que no respondieron al menos a un tratamiento sistémico.', literal: 'está indicado en el tratamiento de las manifestaciones cutáneas de pacientes en estadios avanzados de linfoma cutáneo de células T (LCCT) en pacientes adultos resistentes, al menos, a un tratamiento sistémico.' },
      { es: 'Ficha española: solo lo inician y lo siguen médicos con experiencia en este linfoma.', literal: 'será iniciado y mantenido únicamente por médicos con experiencia en el tratamiento de pacientes con LCCT.' },
      { es: 'Ficha española: la dosis inicial es de 300 mg/m² al día.', literal: 'La dosis inicial recomendada es de 300 mg/m2/día.' },
      { es: 'Ficha española: con superficie de 1,63 a 1,87 m² son 525 mg al día, es decir, 7 cápsulas de 75 mg.', literal: '1,63 - 1,87 525 7' },
      { es: 'Ficha española: con superficie de 1,38 a 1,62 m² son 450 mg al día, es decir, 6 cápsulas de 75 mg.', literal: '1,38 - 1,62 450 6' },
      { es: 'Ficha española: con superficie de 1,88 a 2,12 m² son 600 mg al día, es decir, 8 cápsulas de 75 mg.', literal: '1,88 - 2,12 600 8' },
      { es: 'Ficha española: si hay toxicidad se baja a 200 y luego a 100 mg/m² al día, o se suspende por un tiempo.', literal: 'podrá modificarse a 200 mg/m2/día, luego a 100 mg/m2/día o incluso suspenderse temporalmente, si es necesario debido a la aparición de la toxicidad.' },
      { es: 'Ficha española: se toma una sola vez al día con una comida y sin masticar.', literal: 'se deben tomar en dosis única oral diaria con una comida. La cápsula no se debe masticar.' },
      { es: 'Ficha española: no se recomienda en menores de 18 años, porque no hay datos.', literal: 'No se ha establecido la seguridad y eficacia de bexaroteno en niños (de menos de 18 años). No se dispone de datos.' },
      { es: 'Ficha española: está contraindicado en embarazo, lactancia y mujeres en edad fértil sin anticoncepción eficaz.', literal: 'Embarazo o lactancia. Mujeres en edad fértil que no toman medidas anticonceptivas eficaces.' },
      { es: 'Ficha española: también se contraindica con pancreatitis previa, colesterol o triglicéridos sin controlar y exceso de vitamina A.', literal: 'Historial de pancreatitis. Hipercolesterolemia incontrolada. Hipretrigliceridemia incontrolada. Hipervitaminosis A.' },
      { es: 'Ficha española: también se contraindica con tiroides sin controlar, insuficiencia hepática o infección sistémica activa.', literal: 'Enfermedad tiroidea no controlada. Insuficiencia hepática. Infección sistémica activa.' },
      { es: 'Ficha española: los lípidos se miden en ayunas antes de empezar.', literal: 'Deberán realizarse determinaciones de lípidos en sangre (triglicéridos y colesterol) en ayunas antes de comenzar el tratamiento de bexaroteno' },
      { es: 'Ficha española: luego se miden cada semana, por dos a cuatro semanas, y después al menos cada mes.', literal: 'a intervalos semanales hasta establecer la respuesta lipídica al bexaroteno, lo que normalmente se da de dos a cuatro semanas más tarde, y posteriormente a intervalos, como mínimo, de un mes.' },
      { es: 'Ficha española: la meta es mantener los triglicéridos por debajo de 4,52 mmol/l.', literal: 'Se hará todo lo posible por mantener los niveles de triglicéridos por debajo de 4,52 mmol/l para reducir el riesgo de secuelas clínicas.' },
      { es: 'Ficha española: gemfibrozilo sube mucho el bexaroteno en sangre. No se conoce por qué.', literal: 'la administración concomitante de gemfibrozilo ocasionó importantes aumentos en las concentraciones plasmáticas de bexaroteno. Se desconoce el mecanismo de esta interacción.' },
      { es: 'Ficha española: por eso no se recomienda junto con gemfibrozilo.', literal: 'No se recomienda la administración concomitante de gemfibrozilo con bexaroteno.' },
      { es: 'Ficha española: las pruebas de hígado se hacen antes, cada semana el primer mes y luego cada mes.', literal: 'Hay que obtener las PFH basales, y vigilarlas atentamente cada semana durante el primer mes y después una vez todos los meses.' },
      { es: 'Ficha española: se piensa en suspender si las transaminasas o la bilirrubina pasan de tres veces el límite normal.', literal: 'si los resultados de la prueba son más del triple del límite superior de los valores normales para GOT/AST, GPT/ALT, o bilirrubina.' },
      { es: 'Ficha española: la tiroides se mide antes de empezar y luego al menos cada mes.', literal: 'Se deben obtener pruebas iniciales de la función tiroidea y posteriormente vigilarla al menos cada mes durante el tratamiento' },
      { es: 'Ficha española: el hipotiroidismo suele aparecer entre 4 y 8 semanas después de empezar.', literal: 'El hipotiroidismo se produce por lo general entre 4 y 8 semanas después de iniciar el tratamiento.' },
      { es: 'Ficha española: los leucocitos se miden antes, cada semana el primer mes y luego cada mes.', literal: 'La determinación del recuento de leucocitos con fórmula leucocitaria deberá obtenerse al inicio, cada semana durante el primer mes y posteriormente todos los meses.' },
      { es: 'Ficha española: si hay dificultades para ver, se necesita revisión por oftalmología.', literal: 'Cualquier paciente tratado con bexaroteno que experimente dificultades visuales deberá someterse a una revisión oftalmológica apropiada.' },
      { es: 'Ficha española: se aconseja limitar los suplementos de vitamina A, para no sumar efectos tóxicos.', literal: 'Dada la relación entre bexaroteno y vitamina A, se aconseja a los pacientes limitar los suplementos de vitamina A' },
      { es: 'Ficha española: con insulina, sulfonilureas o tiazolidinedionas puede bajar el azúcar. Solo, no se han comunicado casos.', literal: 'el bexaroteno puede potenciar la acción de dichos agentes, produciendo hipoglucemia. No se han comunicado casos de hipoglicemia asociados al uso de bexaroteno como monoterapia.' },
      { es: 'Ficha española: se necesita una prueba de embarazo negativa una semana antes de empezar.', literal: 'Una semana antes de empezar el tratamiento de bexaroteno, deberá obtenerse una prueba de embarazo negativa' },
      { es: 'Ficha española: la anticoncepción va desde esa prueba negativa hasta al menos un mes después de terminar.', literal: 'desde el momento de la prueba de embarazo negativa, de la iniciación del tratamiento, durante el mismo y por lo menos durante un mes después de terminar o suspender el tratamiento.' },
      { es: 'Ficha española: se recomiendan dos formas fiables de anticoncepción a la vez.', literal: 'se recomienda el empleo simultáneo de dos formas fiables de anticoncepción.' },
      { es: 'Ficha española: uno de los métodos debe ser no hormonal, porque podría bajar el efecto de los anticonceptivos orales.', literal: 'se recomienda el uso concomitante de un método anticonceptivo fiable no hormonal.' },
      { es: 'Ficha española: el hombre usa condón si su pareja está o puede quedar embarazada, hasta al menos un mes después de la última dosis.', literal: 'deberán usar condones durante el coito mientras estén tomando bexaroteno y por lo menos durante un mes después de la última dosis.' },
      { es: 'Ficha española: en teoría, ketoconazol, itraconazol, claritromicina o eritromicina pueden subir el bexaroteno en sangre.', literal: 'tales como ketoconazol, itraconazol, inhibidores de las proteasas, claritromicina y eritromicina pueden producir, en teoría, un aumento de las concentraciones de bexaroteno en plasma.' },
      { es: 'Ficha española: en teoría, rifampicina, fenitoína, dexametasona o fenobarbital pueden bajarlo.', literal: 'tales como rifampicina, fenitoína, dexametasona o fenobarbital pueden producir en teoría una reducción de las concentraciones de bexaroteno en plasma.' },
      { es: 'Ficha española: en teoría, el jugo de pomelo (toronja) puede subir el bexaroteno en sangre.', literal: 'el zumo de pomelo puede potenciar, en teoría, las concentraciones plasmáticas de bexaroteno.' },
      { es: 'Ficha española: también son factores de riesgo de pancreatitis el exceso de alcohol, la diabetes sin controlar y la enfermedad del conducto biliar.', literal: 'consumo excesivo de alcohol, diabetes mellitus incontrolada, afección del conducto biliar' },
      { es: 'Ficha española: quien toma bexaroteno no debe donar sangre.', literal: 'Los pacientes que estén recibiendo bexaroteno no deberán donar sangre.' },
      { es: 'Ficha española: en 109 pacientes con 300 mg/m² al día, lo más frecuente fue lípidos altos (74 %), hipotiroidismo (29 %) y colesterol alto (28 %).', literal: 'fueron hiperlipemia (principalmente triglicéridos elevados) (74%), hipotiroidismo (29%), hipercolesterolemia (28%), cefalea (27%), leucopenia (20%)' },
      { es: 'Ficha española: activa los receptores de retinoides X (RXR), que regulan cómo la célula madura, se multiplica y muere.', literal: 'dichos receptores funcionan como factores de transcripción que regulan procesos tales como diferenciación y proliferación celular, apoptosis y sensibilización a la insulina.' },
      { es: 'Ficha española: no se conoce el mecanismo exacto en este linfoma.', literal: 'se desconoce el mecanismo de acción exacto del bexaroteno en el tratamiento de linfoma cutáneo de células T (LCCT).' },
      { es: 'Ficha española: en 61 pacientes avanzados respondió el 51 % según la evaluación global del médico.', literal: 'se dio una tasa de respuesta total, según la evaluación global del clínico, del 51% (31/61) con una tasa de respuesta clínica total del 3%.' },
      { es: 'Ficha española: en esos mismos 61 pacientes respondió el 31 % según una puntuación de signos de la piel.', literal: 'Según esta puntuación compuesta, se dio una tasa de respuesta total del 31% (19/61)' },
    ],
  },
  b10: {
    cita: 'U.S. Food and Drug Administration. Bexarotene capsules, 75 mg: prescribing information. En: DailyMed [Internet]. Bethesda: National Library of Medicine; revisión de mayo de 2026 [consultado el 31 de diciembre de 2026].',
    url: 'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=2d1eb4bd-51f9-4c9b-9fb1-0be5e30a3dc5',
    dice: [
      { es: 'Etiqueta de Estados Unidos: la pancreatitis puede venir con náusea, vómito y dolor en el abdomen o en la espalda.', literal: 'pancreatitis, which may be accompanied by nausea, vomiting, and abdominal or back pain' },
      { es: 'Etiqueta de Estados Unidos: con fiebre hay que llamar de inmediato al equipo de salud.', literal: 'immediately contact their healthcare provider should they develop a fever' },
      { es: 'Etiqueta de Estados Unidos: con piel amarilla, falta de apetito, sangrado o morados hay que llamar de inmediato.', literal: 'immediately contact their healthcare provider if signs of liver failure occur, including jaundice, anorexia, bleeding, or bruising' },
      { es: 'Etiqueta de Estados Unidos: la prueba de embarazo negativa se pide en la semana antes de empezar.', literal: 'within one week prior to bexarotene therapy' },
      { es: 'Etiqueta de Estados Unidos: el hipotiroidismo se reportó como evento adverso en 29 % con 300 mg/m².', literal: '24 (29)' },
      { es: 'Etiqueta de Estados Unidos: es para la piel del linfoma cutáneo de células T si falló al menos un tratamiento sistémico. No pone estadio.', literal: 'indicated for the treatment of cutaneous manifestations of cutaneous T-cell lymphoma in patients who are refractory to at least one prior systemic therapy.' },
      { es: 'Etiqueta de Estados Unidos: está contraindicado en el embarazo, porque los retinoides causan defectos al nacer.', literal: 'Bexarotene is a member of the retinoid class of drugs that is associated with birth defects in humans and is contraindicated in females who are pregnant.' },
      { es: 'Etiqueta de Estados Unidos: la otra contraindicación es la hipersensibilidad grave conocida.', literal: 'contraindicated in patients with a known serious hypersensitivity to bexarotene or other components of the product.' },
      { es: 'Etiqueta de Estados Unidos: si a las ocho semanas no hay respuesta y se tolera bien, se puede subir a 400 mg/m² al día.', literal: 'If there is no tumor response after eight weeks of treatment and if the initial dose of 300 mg/m2/day is well tolerated, the dose may be escalated to 400 mg/m2/day with careful monitoring.' },
      { es: 'Etiqueta de Estados Unidos: los lípidos se miden cada semana, por dos a cuatro semanas, y luego cada ocho semanas.', literal: 'which usually occurs within two to four weeks, and monitor at eight week intervals thereafter.' },
      { es: 'Etiqueta de Estados Unidos: la meta es mantener los triglicéridos por debajo de 400 mg/dL.', literal: 'Maintain triglyceride levels below 400 mg/dL to reduce the risk of clinical sequelae' },
      { es: 'Etiqueta de Estados Unidos: con 300 mg/m² o más, cerca de 70 % tuvo triglicéridos por encima de 2,5 veces el límite normal.', literal: 'About 70% of patients with CTCL who received an initial dose of ≥300 mg/m2/day of bexarotene had fasting triglyceride levels greater than 2.5 times the upper limit of normal.' },
      { es: 'Etiqueta de Estados Unidos: el 60 % del grupo de 300 mg/m² recibió medicamentos para bajar los lípidos.', literal: 'In the 300 mg/m2/day initial dose group, 60% of patients were given lipid lowering drugs.' },
      { es: 'Etiqueta de Estados Unidos: hay que evitar gemfibrozilo con bexaroteno.', literal: 'avoid gemfibrozil use with bexarotene' },
      { es: 'Etiqueta de Estados Unidos: bexaroteno, a 400 mg/m² al día, bajó a la mitad la exposición a la atorvastatina.', literal: 'The exposure (AUC) to atorvastatin (a substrate for CYP3A4) decreased by half when atorvastatin was co-administered with bexarotene (400 mg/m2 orally once daily).' },
      { es: 'Etiqueta de Estados Unidos: en un estudio, ketoconazol no cambió el bexaroteno en sangre.', literal: 'concomitant administration of multiple doses of ketoconazole with bexarotene did not alter bexarotene plasma concentrations.' },
      { es: 'Etiqueta de Estados Unidos: hubo pancreatitis aguda en 4 pacientes con este linfoma y en 6 con otros cánceres. Un caso fue mortal.', literal: 'Acute pancreatitis, including a fatal case, has been reported in four patients with CTCL and in six patients with non-CTCL cancers treated with bexarotene' },
      { es: 'Etiqueta de Estados Unidos: en esos casos de pancreatitis, el valor más bajo de triglicéridos fue de 770 mg/dL.', literal: 'the lowest being 770 mg/dL in one patient' },
      { es: 'Etiqueta de Estados Unidos: quien murió por pancreatitis tenía otro cáncer, no este linfoma.', literal: 'CTCL cancer died of pancreatitis' },
      { es: 'Etiqueta de Estados Unidos: si se sospecha pancreatitis, se interrumpe y se evalúa.', literal: 'Interrupt bexarotene and evaluate if pancreatitis is suspected.' },
      { es: 'Etiqueta de Estados Unidos: el hígado se controla a la primera, segunda y cuarta semana, y luego al menos cada ocho semanas.', literal: 'monitor LFTs after one, two and four weeks of treatment initiation, and if stable, at least every eight weeks thereafter during treatment.' },
      { es: 'Etiqueta de Estados Unidos: cerca de la mitad de los tratados tiene hipotiroidismo. Es reversible y bajan la T4 y la TSH.', literal: 'Bexarotene induces hypothyroidism in about half of all patients treated by causing a reversible reduction in levels of thyroid hormone (total thyroxine [total T4]) and thyroid-stimulating hormone (TSH).' },
      { es: 'Etiqueta de Estados Unidos: el 37 % del grupo de 300 mg/m² recibió hormona tiroidea.', literal: '37% of patients were treated with thyroid hormone replacement.' },
      { es: 'Etiqueta de Estados Unidos: hubo leucopenia en 18 % con 300 mg/m² al día.', literal: 'occurred in 18% of patients with CTCL receiving an initial dose of 300 mg/m2/day of bexarotene.' },
      { es: 'Etiqueta de Estados Unidos: con más de 300 mg/m² al día, la leucopenia subió a 43 %.', literal: 'Patients receiving an initial dose greater than 300 mg/m2/day of bexarotene had an incidence of leukopenia of 43%.' },
      { es: 'Etiqueta de Estados Unidos: la leucopenia suele aparecer entre cuatro y ocho semanas después de empezar.', literal: 'The usual time to onset of leukopenia was four to eight weeks after initiating bexarotene.' },
      { es: 'Etiqueta de Estados Unidos: 15 de 79 pacientes tuvieron cataratas nuevas o que empeoraron.', literal: 'New cataracts or worsening of previous cataracts occurred in 15 of 79 patients who were monitored with serial slit lamp examinations.' },
      { es: 'Etiqueta de Estados Unidos: no se sabe si las cataratas fueron por bexaroteno, porque no hubo grupo de comparación.', literal: 'the relationship of bexarotene and cataracts cannot be determined in the absence of an appropriate control group.' },
      { es: 'Etiqueta de Estados Unidos: la vitamina A no debe pasar de 15.000 UI al día.', literal: 'Advise patients to limit vitamin A intake to ≤15,000 IU/day to avoid potential additive toxic effects.' },
      { es: 'Etiqueta de Estados Unidos: la prueba de embarazo se repite cada mes durante el tratamiento.', literal: 'Obtain another pregnancy test at monthly intervals while the patient remains on bexarotene.' },
      { es: 'Etiqueta de Estados Unidos: la anticoncepción empieza un mes antes y sigue al menos un mes después.', literal: 'Effective contraception must be used for one month prior to the initiation of therapy, during therapy and for at least one month following discontinuation of therapy' },
      { es: 'Etiqueta de Estados Unidos: el hombre usa condón si su pareja está o puede quedar embarazada, hasta al menos un mes después.', literal: 'must use condoms during sexual intercourse while taking bexarotene and for at least one month after the last dose of drug.' },
      { es: 'Etiqueta de Estados Unidos: los dos ensayos principales sumaron 152 pacientes. Fueron abiertos y se compararon con datos históricos, no con otro grupo.', literal: 'in two multicenter, open-label, historically-controlled clinical trials' },
      { es: 'Etiqueta de Estados Unidos: con 300 mg/m² al día, 1 de 62 pacientes (1,6 %) tuvo respuesta completa y 19 de 62 (30 %), parcial.', literal: 'At the initial dose of 300 mg/m2/day, 1/62 (1.6%) of patients had a complete clinical tumor response and 19/62 (30%) of patients had a partial tumor response.' },
      { es: 'Etiqueta de Estados Unidos: un ensayo posterior con 59 personas comparó dosis. Respondió el 34,5 % con 300 mg/m² y el 23,3 % con 150, según los signos de la piel.', literal: 'with respect to the CA (34.5% vs 23.3%), Physicians Global Assessment (PGA) (37.9% vs 20.0%)' },
      { es: 'Etiqueta de Estados Unidos: en ese ensayo, con 300 mg/m² la respuesta duró una mediana de 60 a 86,5 días, según la medida.', literal: 'was 86.5 days, 72.0 days and 60.0 days respectively.' },
      { es: 'Etiqueta de Estados Unidos: en ese ensayo, nadie con 150 mg/m² tuvo triglicéridos de 800 mg/dL o más.', literal: 'Severe hypertriglyceridemia (≥800 mg/dL) was not seen in any subject in the lower dosage arm.' },
    ],
  },
  b11: {
    cita: 'Onida F, Quaglino P, Scarisbrick J, Sureda A, Hodak E, Papadavid E, et al. Management of advanced mycosis fungoides and Sézary syndrome: international recommendations for systemic treatments and allogeneic hematopoietic cell transplantation from the European Hematology Association, the EORTC Cutaneous Lymphoma Tumours Group, the International Society for Cutaneous Lymphoma, and the Lymphoma Working Party of the EBMT. Hemasphere. 2026;10(11):e70505. doi: 10.1002/hem3.70505. PMID: 42992161.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC13738200/',
    dice: [
      { es: 'Consenso internacional 2026: en estadio IIB nombra PUVA más bexaroteno oral como una opción posible.', literal: 'combination therapy (CoT) with PUVA plus oral bexarotene and/or peg‐IFN‐α, with or without limited‐field RT targeting individual lesions, may represent a valid therapeutic option' },
      { es: 'Consenso internacional 2026: la micosis fungoide y el síndrome de Sézary son las formas más comunes de linfoma cutáneo de células T.', literal: 'represent the most common forms of cutaneous T-cell lymphomas (CTCL).' },
      { es: 'Datos de Estados Unidos: aparecen cerca de 4 a 6 casos por millón de habitantes al año. No es un dato de Colombia.', literal: 'data report an annual incidence of approximately 4–6 cases per million inhabitants.' },
      { es: 'Consenso internacional 2026: el síndrome de Sézary es eritrodermia, compromiso de la sangre (B2) y el mismo clon de células T en piel y sangre.', literal: 'Sézary syndrome is defined by erythroderma (T4), B2 blood involvement, and demonstration of an identical T-cell clone in skin and peripheral blood.' },
      { es: 'Consenso internacional 2026: el estadio marca el pronóstico. En estadios IA a IIA la supervivencia es excelente; en avanzados es mucho peor.', literal: 'While patients with early-stage MF (IA–IIA) have excellent survival outcomes, those with advanced-stage MF (IIB–IV) or SS have a significantly worse prognosis.' },
      { es: 'Consenso internacional 2026: en estadios avanzados no hay un tratamiento estándar para todos, porque faltan ensayos que comparen.', literal: 'Given the absence of prospective comparative trials and variability in drug availability, there is no universal standard of care' },
      { es: 'Consenso internacional 2026: la dosis de la ficha es de 300 mg/m² al día, solo o combinado.', literal: 'The standard labeled dose is 300 mg/m2/day, alone or combined with SDT, extracorporeal photopheresis (ECP), or interferon-α (IFN-α).' },
      { es: 'Consenso internacional 2026: se puede empezar con 150 a 225 mg/m² al día para reducir los efectos adversos.', literal: 'can be started from 150–225 mg/m2/day to reduce side effects' },
      { es: 'Consenso internacional 2026: hay que reemplazar la hormona tiroidea y tratar los lípidos desde antes, con control estrecho.', literal: 'it requires pre-emptive management of metabolic adverse effects, including routine thyroid hormone replacement and lipid-lowering therapy, together with close monitoring of lipid and thyroid function.' },
      { es: 'Consenso internacional 2026: se vigilan el riesgo para el embarazo, el hipotiroidismo central y los lípidos altos.', literal: 'Monitoring is required for teratogenicity, central hypothyroidism, and hyperlipidemia' },
      { es: 'Consenso internacional 2026: para los lípidos prefiere el fenofibrato.', literal: 'thyroid replacement and lipid-lowering therapy (preferably fenofibrate) are often necessary.' },
      { es: 'Consenso internacional 2026: en Sézary, bexaroteno se combina con frecuencia con fotoféresis extracorpórea o con interferón.', literal: 'In SS, they are frequently combined with ECP or IFN-α to enhance skin responses and improve disease control.' },
      { es: 'Límite del consenso internacional 2026: varios autores declaran pagos de laboratorios que venden tratamientos.', literal: 'Pietro Quaglino: − Honoraria*: Kyowa Kirin, Takeda, Therakos' },
    ],
  },
  b12: {
    cita: 'Latzka J, Assaf C, Bagot M, Cozzio A, Dummer R, Guenova E, et al. EORTC consensus recommendations for the treatment of mycosis fungoides/Sézary syndrome - Update 2023. Eur J Cancer. 2023;195:113343. doi: 10.1016/j.ejca.2023.113343. PMID: 37890355.',
    url: 'https://pubmed.ncbi.nlm.nih.gov/37890355/',
    solo_resumen: true,
    dice: [
      { es: 'Guía europea EORTC 2023: en estadios tempranos lo más apropiado sigue siendo tratar la piel.', literal: 'skin-directed therapies are the most appropriate option for early-stage MF' },
      { es: 'Guía europea EORTC 2023: en enfermedad avanzada, la mayoría recibe varios tratamientos seguidos, y la respuesta a cada uno suele durar poco.', literal: 'Most patients receive multiple consecutive therapies with treatments often having a relatively short duration of response.' },
    ],
  },
  b13: {
    cita: 'Scarisbrick JJ, Morris S, Azurdia R, Illidge T, Parry E, Graham-Brown R, et al. U.K. consensus statement on safe clinical prescribing of bexarotene for patients with cutaneous T-cell lymphoma. Br J Dermatol. 2013;168(1):192-200. doi: 10.1111/bjd.12042. PMID: 22963233.',
    url: 'https://pubmed.ncbi.nlm.nih.gov/22963233/',
    solo_resumen: true,
    dice: [
      { es: 'Consenso del Reino Unido 2013: los triglicéridos suelen subir y se necesita tratamiento preventivo para los lípidos.', literal: 'typically resulting in raised triglycerides, which requires prophylactic lipid-modification therapy.' },
      { es: 'Consenso del Reino Unido 2013: se vigilan tiroides, lípidos, hígado, hemograma, creatina cinasa, glucosa y amilasa.', literal: 'monitoring and treating thyroid, lipid, liver, blood count, creatine kinase, glucose and amylase abnormalities.' },
      { es: 'Consenso del Reino Unido 2013: los efectos dependen de la dosis y se manejan con tratamiento o ajustando la dosis.', literal: 'These side-effects are dose dependent and may be controlled with corrective therapy or dose adjustments.' },
      { es: 'Ojo: este resumen británico dice hipotiroidismo primario. Otras fuentes dicen central. No se usa para explicar la causa.', literal: 'bexarotene produces primary hypothyroidism which may be managed with thyroxine replacement.' },
    ],
  },
  b14: {
    cita: 'Sherman SI, Gopal J, Haugen BR, Chiu AC, Whaley K, Nowlakha P, et al. Central hypothyroidism associated with retinoid X receptor-selective ligands. N Engl J Med. 1999;340(14):1075-9. doi: 10.1056/NEJM199904083401404. PMID: 10194237.',
    url: 'https://pubmed.ncbi.nlm.nih.gov/10194237/',
    solo_resumen: true,
    dice: [
      { es: 'Estudio de Estados Unidos, 1999: en 27 pacientes la TSH media bajó de 2,2 a 0,05 mU/L con bexaroteno.', literal: 'The mean serum thyrotropin concentration declined from 2.2 mU per liter at base line to 0.05 mU per liter during treatment with bexarotene' },
      { es: 'Estudio de Estados Unidos, 1999: la causa más probable es que bexaroteno frena la TSH. Por eso el hipotiroidismo es central.', literal: 'most likely because the retinoid X receptor-selective ligand suppresses thyrotropin secretion.' },
      { es: 'Estudio de Estados Unidos, 1999: 19 pacientes tuvieron síntomas o signos, sobre todo cansancio y frío.', literal: 'Nineteen patients had symptoms or signs of hypothyroidism, particularly fatigue and cold intolerance.' },
      { es: 'Estudio de Estados Unidos, 1999: mejoraron con tiroxina, y todos volvieron a lo normal al suspender bexaroteno.', literal: 'The symptoms improved after the initiation of thyroxine therapy, and all patients became euthyroid after treatment with bexarotene was stopped.' },
      { es: 'Límite: fueron solo 27 pacientes, con dosis altas y en una sola institución.', literal: 'enrolled in trials of high-dose oral bexarotene at one institution.' },
    ],
  },
  b15: {
    cita: 'Duvic M, Martin AG, Kim Y, Olsen E, Wood GS, Crowley CA, et al. Phase 2 and 3 clinical trial of oral bexarotene ([marca omitida] capsules) for the treatment of refractory or persistent early-stage cutaneous T-cell lymphoma. Arch Dermatol. 2001;137(5):581-93. PMID: 11346336.',
    url: 'https://pubmed.ncbi.nlm.nih.gov/11346336/',
    solo_resumen: true,
    dice: [
      { es: 'Ensayo internacional en estadios tempranos (IA a IIA): 58 pacientes que ya habían usado al menos dos tratamientos.', literal: 'Fifty-eight patients with biopsy-proven stage IA through IIA cutaneous T-cell lymphoma' },
      { es: 'Ensayo internacional en estadios tempranos: respondieron 15 de 28 pacientes (54 %) con 300 mg/m² al día.', literal: '15 (54%) of 28 patients at 300 mg/m(2) per day (95% CI, 35%-72%)' },
      { es: 'Ensayo internacional en estadios tempranos: con más de 300 mg/m² respondieron 10 de 15 (67 %).', literal: '10 (67%) of 15 patients at above 300 mg/m(2) per day (95% CI, 43%-91%)' },
      { es: 'Ensayo internacional en estadios tempranos: con la dosis muy baja, de 6,5 mg/m², respondieron 3 de 15 (20 %).', literal: '3 (20%) of 15 patients with an initial dose at 6.5 mg/m(2) per day' },
      { es: 'Ensayo internacional en estadios tempranos: subieron los triglicéridos en 79 % y hubo hipotiroidismo central en 40 %.', literal: 'hypertriglyceridemia (46 patients [79%]), hypercholesterolemia (28 patients [48%]), headache (27 patients [47%]), central hypothyroidism (23 patients [40%])' },
      { es: 'Ensayo internacional en estadios tempranos: hubo 3 casos de pancreatitis, todos con triglicéridos de más de 1300 mg/dL.', literal: 'Pancreatitis occurred in 3 patients with triglyceride levels higher than 14.69 mmol/L (1300 mg/dL)' },
      { es: 'Límite: fue un estudio abierto que comparó dosis, no otro tratamiento.', literal: 'were evaluated in an open-label, multicenter, phase 2 and 3 study conducted between February 1997 and November 1998.' },
    ],
  },
  b16: {
    cita: 'Duvic M, Hymes K, Heald P, Breneman D, Martin AG, Myskowski P, et al. Bexarotene is effective and safe for treatment of refractory advanced-stage cutaneous T-cell lymphoma: multinational phase II-III trial results. J Clin Oncol. 2001;19(9):2456-71. doi: 10.1200/JCO.2001.19.9.2456. PMID: 11331325.',
    url: 'https://pubmed.ncbi.nlm.nih.gov/11331325/',
    solo_resumen: true,
    dice: [
      { es: 'Ensayo internacional en estadios avanzados (IIB a IVB): participaron 94 pacientes en 26 centros.', literal: 'Ninety-four patients with biopsy-confirmed CTCL in advanced stages (IIB-IVB) were enrolled at 26 centers.' },
      { es: 'Ensayo internacional en estadios avanzados: respondieron 25 de 56 pacientes (45 %) con 300 mg/m² al día.', literal: '45% (25 of 56) of patients enrolled at 300 mg/m2/d dosing.' },
      { es: 'Ensayo internacional en estadios avanzados: con más de 300 mg/m² respondieron 21 de 38 (55 %).', literal: 'At more than 300 mg/m2/d, 55% (21 of 38) of patients responded' },
      { es: 'Ensayo internacional en estadios avanzados: con 300 mg/m², el 36 % de los que respondieron recayó. La duración mediana calculada fue de 299 días.', literal: 'the rate of relapse after response was 36% and the projected median duration of response was 299 days.' },
      { es: 'Límite: fue un estudio abierto con bexaroteno solo. El resumen no da datos de supervivencia.', literal: 'as a single-agent oral therapy administered once daily in an open-label study in patients with refractory advanced-stage CTCL.' },
    ],
  },
  b17: {
    cita: 'Prince HM, Kim YH, Horwitz SM, Dummer R, Scarisbrick J, Quaglino P, et al. Brentuximab vedotin or physician\'s choice in CD30-positive cutaneous T-cell lymphoma (ALCANZA): an international, open-label, randomised, phase 3, multicentre trial. Lancet. 2017;390(10094):555-66. doi: 10.1016/S0140-6736(17)31266-7. PMID: 28600132.',
    url: 'https://pubmed.ncbi.nlm.nih.gov/28600132/',
    solo_resumen: true,
    dice: [
      { es: 'Ensayo ALCANZA, en 13 países: comparó brentuximab vedotina con lo que eligiera el médico, metotrexato o bexaroteno.', literal: 'physician\'s choice (oral methotrexate 5-50 mg once per week or oral bexarotene 300 mg/m2 once per day) for up to 48 weeks.' },
      { es: 'Ensayo ALCANZA: tuvo respuesta de al menos 4 meses el 56,3 % con brentuximab y el 12,5 % con metotrexato o bexaroteno.', literal: 'was 56·3% (36 of 64 patients) with brentuximab vedotin versus 12·5% (eight of 64) with physician\'s choice' },
      { es: 'Ensayo ALCANZA: hubo neuropatía periférica en 67 % con brentuximab y en 6 % con metotrexato o bexaroteno.', literal: 'Peripheral neuropathy was seen in 44 (67%) of 66 patients in the brentuximab vedotin group (n=21 grade 2, n=6 grade 3) and four (6%) of 62 patients in the physician\'s choice group.' },
      { es: 'Límite: el 12,5 % mezcla metotrexato y bexaroteno. No es la respuesta de bexaroteno solo.', literal: 'versus physician\'s choice of methotrexate or bexarotene.' },
      { es: 'Límite: solo entraron pacientes con CD30 positivo y ya tratados.', literal: 'we enrolled adult patients with CD30-positive mycosis fungoides or primary cutaneous anaplastic large-cell lymphoma who had been previously treated.' },
      { es: 'Límite: el ensayo ALCANZA lo financiaron los laboratorios.', literal: 'FUNDING: Millennium Pharmaceuticals Inc' },
    ],
  },
  b18: {
    cita: 'Kim YH, Bagot M, Pinter-Brown L, Rook AH, Porcu P, Horwitz SM, et al. Mogamulizumab versus vorinostat in previously treated cutaneous T-cell lymphoma (MAVORIC): an international, open-label, randomised, controlled phase 3 trial. Lancet Oncol. 2018;19(9):1192-204. doi: 10.1016/S1470-2045(18)30379-6. Corrección en: Lancet Oncol. 2018;19(11):e581. PMID: 30100375.',
    url: 'https://pubmed.ncbi.nlm.nih.gov/30100375/',
    solo_resumen: true,
    dice: [
      { es: 'Ensayo MAVORIC, en 11 países: 372 pacientes con micosis fungoide o Sézary recibieron mogamulizumab o vorinostat.', literal: '372 eligible patients were randomly assigned to receive mogamulizumab (n=186) or vorinostat (n=186)' },
      { es: 'Ensayo MAVORIC: el tiempo mediano sin que avanzara la enfermedad fue de 7,7 meses con mogamulizumab y de 3,1 con vorinostat.', literal: 'median 7·7 months [95% CI 5·7-10·3] in the mogamulizumab group vs 3·1 months [2·9-4·1] in the vorinostat group' },
      { es: 'Límite: MAVORIC comparó con vorinostat, no con bexaroteno. No sirve para decir cuál de los dos es mejor.', literal: 'We compared the efficacy of mogamulizumab, a novel monoclonal antibody directed against C-C chemokine receptor 4, with vorinostat in patients with previously treated cutaneous T-cell lymphoma.' },
    ],
  },
  b19: {
    cita: 'Valipour A, Jäger M, Wu P, Schmitt J, Bunch C, Weberschock T. Interventions for mycosis fungoides. Cochrane Database Syst Rev. 2020;7(7):CD008946. doi: 10.1002/14651858.CD008946.pub3. PMID: 32632956.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7389258/',
    solo_resumen: true,
    dice: [
      { es: 'Revisión Cochrane 2020, sobre todo de Europa, Norteamérica y Australia: reunió 20 ensayos con 1369 pacientes con micosis fungoide.', literal: 'This review includes 20 RCTs (1369 participants) covering a wide range of interventions.' },
      { es: 'Revisión Cochrane 2020: sumar bexaroteno a la fototerapia PUVA puede cambiar poco o nada la respuesta. Son 93 pacientes y la certeza es baja.', literal: 'There may be little to no difference between bexarotene plus PUVA and PUVA alone in CR (RR 1.41, 95% CI 0.71 to 2.80) and ORR (RR 0.94, 95% CI 0.61 to 1.44) (93 participants; low-certainty evidence).' },
      { es: 'Revisión Cochrane 2020: solo un ensayo comparó PUVA más bexaroteno con PUVA sola.', literal: 'One trial comparing bexarotene plus PUVA versus PUVA alone' },
      { es: 'Revisión Cochrane 2020: falta evidencia de alta certeza para decidir el tratamiento de la micosis fungoide.', literal: 'There is a lack of high-certainty evidence to support decision making in the treatment of MF.' },
    ],
  },
  b20: {
    cita: 'Izu-Belloso R, Gainza-Apraiz I, Ortiz-Romero P, Servitje-Bedate O, Fernández de Misa-Cabrera R, Peñate Y, et al. Experience with bexarotene to treat cutaneous T-cell lymphomas: a study of the Spanish Working Group of Cutaneous Lymphomas. Actas Dermosifiliogr. 2024;115(6):547-54. doi: 10.1016/j.ad.2023.12.007. PMID: 38395224.',
    url: 'https://rodin.uca.es/bitstream/10498/33728/1/OA_2024_0783.pdf',
    dice: [
      { es: 'Vida real en España: se revisaron 216 pacientes, 174 con micosis fungoide y 42 con Sézary, en 19 hospitales.', literal: '216 pacientes con micosis fungoide (174) o síndrome de Sézary (42) tratados con bexaroteno solo o en combinación con otras terapias en 19 hospitales universitarios de referencia en España durante 10 años.' },
      { es: 'Vida real en España: respondió el 70,3 % de los pacientes.', literal: 'La tasa de respuesta global fue del 70,3%.' },
      { es: 'Vida real en España: la respuesta fue completa en 26 % y parcial en 45 %.', literal: 'Se lograron respuestas completas y parciales en el 26% y el 45% de los pacientes, respectivamente.' },
      { es: 'Vida real en España: la mitad de los pacientes lo tomó por más de 20,78 meses (unos 20).', literal: 'La mediana de duración del tratamiento fue de 20,78 meses (1-114).' },
      { es: 'Vida real en España: subieron los triglicéridos en 79 % y el colesterol en 71 %, y hubo hipotiroidismo en 52 %.', literal: 'hypertriglyceridemia (79%), hypercholesterolemia (71%), and hypothyroidism (52%).' },
      { es: 'Límite: solo el 45 % recibió bexaroteno solo todo el tiempo. El resto lo combinó, así que el 70,3 % no es de bexaroteno solo.', literal: 'El 45% recibió monoterapia con bexaroteno durante todo el período de estudio' },
      { es: 'Límite: es un estudio retrospectivo y no alcanza para comparar bexaroteno solo con sus combinaciones.', literal: 'Our study is underpowered to compare the effectiveness of bexarotene monotherapy vs its combination with other therapies' },
    ],
  },
  b21: {
    cita: 'Abbott RA, Whittaker SJ, Morris SL, Russell-Jones R, Hung T, Bashir SJ, et al. Bexarotene therapy for mycosis fungoides and Sézary syndrome. Br J Dermatol. 2009;160(6):1299-307. doi: 10.1111/j.1365-2133.2009.09037.x. PMID: 19222457.',
    url: 'https://pubmed.ncbi.nlm.nih.gov/19222457/',
    solo_resumen: true,
    dice: [
      { es: 'Vida real en el Reino Unido: respondieron 29 de 66 pacientes (44 %).', literal: 'with an intention-to-treat response rate of 44% (29/66).' },
      { es: 'Vida real en el Reino Unido: respondió el 26 % en estadio temprano y el 51 % en avanzado.', literal: '26% (five of 19) with early-stage and 51% (24/47) of advanced-stage disease.' },
      { es: 'Vida real en el Reino Unido: todos tuvieron hipotiroidismo central y lípidos altos.', literal: 'central hypothyroidism in 100% (all grade II and managed with thyroid replacement) and hyperlipidaemia in 100%' },
      { es: 'Vida real en el Reino Unido: 14 pacientes (21 %) no completaron un mes de tratamiento.', literal: 'Fourteen patients (21%) did not complete a month of bexarotene therapy.' },
      { es: 'Límite: es retrospectivo, y solo 28 de los 66 recibieron bexaroteno solo.', literal: 'Twenty-eight out of 66 patients were treated with bexarotene monotherapy and the remainder were on one or more additional anti-CTCL therapies.' },
    ],
  },
  b22: {
    cita: 'Ariza Gómez SA, Dubeibe Abril PA, Niebles Sincelejo OE, Reina HSL. Risk of progression of early-stage mycosis fungoides, 10-year experience. An Bras Dermatol. 2024;99(3):407-13. doi: 10.1016/j.abd.2023.08.008. PMID: 38395632.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11074552/',
    dice: [
      { es: 'Colombia, dos centros de Bogotá: 112 pacientes con micosis fungoide temprana, con edad mediana de 53 años.', literal: '112 patients diagnosed with early mycosis fungoides were included. 56.2% were male (n = 63), with a median age of 53 years' },
      { es: 'Colombia, dos centros de Bogotá: entre 2010 y 2019, la enfermedad avanzó en 9 pacientes (8 %) y murieron 14 (12,5 %).', literal: 'The global rate of disease progression was 8% (n = 9), with an overall mortality of 12.5% (n = 14).' },
      { es: 'Colombia, dos centros de Bogotá: de las 14 muertes, 10 fueron por el linfoma.', literal: 'with 10 patients dying from lymphoma' },
      { es: 'Colombia, dos centros de Bogotá: el primer tratamiento más usado fue la fototerapia UVB de banda estrecha, en 27,7 %.', literal: 'The most common first-line treatment was NB-UVB phototherapy (27.7%; n = 31)' },
      { es: 'Límite: es retrospectivo y de dos centros. No es una cifra de todo el país.', literal: 'Its retrospective design and the lack of molecular studies for case characterization.' },
    ],
  },
  b23: {
    cita: 'Instituto Nacional de Vigilancia de Medicamentos y Alimentos, Comisión Revisora, Sala Especializada de Medicamentos y Productos Biológicos. Acta No. 17 de 2017 SEMPB, segunda parte, numeral 3.9.04. Bogotá: INVIMA; 2017.',
    url: 'https://www.invima.gov.co/biblioteca/download/90124',
    dice: [
      { es: 'Colombia, 2017: el INVIMA repitió que el bexaroteno tiene la evaluación farmacológica negada.', literal: 'Tiene evaluación farmacológica negada por la Sala Especializada de Medicamentos y Productos Biológicos de la Comisión Revisora' },
      { es: 'Colombia, 2017: el INVIMA dijo que no está en el listado de vitales no disponibles.', literal: 'El medicamento Bexaroteno no se encuentra incluido en el listado de medicamentos vitales no disponibles' },
    ],
  },
  b24: {
    cita: 'Instituto Nacional de Vigilancia de Medicamentos y Alimentos. Medicamentos vitales no disponibles: preguntas frecuentes. Bogotá: INVIMA [consultado el 31 de diciembre de 2026].',
    url: 'https://www.invima.gov.co/productos-vigilados/medicamentos-y-productos-biologicos/medicamentos-vitales-no-disponibles',
    dice: [
      { es: 'Colombia: si un medicamento no está en normas farmacológicas, el INVIMA revisa cada solicitud por separado.', literal: 'Se revisa cada solicitud en forma individual, incluyendo si el paciente tiene diagnóstico confirmado y si existen alternativas terapéuticas en el país.' },
    ],
  },
  b25: {
    cita: 'Instituto Nacional del Cáncer de EE. UU. Infección y neutropenia durante el tratamiento del cáncer [Internet]. Bethesda (MD): NCI [consultado el 31 de diciembre de 2026].',
    url: 'https://www.cancer.gov/espanol/cancer/tratamiento/efectos-secundarios/infecciones',
    dice: [
      { es: 'Instituto Nacional del Cáncer de Estados Unidos: una fiebre de 38 °C o más es signo de infección.', literal: 'Fiebre de 100,5 °F (38 °C) o más alta' },
      { es: 'Instituto Nacional del Cáncer de Estados Unidos: una infección durante el tratamiento del cáncer necesita atención médica urgente.', literal: 'Las infecciones durante el tratamiento del cáncer ponen en peligro su vida y debe obtener atención médica urgente.' },
      { es: 'Instituto Nacional del Cáncer de Estados Unidos: antes de tomar algo para la fiebre se consulta, porque puede tapar un problema más grave.', literal: 'Estos medicamentos bajan la fiebre pero a veces tapan los signos de un problema más grave.' },
    ],
  },
  b26: {
    cita: 'Agencia Española de Medicamentos y Productos Sanitarios, CIMA. Prospecto: información para el usuario. Bexaroteno 75 mg cápsulas, registro 86479. Madrid: AEMPS; 2026 [consultado el 31 de diciembre de 2026].',
    url: 'https://cima.aemps.es/cima/dochtml/p/86479/P_86479.html',
    dice: [
      { es: 'Prospecto español: la anticoncepción empieza un mes antes del tratamiento y sigue hasta un mes después.', literal: 'Debe emplear continuamente un sistema anticonceptivo eficaz (control de natalidad) que empezará un mes antes de iniciar el tratamiento, hasta un mes después de dejar de tomar este medicamento.' },
    ],
  },
};
