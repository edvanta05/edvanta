/**
 * Expediente de fuentes del curso de vitamina D3 (colecalciferol) de 5.000 UI
 * para visitadores médicos. Solo fuentes: aquí no hay clases.
 *
 * Cada `literal` se copió de la fuente abierta el 31 de diciembre de 2026.
 * `solo_resumen: true` = solo se leyó el resumen de PubMed; no apoya nada más
 * que lo que el resumen dice.
 *
 * Cómo leerlo:
 * - Lo aprobado en Colombia para la cápsula de 5.000 UI sale de d1 (registro) y
 *   d2 (concepto en que se basa ese registro): solo «tratamiento de las
 *   deficiencias orgánicas de vitamina D». En d2 el solicitante pidió además
 *   fracturas y pérdida ósea, y la Sala no lo dejó. No se promete hueso, caídas,
 *   corazón, cáncer, diabetes ni defensas.
 * - d1 NO dice dosis ni edad. «1 cápsula al día» está en d2, que evaluó el
 *   producto de otro titular. Ninguna de las dos dice cuánto dura el tratamiento.
 *   Antes de enseñar una pauta hay que ver el inserto vigente.
 * - d4 es otra concentración (50.000 UI) con otra indicación, que sí incluye
 *   prevención y osteoporosis posmenopáusica. No se le presta al de 5.000 UI.
 * - 5.000 UI al día supera el máximo de d8 (4.000 UI al día, Colombia) y el de
 *   d11 (4.000 UI al día, Norteamérica), pero cabe en la dosis de carga de d9
 *   (4.000 a 5.000 UI al día por 2 a 3 meses). Se cuentan las tres.
 * - d8 no es del todo parejo: fija el máximo en 4.000 UI al día y su tabla 11 da
 *   de 2.000 a 4.800 en mujeres posmenopáusicas. Ninguna cifra llega a 5.000.
 * - d9, tabla 2: la carga es «si está por debajo de 12 ng/ml», pero otra nota de
 *   la misma tabla da 2 meses de carga entre 10 y 20. Se enseña la primera.
 * - Puntos de corte: d8, d9 y d11 trabajan con 20 ng/ml; d10 dice que no hay un
 *   nivel objetivo claro para prevenir enfermedades. Van juntas. d10 no habla de
 *   quien ya tiene una indicación de tratamiento.
 * - Falla renal: d1 y d2 dicen que no se administre, sin decir el grado; d4 solo
 *   pide precaución y d7 (España) la contraindica cuando es severa. En Colombia
 *   manda d1.
 * - Miligramos: d1 escribe «5 mg (equivalente a 5000 IU)» y d3 dice que 5.000 UI
 *   son 0,125 mg. En clase se habla en UI.
 * - d15 a d18, d20 y d21 no eligieron a la gente por tener deficiencia ni usaron
 *   5.000 UI diarias; d19 reúne sobre todo personas sin alto riesgo. No prueban
 *   que tratar una deficiencia sea inútil, ni permiten prometer beneficios. En
 *   este expediente no hay un ensayo de 5.000 UI al día con desenlaces como
 *   fracturas o infartos.
 * - Caídas: d19 (adultos en general) no ve efecto; d22 (hogares de cuidado, con
 *   vitamina D baja) ve menos caídas, pero no menos personas que se caen; d20 y
 *   d14 ven más caídas con dosis altas. Van juntas.
 */
export const FUENTES = {
  d1: {
    cita: 'Instituto Nacional de Vigilancia de Medicamentos y Alimentos. Resolución No. 2024004631 del 6 de febrero de 2024, por la cual se concede un registro sanitario: vitamina D3 5.000 UI, cápsula blanda, registro INVIMA 2024M-0021281. Bogotá: INVIMA; 2024.',
    url: 'https://webservice.invima.gov.co/registros/pdf/16515209_2024004631.pdf',
    dice: [
      { es: 'Colombia: el registro se concedió en febrero de 2024 por cinco años.', literal: 'Conceder REGISTRO SANITARIO por el término de CINCO (5) años' },
      { es: 'Colombia: es un medicamento de venta con fórmula médica.', literal: 'CONDICION DE VENTA: CON FORMULA FACULTATIVA' },
      { es: 'La forma farmacéutica es cápsula blanda.', literal: 'FORMA FARMACEUTICA: CAPSULA BLANDA' },
      { es: 'Se toma por la boca.', literal: 'VIA ADMINISTRACIÓN: ORAL' },
      { es: 'Cada cápsula tiene 5.000 UI. La resolución lo escribe como 5 mg, cifra que no coincide con la equivalencia de d3.', literal: '5 mg (EQUIVALENTE A 5000 IU)' },
      { es: 'Única indicación aprobada en Colombia: tratar las deficiencias orgánicas de vitamina D.', literal: 'INDICACIONES: TRATAMIENTO DE LAS DEFICIENCIAS ORGÁNICAS DE VITAMINA D.' },
      { es: 'No reemplaza la dieta, la actividad física ni el sol adecuado.', literal: 'NO REEMPLAZA LA DIETA, ACTIVIDAD FÍSICA Y EXPOSICIÓN A LA LUZ SOLAR ADECUADAS' },
      { es: 'Contraindicado en Colombia: alergia a algún componente, calcio alto en la sangre y calcio alto en la orina.', literal: 'CONTRAINDICACIONES: HIPERSENSIBILIDAD A CUALQUIERA DE LOS COMPONENTES DEL PRODUCTO. HIPERCALCEMIA E HIPERCALCIURIA.' },
      { es: 'Con dosis elevadas hay que medir calcio y fosfato en sangre de forma regular.', literal: 'EN CASO DE PACIENTES QUE RECIBAN DOSIS ELEVADAS DE VITAMINA D, ES NECESARIO LA DETERMINACIÓN REGULAR DEL CALCIO Y FOSFATO SÉRICO.' },
      { es: 'Las dosis excesivas por mucho tiempo pueden depositar calcio fuera del hueso y dañar riñón y corazón.', literal: 'EN CASO DE ADMINISTRACIÓN DE DOSIS EXCESIVAS POR PERÍODOS PROLONGADOS, AUMENTA EL RIESGO DE HIPERCALCIURIA, CALCIFICACIÓN ECTÓPICA, ASÍ COMO DAÑO RENAL Y CARDIOVASCULAR.' },
      { es: 'Colombia: no se debe administrar si hay hipercalcemia, insuficiencia renal o miocardiopatía.', literal: 'LA VITAMINA D NO DEBE SER ADMINISTRADA A PACIENTES CON HIPERCALCEMIA, INSUFICIENCIA RENAL Y MIOCARDIOPATÍAS' },
      { es: 'El registro se apoya en el Acta 03 de 2017, numeral 3.1.6.2.', literal: 'Acta 03 de 2017 numeral 3.1.6.2 primera parte de la SEMPB' },
    ],
  },
  d2: {
    cita: 'Instituto Nacional de Vigilancia de Medicamentos y Alimentos, Comisión Revisora, Sala Especializada de Medicamentos y Productos Biológicos. Acta No. 03 de 2017 SEMPB, sesión del 30 de enero al 2 de febrero de 2017, numeral 3.1.6.2, vitamina D3 5.000 UI en cápsula blanda. Bogotá: INVIMA; 2017.',
    url: 'https://www.invima.gov.co/biblioteca/download/81569',
    dice: [
      { es: 'Concepto de INVIMA: los corticoides parecen acelerar la eliminación de la vitamina D.', literal: 'Aparentemente los glucocorticoides aceleran también la depuración o eliminación de la vitamina D.' },
      { es: 'Concepto de 2017 para la cápsula de 5.000 UI.', literal: 'Cada cápsulas de gelatina blanda contiene 5000 UI de Vitamina D3' },
      { es: 'El solicitante pidió tres usos: deficiencia, prevención de fracturas osteoporóticas y menor pérdida ósea después de la menopausia.', literal: 'Indicaciones: Tratamiento de las deficiencias orgánicas de Vitamina D, prevención de las fracturas osteoporóticas y reducción de la pérdida ósea pos-menopáusica.' },
      { es: 'La Sala recomendó aprobarlo solo con la información que ella escribió.', literal: 'recomienda aprobar el producto de la referencia únicamente con la siguiente información:' },
      { es: 'Quedó una sola indicación: tratar la deficiencia. Las fracturas y la pérdida ósea no quedaron.', literal: 'Indicaciones: Tratamiento de las deficiencias orgánicas de vitamina D. No reemplaza la dieta, actividad fisica y exposición a la luz solar adecuadas' },
      { es: 'Dosis del concepto: 1 cápsula al día. No dice por cuánto tiempo ni en qué edad.', literal: '1 cápsula al día.' },
      { es: 'El exceso puede afectar el riñón: mucha orina, mucha sed, calcio en la orina y calcio depositado en el riñón.', literal: 'Renal: poliuria, polidipsia, hipercalciuria, nefrocalcinosis.' },
      { es: 'El exceso también puede causar náuseas, falta de apetito y estreñimiento.', literal: 'Gastro-intestinal: Nauseas, anorexia, constipación.' },
      { es: 'Puede subir el calcio si se combina con calcio en dosis altas o con diuréticos tiazídicos.', literal: 'Puede haber riesgo de hipercalcemia con: preparados con calcio a dosis elevadas y diuréticos tiazídicos.' },
      { es: 'El fenobarbital y la difenilhidantoína se asocian con niveles más bajos de 25(OH)D.', literal: 'anticonvulsivantes como el fenobarbital y la difenilhidantoína sódica, en estos casos las concentraciones plasmáticas de 25(OH)D están reducidas' },
      { es: 'Los aceites minerales interfieren con la absorción de la vitamina D.', literal: 'Los aceites minerales interfieren con la absorción de las vitaminas liposolubles, incluyendo la vitamina D.' },
    ],
  },
  d3: {
    cita: 'Instituto Nacional de Vigilancia de Medicamentos y Alimentos, Comisión Revisora, Sala Especializada de Medicamentos. Acta No. 16 de 2022 SEM, numeral 3.3.1, equivalencia de unidades de la vitamina D3. Bogotá: INVIMA; 2022.',
    url: 'https://www.invima.gov.co/biblioteca/download/124280',
    dice: [
      { es: 'INVIMA: 1 UI de vitamina D3 son 0,025 mcg, y 5.000 UI son 0,125 mg.', literal: '1 UI igual a 0.025 mcg; 5000 UI igual a 0.125 mg.' },
      { es: 'La Sala preguntó si la materia prima trae excipiente, porque el peso declarado no cuadraba con esa equivalencia.', literal: 'Debe aclarar si la materia prima que utiliza como fuente de vitamina D3 contiene algún tipo de excipiente' },
    ],
  },
  d4: {
    cita: 'Instituto Nacional de Vigilancia de Medicamentos y Alimentos, Comisión Revisora, Sala Especializada de Medicamentos y Productos Biológicos. Acta No. 27 de 2016 SEMPB, numeral 3.1.6.4, colecalciferol 50.000 UI en cápsula blanda. Bogotá: INVIMA; 2016.',
    url: 'https://www.invima.gov.co/sites/default/files/medicamentos-productos-biologicos/2023-10/actas/2016/Acta-No.-27-de-2016-SEMPB.pdf',
    dice: [
      { es: 'Otra concentración, 50.000 UI, tiene otra indicación en Colombia: osteoporosis posmenopáusica, y prevención y tratamiento de la deficiencia.', literal: 'Indicaciones: Tratamiento de la osteoporosis postmenopáusica, Prevención y tratamiento de la deficiencia de vitamina D.' },
      { es: 'La de 50.000 UI no es diaria: 1 cápsula a la semana por 4 a 8 semanas, y luego una al mes o según el médico.', literal: '1 cápsula semanal por 4 a 8 semanas, seguida de una capsula mensual o de acuerdo a criterio médico.' },
      { es: 'La de 50.000 UI también es de venta con fórmula médica.', literal: 'Condición de Venta: Venta con fórmula médica' },
      { es: 'Acta de 50.000 UI: con cálculos renales hay que controlar el calcio en sangre.', literal: 'Se debe controlar la calcemia en pacientes con litiasis renal en tratamiento con vitamina D' },
      { es: 'Acta de 50.000 UI: el calcio alto puede aumentar los efectos y la toxicidad de la digoxina.', literal: 'la hipercalcemia puede potenciar los efectos y toxicidad de la digoxina.' },
      { es: 'Acta de 50.000 UI: precaución si el intestino absorbe mal, como en la enfermedad de Crohn o tras cirugía intestinal.', literal: 'como síndrome de malabsorción, enfermedad de Crohn o en resecciones quirúrgicas intestinales.' },
      { es: 'Dosis diarias de 50.000 UI o más pueden causar hipercalcemia, vómito, dolor abdominal, sed, mucha orina, diarrea y deshidratación.', literal: 'Dosis diarias igual o superior a 50,000 UI pueden causar síntomas tóxicos en niños y adultos, tales como hipercalcemia, vómitos, dolor abdominal, sed excesiva, poliuria, diarrea y deshidratación' },
    ],
  },
  d5: {
    cita: 'Instituto Nacional de Vigilancia de Medicamentos y Alimentos, Sala Especializada de Medicamentos y Productos Biológicos. Herramienta de consulta de norma farmacológica, normas 8.2.6.0.N10, 21.3.0.0.N10 y 21.4.2.1.N10. Bogotá: INVIMA; marzo de 2026.',
    url: 'https://www.invima.gov.co/biblioteca/download/144530',
    dice: [
      { es: 'Colombia, marzo de 2026: la norma farmacológica acepta la vitamina D3 de 5.000 UI en cápsula blanda.', literal: 'VITAMINA D3 CÁPSULAS DE GELATINA BLANDA 5000 UI' },
      { es: 'Suplementos en Colombia: valor de referencia diario de 10 mcg (400 UI) y máximo tolerable en adultos de 50 mcg (2.000 UI).', literal: 'Vitamina D mcg / UI 10/400 50 / 2000' },
      { es: 'Esa tabla es la de vitaminas y minerales para suplementos dietarios.', literal: 'TOLERABLE DE VITAMINAS, MINERALES Y OLIGOELEMENTOS PARA SUPLEMENTOS DIETARIOS' },
    ],
  },
  d6: {
    cita: 'Colombia, Ministerio de la Protección Social. Decreto 3249 de 2006, por el cual se reglamenta la fabricación, comercialización, envase, rotulado o etiquetado, régimen de registro sanitario, de control de calidad, de vigilancia sanitaria y control sanitario de los suplementos dietarios. Texto consolidado con los Decretos 3863 de 2008 y 272 de 2009. Diario Oficial. 2006 sep 18;(46.395).',
    url: 'https://normograma.invima.gov.co/compilacion/docs/decreto_3249_2006.htm',
    dice: [
      { es: 'Colombia: un suplemento dietario sirve para adicionar la dieta normal. No es un tratamiento.', literal: 'Es aquel producto cuyo propósito es adicionar la dieta normal y que es fuente concentrada de nutrientes' },
      { es: 'Las vitaminas de un suplemento no pueden pasar, por día, del nivel máximo tolerable. Para la vitamina D esa cifra está en d5: 2.000 UI.', literal: 'por consumo diario serán los niveles máximos de consumo tolerable (UL) señalados en el Anexo 1' },
      { es: 'Un suplemento no puede ostentar indicaciones preventivas, de rehabilitación ni terapéuticas.', literal: 'ni ostentar indicaciones preventivas, de rehabilitación o terapéuticas.' },
    ],
  },
  d7: {
    cita: 'Agencia Española de Medicamentos y Productos Sanitarios, CIMA. Ficha técnica de colecalciferol 50.000 UI cápsulas duras, registro 90666. Madrid: AEMPS; revisión de octubre de 2025 [consultado el 31 de diciembre de 2026].',
    url: 'https://cima.aemps.es/cima/dochtml/ft/90666/FT_90666.html',
    dice: [
      { es: 'Ficha española de 50.000 UI: no se recomienda en el embarazo ni en la lactancia; se usan alternativas con menos dosis.', literal: 'Este medicamento no está recomendado en el embarazo ni en la lactancia. Se deben utilizar alternativas con una dosis más baja.' },
      { es: 'Ficha española: en embarazadas con deficiencia puede necesitarse hasta 2.000 UI al día.', literal: 'puede requerirse una dosis más alta (hasta 2000 UI / día)' },
      { es: 'Ficha española: los corticoides pueden disminuir el efecto de la vitamina D.', literal: 'El uso concomitante de glucocorticoides puede disminuir el efecto de la vitamina D' },
      { es: 'Ficha española de 50.000 UI: es para el tratamiento inicial de la deficiencia clínicamente relevante en adultos.', literal: 'Tratamiento inicial de la deficiencia de vitamina D clínicamente relevante en adultos.' },
      { es: 'Ficha española: la vitamina D3 se hidroxila primero en el hígado, a 25-hidroxi-colecalciferol, y después en el riñón, donde se forma el calcitriol activo.', literal: 'Inicialmente, la vitamina D3 se hidroxila en el hígado para formar 25-hidroxi-colecalciferol y luego se somete a una hidroxilación adicional en el riñón para formar el metabolito activo 1,25-dihidroxicolecalciferol (calcitriol).' },
      { es: 'Ficha española: la forma activa aumenta la absorción de calcio en el intestino.', literal: 'En su forma biológicamente activa, la vitamina D3 estimula la absorción intestinal de calcio' },
      { es: 'Ficha española: se absorbe bien con la bilis, por eso puede ayudar tomarla con la comida principal.', literal: 'se absorbe bien en el tracto gastrointestinal en presencia de bilis, por lo que la administración con la comida principal podría facilitar la absorción' },
      { es: 'Ficha española: en personas con obesidad la biodisponibilidad es menor.', literal: 'La biodisponibilidad de la vitamina D en sujetos obesos se reduce debido al exceso de tejido adiposo.' },
      { es: 'Ficha española: contraindicada con cálculos renales si hay hipercalcemia crónica, y en insuficiencia renal severa.', literal: 'Cálculos renales (nefrolitiasis, nefrocalcinosis) en pacientes con hipercalcemia crónica actual. Insuficiencia renal severa.' },
      { es: 'Ficha española: precaución en sarcoidosis y otras enfermedades granulomatosas, porque puede formarse más vitamina D activa.', literal: 'La vitamina D3 debe prescribirse con precaución en pacientes con sarcoidosis u otras enfermedades granulomatosas, debido a un posible aumento en el metabolismo de la vitamina D3 en su forma activa.' },
      { es: 'Ficha española: en tratamientos largos con más de 1.000 UI al día se controla el calcio en sangre.', literal: 'Durante el tratamiento a largo plazo con una dosis diaria superior a 1.000 UI de vitamina D3, se deben controlar los valores de calcio en suero.' },
      { es: 'Ficha española: las tiazidas reducen la salida de calcio por la orina; se recomienda controlar el calcio en sangre.', literal: 'En los casos de tratamiento con diuréticos tiazídicos, que disminuyen la eliminación urinaria de calcio, se recomienda el control de la concentración sérica de calcio.' },
      { es: 'Ficha española: con digitálicos puede aumentar el riesgo de toxicidad y arritmia.', literal: 'la administración de vitamina D3 puede aumentar el riesgo de toxicidad digitálica (arritmia).' },
      { es: 'Ficha española: la colestiramina, el colestipol, el orlistat y el aceite de parafina pueden reducir la absorción.', literal: 'colestiramina, hidrocloruro de colestipol, orlistat o laxantes como el aceite de parafina puede reducir la absorción gastrointestinal de la vitamina D3.' },
      { es: 'Ficha española: la fenitoína y los barbitúricos pueden reducir su efecto.', literal: 'El uso concomitante de anticonvulsivos (como fenitoína) o barbitúricos (y posiblemente otros medicamentos que inducen enzimas hepáticas) puede reducir el efecto de la vitamina D3' },
      { es: 'Ficha española: no se recomiendan dosis altas de vitamina D en el embarazo.', literal: 'No se recomienda el tratamiento de mujeres embarazadas con altas dosis de vitamina D.' },
      { es: 'Ficha española: la presentación de 50.000 UI no se recomienda en menores de 18 años.', literal: 'Colecalciferol no está recomendado en niños y adolescentes menores de 18 años.' },
      { es: 'Ficha española: la forma activa también ayuda a poner calcio en el hueso y a sacarlo de él.', literal: 'la incorporación de calcio en el osteoide y la liberación de calcio desde el tejido óseo' },
      { es: 'Ficha española: con insuficiencia renal grave, el colecalciferol no se procesa como debería.', literal: 'En pacientes con insuficiencia renal grave, la vitamina D en forma de colecalciferol no se metaboliza normalmente' },
      { es: 'Ficha española: la rifampicina puede reducir su eficacia.', literal: 'La rifampicina puede reducir la eficacia del colecalciferol' },
      { es: 'Ficha española: la isoniazida también puede reducirla.', literal: 'La isoniazida puede reducir la eficacia del colecalciferol' },
      { es: 'Ficha española: se interrumpe si el calcio pasa de 10,6 mg/dl en sangre o de 300 mg en orina de 24 horas en adultos.', literal: 'debería interrumpirse cuando la calcemia supere los 10,6 mg/dl (2,65 mmol/l) o si la calciuria supera los 300 mg/24 horas en adultos' },
    ],
  },
  d8: {
    cita: 'Vargas-Uricoechea H, Palacios-Bayona KL, Castellanos Pinedo A, Builes-Barrera CA, Restrepo Erazo K, Medina Orjuela A, et al. Consenso colombiano de vitamina D: recomendaciones de un panel de expertos de la Asociación Colombiana de Endocrinología, Diabetes y Metabolismo (ACE), 2025. Rev Colomb Endocrinol Diabet Metab. 2025;12(1):e937. doi: 10.53853/encr.12.1.937.',
    url: 'https://revistaendocrino.org/index.php/rcedm/article/download/937/1300/6736',
    dice: [
      { es: 'Consenso colombiano: para tratar la deficiencia, en adultos recomienda 2.000 UI al día.', literal: 'En relación con las dosis utilizadas para tratar la deficiencia de vitamina D, estas son variables y dependen del contexto clínico' },
      { es: 'Consenso colombiano, tabla 11: adultos, 2.000 UI al día.', literal: 'Adultos 2000 UI/día.' },
      { es: 'Consenso colombiano, tabla 11: con menos de 12 ng/ml, 100.000 UI al mes por 3 a 6 meses.', literal: '100 000 UI/mes, por 3-6 meses.' },
      { es: 'Consenso colombiano: entre 12 y 20 ng/ml, dosis de mantenimiento o ajustes moderados.', literal: 'podrían abordarse con dosis de mantenimiento o ajustes moderados en el tratamiento' },
      { es: 'Consenso colombiano, tabla 11: mujeres posmenopáusicas, de 2.000 a 4.800 UI al día.', literal: 'De 2000 a 4800 UI /día.' },
      { es: 'Consenso colombiano: el examen sí podría considerarse en pacientes con cáncer y cirugía gastrointestinal previa.', literal: 'sí podría considerarse en pacientes oncológicos con antecedentes de cirugía gastrointestinal' },
      { es: 'Consenso colombiano: cinco subgrupos podrían beneficiarse: cánceres de buen pronóstico, sarcopenia leve a moderada, gestantes con riesgo de preeclampsia, alto riesgo cardiovascular y mayores de 70 años.', literal: 'cinco subgrupos podrían beneficiarse de la suplementación' },
      { es: 'Consenso colombiano: con calcio, puede reducir fracturas en mayores de 70 años que viven en instituciones y tienen menos de 12 ng/ml.', literal: 'con la suplementación de la vitamina D y calcio en personas mayores de 70 años, que viven en instituciones de cuidado a largo plazo y que presenten niveles de 25(OH) vitamina D <12 ng/ml.' },
      { es: 'Consenso colombiano, tabla 11: embarazadas, 2.000 UI al día.', literal: 'Embarazadas 2000 UI/día.' },
      { es: 'Consenso colombiano: puede ser beneficiosa en gestantes con alto riesgo de preeclampsia y deficiencia.', literal: 'la suplementación con vitamina D en gestantes con alto riesgo de preeclampsia y deficiencia de vitamina D puede ser beneficiosa' },
      { es: 'Consenso colombiano: el máximo en niños de 1 a 10 años es de 2.000 UI al día, y de 1.000 UI en menores de 1 año.', literal: '1000 UI/día para niños de 0 a 12 meses y de 2000 UI/día para niños de 1 a 10 años' },
      { es: 'El consenso colombiano lo patrocinó la industria y los panelistas recibieron pago. Dice que no influyó.', literal: 'la investigación fue patrocinada por la industria farmacéutica y que los panelistas recibieron compensación económica' },
      { es: 'El consenso colombiano se publicó en 2025.', literal: '2025' },
      { es: 'Consenso colombiano: deficiencia es 25(OH)D por debajo de 20 ng/ml.', literal: 'Niveles de 25(OH)D <20 ng/ml que se consideran como “deficiencia”' },
      { es: 'Consenso colombiano: por debajo de 12 ng/ml la deficiencia es clínicamente relevante.', literal: 'Niveles de 25(OH)D <12 ng/ml que se consideran como “deficiencia clínicamente relevante”' },
      { es: 'Consenso colombiano: no se recomienda medir vitamina D de rutina en la población general, ni en embarazadas.', literal: 'No se recomendó la tamización rutinaria en la población general, incluyendo mujeres embarazadas' },
      { es: 'Consenso colombiano: en adultos recomienda 60.000 UI al mes, que equivalen a 2.000 UI al día.', literal: 'Para adultos, se recomienda una dosis de 60 000 UI mensuales (equivalentes a 2000 UI/día)' },
      { es: 'Consenso colombiano: la dosis máxima de suplementación en adultos es 4.000 UI al día. La cápsula de 5.000 UI diaria la supera.', literal: 'En adultos, la dosis máxima recomendada de suplementación de vitamina D es la equivalente a 4000 UI/día.' },
      { es: 'Consenso colombiano: no aconseja darla de rutina en gestantes ni en personas con prediabetes o diabetes tipo 2.', literal: 'No se aconsejó la suplementación de vitamina D de manera rutinaria en gestantes, personas con prediabetes o diabetes mellitus tipo 2' },
      { es: 'Límite: es un acuerdo de expertos con método Delphi, hecho entre julio de 2023 y octubre de 2024.', literal: 'entre julio de 2023 y octubre de 2024, la ACE empleó la metodología Delphi' },
    ],
  },
  d9: {
    cita: 'Gómez O, Campusano C, Cerdas-P S, Mendoza B, Páez-Talero A, de la Peña-Rodríguez MP, et al. Clinical Practice Guidelines of the Latin American Federation of Endocrinology for the use of vitamin D in the maintenance of bone health: recommendations for the Latin American context. Arch Osteoporos. 2024;19(1):46. doi: 10.1007/s11657-024-01398-z.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11162390/',
    dice: [
      { es: 'Guía latinoamericana: aconseja mantener al menos 20 ng/ml de 25(OH)D.', literal: 'Maintenance of a minimum 25-hydroxyvitamin D level of 20 ng/ml in the general population and in populations at risk of fractures is advised' },
      { es: 'Guía latinoamericana: sugiere suplementar cuando se identifica deficiencia, con recomendación débil.', literal: 'We suggest initiating vitamin D supplementation for the general population where deficiency is identified to maintain a 25(OH)D level above 20 ng/ml (developed, weak recommendation).' },
      { es: 'Guía latinoamericana: una dosis de carga posible es de 4.000 a 5.000 UI al día por 2 a 3 meses, y después 800 a 1.000 UI al día.', literal: '4,000 to 5,000 IU/day 2 to 3 mos‡ 800 to 1000 IU/day†' },
      { es: 'Guía latinoamericana: la carga es para niveles por debajo de 12 ng/ml, es decir, deficiencia severa.', literal: 'Use loading dose if 25(OH)D below 12 ng/ml (severe deficiency).' },
      { es: 'Guía latinoamericana, tabla 2: la respuesta se mide a los 3 meses si se empezó con carga y a los 6 si la dosis es baja o de mantenimiento.', literal: '3 months if started at loading dose. 6 months if low or maintenance dose is used.' },
      { es: 'América Latina: el 34,76 % tenía menos de 20 ng/ml al reunir 79 estudios muy distintos entre sí. No es un dato de Colombia.', literal: 'overall prevalence of vitamin D deficiency to be 34.76% (79 studies; 95% CI [29.68–40.21]; I2 = 99%)' },
      { es: 'Límite: la guía la pagó una empresa farmacéutica, que según los autores no participó en su diseño ni desarrollo.', literal: 'had access to the document’s content but did not participate in the design or development of the project.' },
    ],
  },
  d10: {
    cita: 'Demay MB, Pittas AG, Bikle DD, Diab DL, Kiely ME, Lazaretti-Castro M, et al. Vitamin D for the Prevention of Disease: An Endocrine Society Clinical Practice Guideline. J Clin Endocrinol Metab. 2024;109(8):1907-47. doi: 10.1210/clinem/dgae290.',
    url: 'https://pubmed.ncbi.nlm.nih.gov/38828931/',
    solo_resumen: true,
    dice: [
      { es: 'Guía de la Endocrine Society (Estados Unidos): no halló un nivel objetivo claro de 25(OH)D para prevenir enfermedades.', literal: 'there was no clear evidence defining the optimal target level of 25(OH)D required for disease prevention in the populations considered' },
      { es: 'Endocrine Society: sugiere no medir 25(OH)D de rutina en las poblaciones que estudió.', literal: 'the panel suggests against routine 25(OH)D testing in all populations considered.' },
      { es: 'Endocrine Society: sugiere no pasar de la ingesta de referencia para prevenir enfermedades en adultos sanos menores de 75 años.', literal: 'The panel suggests against empiric vitamin D supplementation above the current DRI to lower the risk of disease in healthy adults younger than 75 years.' },
      { es: 'Endocrine Society: sí sugiere suplementar a cuatro grupos: de 1 a 18 años, mayores de 75, embarazadas y prediabetes de alto riesgo.', literal: 'The panel suggests empiric vitamin D for those aged 1 to 18 years and adults over 75 years of age, those who are pregnant, and those with high-risk prediabetes.' },
      { es: 'Endocrine Society: en mayores de 50 años con indicación, prefiere la toma diaria a las dosis altas espaciadas.', literal: 'the panel suggests supplementation via daily administration of vitamin D, rather than intermittent use of high doses.' },
      { es: 'Límite: esta guía no se aplica a quien ya tiene una indicación establecida de tratamiento.', literal: 'nor do they apply to people with established indications for vitamin D treatment or 25(OH)D testing.' },
    ],
  },
  d11: {
    cita: 'Ross AC, Manson JE, Abrams SA, Aloia JF, Brannon PM, Clinton SK, et al. The 2011 report on dietary reference intakes for calcium and vitamin D from the Institute of Medicine: what clinicians need to know. J Clin Endocrinol Metab. 2011;96(1):53-8. doi: 10.1210/jc.2010-2704.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3046611/',
    dice: [
      { es: 'Estados Unidos y Canadá: la ingesta recomendada es 600 UI al día de 1 a 70 años y 800 UI al día desde los 71.', literal: 'RDAs of 600 IU/d for ages 1–70 yr and 800 IU/d for ages 71 yr and older' },
      { es: 'Con 20 ng/ml, que son 50 nmol/L, se cubre al menos al 97,5 % de la población.', literal: 'levels of 20 ng/ml (50 nmol/liter) cover the requirements of at least 97.5% of the population.' },
      { es: 'Estados Unidos y Canadá: el máximo tolerable es 4.000 UI al día desde los 9 años.', literal: 'the ULs are now 4000 IU/d for ages 9 and older' },
      { es: 'Ese máximo no es una meta: por encima, el riesgo de daño empieza a subir.', literal: 'The UL is not intended as a target intake; rather, the risk for harm begins to increase once intakes surpass this level.' },
      { es: 'Por encima de 50 ng/ml de 25(OH)D conviene pensar en posibles efectos adversos.', literal: 'serum 25OHD levels above 50 ng/ml (125 nmol/liter) should raise concerns among clinicians about potential adverse effects.' },
      { es: 'Límite: son valores de alimentación para población sana, de 2011. No son una pauta para tratar la deficiencia.', literal: 'Guidelines regarding the use of serum markers of vitamin D status for medical management of individual patients and for screening were beyond the scope of the Committee’s charge' },
    ],
  },
  d12: {
    cita: 'Beer RJ, Herrán OF, Villamor E. Prevalence and correlates of vitamin D deficiency in a tropical setting: results from a nationally representative survey. Am J Clin Nutr. 2020;112(4):1088-98. doi: 10.1093/ajcn/nqaa197.',
    url: 'https://pubmed.ncbi.nlm.nih.gov/32729610/',
    solo_resumen: true,
    dice: [
      { es: 'Colombia, 2015: los niños pequeños tuvieron la mayor frecuencia de niveles por debajo de 50 nmol/L, 42,5 %.', literal: 'toddlers had the highest prevalence of LVD at 42.5%' },
      { es: 'Colombia, encuesta nacional de nutrición de 2015: el 3,1 % tenía menos de 30 nmol/L y el 23,9 % menos de 50 nmol/L.', literal: 'The prevalence ± SE of VDD and LVD was 3.1% ± 0.3% and 23.9% ± 0.8%, respectively.' },
      { es: 'Las gestantes tuvieron la deficiencia más frecuente: 6,7 %.', literal: 'Pregnant women had the highest VDD prevalence at 6.7% ± 1.5%' },
      { es: 'La altura cuenta: por cada 100 metros más sobre el nivel del mar, los niveles bajos subieron un 4 %.', literal: 'with every 100 m above sea level related to a 4% increase in LVD prevalence' },
      { es: 'Límite: solo midió niños, gestantes y mujeres de 18 a 49 años. No hay hombres adultos ni personas mayores.', literal: '31,841 children aged 1 to <18 y, 1262 pregnant women, and 7170 nonpregnant women aged 18-49 y.' },
    ],
  },
  d13: {
    cita: 'Marcinowska-Suchowierska E, Kupisz-Urbańska M, Łukaszkiewicz J, Płudowski P, Jones G. Vitamin D Toxicity-A Clinical Perspective. Front Endocrinol (Lausanne). 2018;9:550. doi: 10.3389/fendo.2018.00550.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6158375/',
    dice: [
      { es: 'La intoxicación por exceso se reconoce por 25(OH)D mayor de 150 ng/ml, es decir, 375 nmol/L.', literal: 'concentrations higher than 150 ng/ml (375 nmol/l) are the hallmark of VDT due to vitamin D overdosing.' },
      { es: 'Síntomas más señalados: confusión, apatía, vómito repetido, dolor abdominal, mucha orina, mucha sed y deshidratación.', literal: 'Confusion, apathy, recurrent vomiting, abdominal pain, polyuria, polydipsia, and dehydration are the most often noted clinical symptoms of vitamin D toxicity' },
      { es: 'La vitamina D es una prohormona que ayuda a mantener el calcio y los huesos. Su falta baja el calcio y altera la mineralización del hueso.', literal: 'Vitamin D deficiency leads to hypocalcemia and defects in bone mineralization.' },
      { es: 'El exceso también puede dar somnolencia, confusión y, en casos extremos, coma.', literal: 'confusion, apathy, drowsiness, depression, psychosis, and in extreme cases, a stupor and coma' },
      { es: 'En el corazón, el exceso puede causar latidos lentos e irregulares.', literal: 'bradyarrhythmias with first-degree heart block' },
      { es: 'Es rara, pero puede ser grave si no se detecta a tiempo.', literal: 'Although VDT is rare, the health effects can be serious if it is not promptly identified.' },
      { es: 'La vida media de la 25(OH)D es de 15 días, y la de la forma activa, de 15 horas.', literal: 'the half-lives of 25(OH)D and 1,25(OH)2D in the body are much shorter, at 15 days and 15 h, respectively.' },
      { es: 'La vitamina D se guarda en la grasa: en teoría, el calcio alto podría durar hasta 18 meses después de suspenderla.', literal: 'hypercalcemia due to a vitamin D overdose theoretically can last up to 18 months after the administration of vitamin D is discontinued.' },
      { es: 'Las dosis de tratamiento por encima del máximo tolerable necesitan control regular.', literal: 'vitamin D deficiency treatment regimens with use of high doses (higher than ULs) need regular monitoring' },
      { es: 'Las enfermedades granulomatosas, como sarcoidosis y tuberculosis, pueden producir por sí mismas demasiada vitamina D activa.', literal: 'ectopic production of 1,25(OH)2D in granulomatous diseases, such as sarcoidosis and tuberculosis, or in lymphoma.' },
    ],
  },
  d14: {
    cita: 'Zittermann A, Trummer C, Theiler-Schwetz V, Pilz S. Long-term supplementation with 3200 to 4000 IU of vitamin D daily and adverse events: a systematic review and meta-analysis of randomized controlled trials. Eur J Nutr. 2023;62(4):1833-44. doi: 10.1007/s00394-023-03124-w.',
    url: 'https://pubmed.ncbi.nlm.nih.gov/36853379/',
    solo_resumen: true,
    dice: [
      { es: 'Con 3.200 a 4.000 UI diarias por 6 meses o más, el riesgo de hipercalcemia fue 2,21 veces el del grupo control.', literal: 'The relative risk (RR) of hypercalcemia in the vitamin D vs. control arm was 2.21 (95%CI: 1.26-3.87; 10 studies)' },
      { es: 'En cifras absolutas fueron unos 4 casos de hipercalcemia por cada 1.000 personas.', literal: 'with a vitamin D-induced frequency of hypercalcemia of 4 cases per 1000 individuals.' },
      { es: 'Las caídas también aumentaron: riesgo relativo de 1,25 en 4 estudios.', literal: 'an RR of 1.25 (95%CI: 1.01-1.55; 4 studies)' },
      { es: 'Los cálculos renales y la mortalidad no cambiaron de forma significativa.', literal: 'Risks of hypercalciuria, kidney stones, and mortality did not differ significantly between study arms.' },
      { es: 'Límite: muchos ensayos informaron mal la seguridad, y ninguno de estos datos es de 5.000 UI.', literal: 'Quality assessment revealed high risk of incomplete reporting of safety-related outcome data.' },
    ],
  },
  d15: {
    cita: 'Manson JE, Cook NR, Lee IM, Christen W, Bassuk SS, Mora S, et al. Vitamin D Supplements and Prevention of Cancer and Cardiovascular Disease. N Engl J Med. 2019;380(1):33-44. doi: 10.1056/NEJMoa1809944.',
    url: 'https://pubmed.ncbi.nlm.nih.gov/30415629/',
    solo_resumen: true,
    dice: [
      { es: 'VITAL, Estados Unidos: 25.871 personas mayores tomaron 2.000 UI diarias o placebo, con seguimiento mediano de 5,3 años.', literal: 'A total of 25,871 participants, including 5106 black participants, underwent randomization.' },
      { es: 'VITAL: no redujo el cáncer invasivo (razón de riesgo de 0,96, no significativa).', literal: 'hazard ratio, 0.96; 95% confidence interval [CI], 0.88 to 1.06; P=0.47' },
      { es: 'VITAL: no redujo los eventos cardiovasculares mayores (razón de riesgo de 0,97, no significativa).', literal: 'hazard ratio, 0.97; 95% CI, 0.85 to 1.12; P=0.69' },
      { es: 'VITAL: con 2.000 UI diarias no se vio exceso de hipercalcemia.', literal: 'No excess risks of hypercalcemia or other adverse events were identified.' },
    ],
  },
  d16: {
    cita: 'LeBoff MS, Chou SH, Ratliff KA, Cook NR, Khurana B, Kim E, et al. Supplemental Vitamin D and Incident Fractures in Midlife and Older Adults. N Engl J Med. 2022;387(4):299-309. doi: 10.1056/NEJMoa2202106.',
    url: 'https://pubmed.ncbi.nlm.nih.gov/35939577/',
    solo_resumen: true,
    dice: [
      { es: 'VITAL: el efecto en fracturas no cambió según el nivel de vitamina D al empezar.', literal: 'There was no modification of the treatment effect according to baseline characteristics, including age, sex, race or ethnic group, body-mass index, or serum 25-hydroxyvitamin D levels.' },
      { es: 'VITAL, Estados Unidos: 2.000 UI diarias no redujeron las fracturas totales (razón de riesgo de 0,98).', literal: 'hazard ratio, 0.98; 95% confidence interval [CI], 0.89 to 1.08; P = 0.70' },
      { es: 'VITAL: tampoco redujeron la fractura de cadera (razón de riesgo de 1,01).', literal: 'hip fractures (hazard ratio, 1.01; 95% CI, 0.70 to 1.47; P = 0.96).' },
      { es: 'Límite: no se eligió a la gente por tener deficiencia, masa ósea baja ni osteoporosis.', literal: 'Participants were not recruited on the basis of vitamin D deficiency, low bone mass, or osteoporosis.' },
    ],
  },
  d17: {
    cita: 'Neale RE, Baxter C, Romero BD, McLeod DSA, English DR, Armstrong BK, et al. The D-Health Trial: a randomised controlled trial of the effect of vitamin D on mortality. Lancet Diabetes Endocrinol. 2022;10(2):120-8. doi: 10.1016/S2213-8587(21)00345-4.',
    url: 'https://pubmed.ncbi.nlm.nih.gov/35026158/',
    solo_resumen: true,
    dice: [
      { es: 'D-Health, Australia: 21.315 personas de 60 años o más recibieron 60.000 UI al mes o placebo por 5 años.', literal: 'we randomly assigned 21 315 participants, including 10 662 to the vitamin D group and 10 653 to the placebo group.' },
      { es: 'D-Health: no bajó la mortalidad por cualquier causa.', literal: 'Administering vitamin D3 monthly to unscreened older people did not reduce all-cause mortality.' },
      { es: 'Límite: la dosis fue mensual y a personas sin medición previa. No responde qué pasa al tratar una deficiencia.', literal: 'this dosing regimen might not be appropriate in people who are vitamin D-replete.' },
    ],
  },
  d18: {
    cita: 'Scragg R, Stewart AW, Waayer D, Lawes CMM, Toop L, Sluyter J, et al. Effect of Monthly High-Dose Vitamin D Supplementation on Cardiovascular Disease in the Vitamin D Assessment Study: A Randomized Clinical Trial. JAMA Cardiol. 2017;2(6):608-16. doi: 10.1001/jamacardio.2017.0175.',
    url: 'https://pubmed.ncbi.nlm.nih.gov/28384800/',
    solo_resumen: true,
    dice: [
      { es: 'ViDA, Nueva Zelanda: dio 200.000 UI al inicio y luego 100.000 UI al mes, con una mediana de 3,3 años.', literal: 'Oral vitamin D3 in an initial dose of 200 000 IU, followed a month later by monthly doses of 100 000 IU, or placebo for a median of 3.3 years' },
      { es: 'ViDA: hubo enfermedad cardiovascular en el 11,8 % con vitamina D y en el 11,5 % con placebo.', literal: '303 participants (11.8%) in the vitamin D group and 293 participants (11.5%) in the placebo group' },
      { es: 'ViDA: el resultado fue parecido en quienes tenían deficiencia al empezar, que eran el 24,9 %.', literal: 'Similar results were seen for participants with baseline vitamin D deficiency and for secondary outcomes.' },
      { es: 'Límite: la dosis fue mensual. Los autores dicen que falta estudiar la diaria y la semanal.', literal: 'The effects of daily or weekly dosing require further study.' },
    ],
  },
  d19: {
    cita: 'Massé O, Mercurio CM, Dupuis S, Al Sahwi M, Arruda A, Dallaire G, et al. Calcium, vitamin D, or combined supplementation to prevent fractures and falls: systematic review and meta-analysis. BMJ. 2026;393:e088050. doi: 10.1136/bmj-2025-088050.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC13188451/',
    dice: [
      { es: 'La vitamina D sola se estudió en 36 ensayos con 92.045 adultos.', literal: 'vitamin D supplements (36 trials, 92 045 participants; 1.00, 0.95 to 1.06; high certainty)' },
      { es: 'Revisión de 2026 con 69 ensayos y 153.902 adultos de varios países.', literal: 'This review included 69 trials involving 153 902 participants.' },
      { es: 'La vitamina D sola tuvo poco o ningún efecto en las fracturas: riesgo relativo de 1,00, con certeza alta.', literal: 'vitamin D supplements (36 trials, 92 045 participants; 1.00, 0.95 to 1.06; high certainty)' },
      { es: 'Límite: muchos ensayos usaron dosis bajas y personas con vitamina D normal y sin alto riesgo.', literal: 'Many trials prescribed low doses of vitamin D and enrolled participants not at high risk of fractures or falls, often with normal baseline vitamin D levels.' },
    ],
  },
  d20: {
    cita: 'Sanders KM, Stuart AL, Williamson EJ, Simpson JA, Kotowicz MA, Young D, et al. Annual high-dose oral vitamin D and falls and fractures in older women: a randomized controlled trial. JAMA. 2010;303(18):1815-22. doi: 10.1001/jama.2010.594.',
    url: 'https://pubmed.ncbi.nlm.nih.gov/20460620/',
    solo_resumen: true,
    dice: [
      { es: 'Ensayo australiano: 2.256 mujeres de 70 años o más, con alto riesgo de fractura, recibieron 500.000 UI una vez al año o placebo.', literal: '2256 community-dwelling women, aged 70 years or older, considered to be at high risk of fracture' },
      { es: 'La dosis anual gigante aumentó las caídas un 15 %.', literal: 'incidence rate ratio [RR], 1.15; 95% confidence interval [CI], 1.02-1.30; P = .03' },
      { es: 'También aumentó las fracturas: razón de tasas de 1,26, en el límite de la significancia.', literal: 'The incidence RR for fracture in the vitamin D group was 1.26 (95% CI, 1.00-1.59; P = .047) vs the placebo group' },
      { es: 'Conclusión de los autores: la dosis alta anual aumentó el riesgo de caídas y fracturas. No es la pauta diaria de 5.000 UI.', literal: 'annual oral administration of high-dose cholecalciferol resulted in an increased risk of falls and fractures.' },
    ],
  },
  d21: {
    cita: 'Pittas AG, Dawson-Hughes B, Sheehan P, Ware JH, Knowler WC, Aroda VR, et al. Vitamin D Supplementation and Prevention of Type 2 Diabetes. N Engl J Med. 2019;381(6):520-30. doi: 10.1056/NEJMoa1900906.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6993875/',
    dice: [
      { es: 'D2d, Estados Unidos: 2.423 adultos con prediabetes tomaron 4.000 UI diarias o placebo.', literal: 'A total of 2423 participants underwent randomization (1211 to the vitamin D group and 1212 to the placebo group).' },
      { es: 'D2d: la baja de diabetes no fue significativa (razón de riesgo de 0,88).', literal: 'The hazard ratio for vitamin D as compared with placebo was 0.88 (95% confidence interval, 0.75 to 1.04; P = 0.12).' },
      { es: 'Límite: muchos ya tenían vitamina D suficiente, y eso pudo ocultar un efecto.', literal: 'The high percentage of participants with adequate levels of vitamin D may have limited the ability of the trial to detect a significant effect.' },
    ],
  },
  d22: {
    cita: 'Dyer SM, Kwok WS, Suen J, Dawson R, Kneale D, Sutcliffe K, et al. Interventions for preventing falls in older people in care facilities. Cochrane Database Syst Rev. 2025;8(8):CD016064. doi: 10.1002/14651858.CD016064.',
    url: 'https://pubmed.ncbi.nlm.nih.gov/40832852/',
    solo_resumen: true,
    dice: [
      { es: 'Cochrane 2025, personas mayores en hogares de cuidado: la vitamina D probablemente reduce el número de caídas (razón de tasas de 0,63).', literal: 'probably reduces the rate of falls (RaR 0.63, 95% CI 0.46 to 0.86; I² = 72%; 5 trials; 4603 participants; moderate-certainty evidence)' },
      { es: 'Pero probablemente no cambia cuántas personas se caen (riesgo relativo de 0,99).', literal: 'probably makes little or no difference to the risk of falling (RR 0.99, 95% CI 0.90 to 1.08' },
      { es: 'Límite: eran personas con vitamina D baja que vivían en instituciones. No se extiende a todos.', literal: 'The population in these trials had low vitamin D levels.' },
    ],
  },  d23: {
    cita: 'National Health Service. Colecalciferol: a form of vitamin D to treat and prevent vitamin D deficiency [Internet]. Londres: NHS; 2026 [revisado el 15 de diciembre de 2026; consultado el 31 de diciembre de 2026].',
    url: 'https://www.nhs.uk/medicines/colecalciferol/',
    dice: [
      { es: 'Reino Unido: puede causar una reacción alérgica grave, con garganta o lengua hinchada, ronchas que pican o dificultad para respirar.', literal: 'a swollen throat or tongue, a raised, itchy rash or difficulty breathing' },
      { es: 'Reino Unido: con sospecha de reacción alérgica grave se llama a emergencias.', literal: "you're taking colecalciferol and think you might be having anaphylaxis" },
      { es: 'Reino Unido: el corazón muy rápido o que se salta un latido es un efecto grave posible.', literal: 'feeling like your heart is beating very fast or skipping a beat (arrhythmia)' },
    ],
  },
};
