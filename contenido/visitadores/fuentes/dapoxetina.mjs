/**
 * Expediente de fuentes del curso de dapoxetina 30 y 60 mg para visitadores
 * médicos en Colombia. Solo fuentes: aquí no hay clases.
 *
 * Cada `literal` se copió de la fuente abierta el 31 de diciembre de 2026.
 * `solo_resumen: true` = solo se leyó el resumen de PubMed; no apoya nada más
 * que lo que el resumen dice.
 *
 * Cómo leerlo:
 * - Lo que se sabe de Colombia sale de x1: el Acta No. 07 de 2014 del INVIMA.
 *   Es un concepto sobre las etiquetas de un producto de OTRO titular
 *   (expedientes 20009970 y 20009971), cuyo registro figura hoy como vencido en
 *   los datos abiertos del INVIMA. No reemplaza el inserto vigente del producto
 *   que se visita (registros 2019M-0019134 y 2019M-0019135, en x2).
 * - El apartado de x1 NO menciona: prueba ortostática, antecedente de síncope,
 *   enfermedad cardiaca, inhibidores del CYP3A4, inhibidores de la PDE5, tiempo
 *   de latencia menor de 2 minutos, dosis de inicio de 30 mg ni cuándo subir a
 *   60 mg. Eso sale de x3 (España) y x4 (Irlanda), que NO son lo aprobado en
 *   Colombia. Decir siempre el país.
 * - x1 remite a la información para prescribir aprobada en el Acta No. 32 de
 *   2012, numeral 3.14.15. Esa acta no se encontró entre las
 *   revisadas. Tampoco se halló un acta sobre el producto con registro de 2019.
 *   No citarlas como leídas.
 * - La ficha del Reino Unido no se pudo abrir; por eso se usan España e Irlanda.
 * - Las fuentes se contradicen y van juntas: inhibidores de la PDE5 (x3 y x4
 *   dicen que no; x5 y x9 los aceptan); tiempo que define el problema (x3 menos
 *   de 2 minutos; x6 cerca de 1 y de 3 minutos); utilidad (x5 y x9 a favor;
 *   x22 en contra); síncope (x3, x5, x14 y x17 dan cifras distintas:
 *   citar siempre de cuál sale); prevalencia (x6, x9 y x19).
 * - Los abandonos de x5 (por efectos adversos, en ensayos) y los de x15 y x16
 *   (por cualquier causa, en consulta) no miden lo mismo: no se comparan.
 * - x12 y x13 evalúan grupos de medicamentos, no solo dapoxetina.
 */
export const FUENTES = {
  x1: {
    cita: 'Instituto Nacional de Vigilancia de Medicamentos y Alimentos, Comisión Revisora, Sala Especializada de Medicamentos y Productos Biológicos. Acta No. 07 de 2014 SEMPB, sesión del 21 al 23 de abril de 2014, numerales 3.11.2 y 3.11.3, dapoxetina en tabletas recubiertas de 60 mg y 30 mg. Bogotá: INVIMA; 2014. p. 410-3.',
    url: 'https://www.invima.gov.co/biblioteca/download/124366',
    dice: [
      { es: 'Colombia, acta del INVIMA de 2014: la indicación es eyaculación precoz en hombres entre 18 y 64 años.', literal: 'Indicaciones: Eyaculación precoz en hombres entre 18 y 64 años de edad' },
      { es: 'Colombia: no se usa en menores de 18 años.', literal: 'no debe ser usado en menores de 18 años' },
      { es: 'Colombia: no hay seguridad establecida ni datos en hombres sin eyaculación precoz.', literal: 'No se ha establecido seguridad y no hay datos sobre los efectos de retrasar la eyaculación en hombres sin eyaculación precoz.' },
      { es: 'Colombia: contraindicada si hay hipersensibilidad a la dapoxetina o a los excipientes.', literal: 'Contraindicaciones: Hipersensibilidad a la dapoxetina o a los excipientes.' },
      { es: 'Colombia: contraindicada junto con inhibidores de la MAO; se esperan 14 días después de suspenderlos.', literal: 'Uso concomitante con inhibidores de la MAO, o esperar 14 días después de la suspensión del tratamiento con un IMAO.' },
      { es: 'Colombia: después de dejar la dapoxetina se esperan 7 días antes de dar un inhibidor de la MAO.', literal: 'Igualmente no se debe administrar imao sino hasta 7 días después de descontinuar el uso de' },
      { es: 'Colombia: contraindicada junto con tioridazina; se esperan 14 días después de suspenderla.', literal: 'contraindicado en tratamiento concomitante con tioridazina, o esperar 14 días después de la suspensión del tratamiento con tioridazina.' },
      { es: 'Colombia: contraindicada con inhibidores de la recaptación de serotonina y otros productos que actúan sobre la serotonina, como triptanos, tramadol, linezolid, litio o hierba de san Juan; se esperan 14 días después de suspenderlos.', literal: 'contraindicado en tratamiento concomitante con inhibidores de receptación de la serotonina u otros productos con efectos serotoninérgicos (como l-triptófano, triptano, tramadol, linezolid, litio, hierba de san juan) o esperar 14 días después de la suspensión del tratamiento con este tipo de productos.' },
      { es: 'Colombia: después de dejar la dapoxetina se esperan 7 días antes de dar esos productos.', literal: 'Igualmente no se debe administrar estos productos sino hasta 7 días después de descontinuar el uso de' },
      { es: 'Colombia: no se usa si hay historia de manía, hipomanía o trastorno bipolar.', literal: 'No debe ser usado por pacientes con historia de manía/hipomanía o desórdenes bipolares.' },
      { es: 'Colombia: no se usa en hombres con trastornos psiquiátricos, como esquizofrenia, ni con depresión asociada.', literal: 'no debe ser usado en hombres con desórdenes siquiátricos, tales como esquizofrenia, o que sufren depresión co-mórbida' },
      { es: 'Colombia: no se combina con drogas psicoactivas de uso recreativo: los efectos no se conocen y puede haber eventos graves.', literal: 'drogas psicoactivas' },
      { es: 'Colombia: la epilepsia se vigila de cerca y se evita el uso si es inestable.', literal: 'epilépticos deben ser monitoreados cuidadosamente, se debe evitar en pacientes con epilepsia inestable.' },
      { es: 'Colombia: precaución con medicamentos que dilatan los vasos sanguíneos.', literal: 'Debe ser administrado con precaución en personas que toman productos medicinales con propiedades vasodilatadoras.' },
      { es: 'Colombia: no se recomienda en insuficiencia hepática severa ni en insuficiencia renal; el acta no aclara el grado de la renal.', literal: 'No es recomendado su uso en pacientes con insuficiencia hepática severa y la insuficiencia renal.' },
      { es: 'Colombia, advertencia para la etiqueta: se toma de 1 a 3 horas antes de la actividad sexual.', literal: 'debe administrarse de 1 a 3 horas antes de la actividad sexual' },
      { es: 'Colombia, advertencia para la etiqueta: no se toma más de una vez al día.', literal: 'no debe tomarse más de una vez al día' },
      { es: 'Colombia, advertencia para la etiqueta: si hay debilidad o mareo al levantarse, el paciente se recuesta de inmediato con la cabeza más baja que el cuerpo.', literal: 'Si se siente débil y se marea cuando se levanta, se recomienda inmediatamente recostarse de tal forma que su cabeza quede en un plano ligeramente mas abajo que el resto del cuerpo' },
      { es: 'Colombia, advertencia para la etiqueta: no conducir ni manejar maquinaria si se siente débil.', literal: 'No maneje vehículos ni maquinaria, ni aparatos de precisión, si se siente débil cuando toma éste medicamento' },
      { es: 'Colombia, advertencia para la etiqueta: no se toma con bebidas alcohólicas.', literal: 'No debe administrarse junto con bebidas alcohólicas' },
      { es: 'Colombia: se vende con fórmula facultativa, es decir, con receta médica.', literal: 'la condición de venta del medicamento es con fórmula facultativa' },
      { es: 'Límite: en 2014 la Sala solo evaluó si estas frases podían ir en las etiquetas; las consideró advertencias de uso, no proclamas.', literal: 'no corresponden a proclamas, son advertencias al paciente de cómo usar el medicamento las cuales son pertinentes y considera que deben ir en las etiquetas.' },
      { es: 'Colombia, advertencia para la etiqueta: si no se puede recostar, se sienta con la cabeza entre las piernas hasta mejorar.', literal: 'siéntese con la cabeza entre sus piernas hasta que mejoren los síntomas' },
    ],
  },
  x2: {
    cita: 'Instituto Nacional de Vigilancia de Medicamentos y Alimentos. Código Único de Medicamentos vigentes [base de datos en internet]. Datos Abiertos Colombia; conjunto i7cb-raxc, consulta «dapoxetina» [consultado el 31 de diciembre de 2026].',
    url: 'https://www.datos.gov.co/resource/i7cb-raxc.json?$q=dapoxetina',
    dice: [
      { es: 'Colombia: la tableta de 60 mg tiene el registro INVIMA 2019M-0019134.', literal: '"registrosanitario":"INVIMA 2019M-0019134"' },
      { es: 'Colombia: la tableta de 30 mg tiene el registro INVIMA 2019M-0019135.', literal: '"registrosanitario":"INVIMA 2019M-0019135"' },
      { es: 'Colombia: los dos registros figuran como vigentes en la consulta del 31 de diciembre de 2026 y se expidieron el 7 de noviembre de 2019.', literal: '"fechaexpedicion":"07/11/2019","estadoregistro":"Vigente"' },
      { es: 'Colombia: el principio activo registrado es dapoxetina clorhidrato equivalente a dapoxetina.', literal: '"principioactivo":"DAPOXETINA CLORHIDRATO EQUIVALENTE A DAPOXETINA"' },
      { es: 'Colombia: la modalidad del registro es importar y vender. Límite: esta base no trae la indicación, la dosis ni las contraindicaciones.', literal: '"modalidad":"IMPORTAR Y VENDER"' },
    ],
  },
  x3: {
    cita: 'Agencia Española de Medicamentos y Productos Sanitarios, CIMA. Ficha técnica de dapoxetina 30 mg y 60 mg comprimidos recubiertos con película, registros 70874 y 70875. Madrid: AEMPS; revisión del texto de junio de 2021 [consultado el 31 de diciembre de 2026].',
    url: 'https://cima.aemps.es/cima/dochtml/ft/70874/FT_70874.html',
    dice: [
      { es: 'Ficha de España, primer criterio: tiempo de latencia eyaculatoria intravaginal menor de 2 minutos.', literal: 'Un tiempo de latencia eyaculatoria intravaginal (TLEI) de menos de 2 minutos; y' },
      { es: 'Ficha de España, segundo criterio: eyaculación persistente o recurrente con estimulación mínima y antes de lo que el paciente desea.', literal: 'Eyaculación con estimulación sexual mínima antes, durante o poco después de la penetración, y antes de lo que le gustaría al paciente, de forma persistente o recurrente; y' },
      { es: 'Ficha de España, tercer criterio: angustia personal marcada o dificultad con la pareja.', literal: 'Angustia personal marcada o dificultad interpersonal a consecuencia de la EP; y' },
      { es: 'Ficha de España, cuarto y quinto criterios: escaso control y antecedente en la mayoría de las relaciones de los últimos 6 meses.', literal: 'Escaso control de la eyaculación; y Antecedentes de eyaculación precoz en la mayor parte de las relaciones sexuales en los 6 últimos meses.' },
      { es: 'Ficha de España: se empieza con 30 mg, según necesidad, entre 1 y 3 horas antes de la actividad sexual.', literal: 'La dosis de inicio recomendada es de 30 mg, tomada en función de las necesidades, aproximadamente 1 a 3 horas antes de la actividad sexual.' },
      { es: 'Ficha de España: no se toma más de una vez cada 24 horas.', literal: 'no debe tomarse con una frecuencia superior a una vez cada 24 horas.' },
      { es: 'Ficha de España: la dosis máxima es 60 mg, solo si 30 mg no bastan y no hubo reacciones moderadas, graves ni avisos de síncope.', literal: 'Si la respuesta individual a la dosis de 30 mg es insuficiente y el paciente no ha experimentado reacciones adversas moderadas o graves o síntomas prodrómicos que sugieran síncope, la dosis puede ser aumentada a una dosis máxima recomendada de 60 mg' },
      { es: 'Ficha de España: los efectos adversos son más frecuentes y más graves con 60 mg.', literal: 'La incidencia y la gravedad de los acontecimientos adversos son mayores con la dosis de 60 mg.' },
      { es: 'Ficha de España: si hubo reacción ortostática con la dosis de inicio, no se sube a 60 mg.', literal: 'Si el paciente ha experimentado una reacción ortostática con la dosis de inicio, no se realizará un escalado a 60 mg' },
      { es: 'Ficha de España: el médico revisa beneficio y riesgo tras las primeras 4 semanas o al menos 6 dosis.', literal: 'tras las primeras cuatro semanas de tratamiento (o por lo menos tras 6 dosis de tratamiento)' },
      { es: 'Ficha de España: la necesidad de seguir se revisa al menos cada 6 meses.', literal: 'Al menos una vez cada seis meses se debe evaluar de nuevo la necesidad clínica de continuar con el tratamiento' },
      { es: 'Ficha de España: los datos de eficacia y seguridad más allá de 24 semanas son limitados.', literal: 'durante más de 24 semanas son limitados.' },
      { es: 'Ficha de España: la tableta se traga entera con al menos un vaso de agua lleno.', literal: 'Se recomienda que los comprimidos sean tragados con al menos un vaso de agua entero.' },
      { es: 'Ficha de España: antes de empezar se hace una prueba ortostática, que mide presión arterial y pulso acostado y de pie.', literal: 'Antes de iniciar el tratamiento, se debe realizar una prueba ortostática (presión arterial y pulso en posición supina y de pie).' },
      { es: 'Ficha de España: si hay antecedente de reacciones ortostáticas, se evita el tratamiento.', literal: 'En caso de antecedentes de reacciones ortostáticas presuntas o documentadas, se debe evitar el tratamiento con' },
      { es: 'Ficha de España, contraindicaciones cardiacas: insuficiencia cardiaca NYHA clase II a IV, alteraciones de la conducción, cardiopatía isquémica o valvulopatía significativas.', literal: 'Insuficiencia cardiaca (NYHA clase II-IV) Alteraciones de la conducción como bloqueo AV o síndrome de disfunción sinusal Cardiopatía isquémica significativa Valvulopatía significativa' },
      { es: 'Ficha de España: también está contraindicada con antecedentes de síncope, manía o depresión grave.', literal: 'Antecedentes de síncope. Antecedentes de manía o depresión grave.' },
      { es: 'Ficha de España: contraindicada con inhibidores potentes del CYP3A4, como ketoconazol, itraconazol o ritonavir.', literal: 'Tratamiento concomitante con inhibidores potentes del CYP3A4 tales como ketoconazol, itraconazol, ritonavir, saquinavir, telitromicina' },
      { es: 'Ficha de España: con inhibidores moderados del CYP3A4, como eritromicina, claritromicina, fluconazol, verapamilo o diltiazem, el máximo es 30 mg.', literal: 'inhibidores moderados del CYP3A4 (por ejemplo, eritromicina, claritromicina, fluconazol, amprenavir, fosamprenavir, aprepitant, verapamilo, diltiazem) puede también ocasionar un aumento significativo en la exposición de dapoxetina y desmetildapoxetina, especialmente en metabolizadores pobres del CYP2D6. La dosis máxima de dapoxetina debe ser de 30 mg' },
      { es: 'Ficha de España: el jugo de toronja (pomelo) se evita en las 24 horas previas a la toma.', literal: 'El zumo de pomelo también es un potente inhibidor del CYP3A4 y se debe evitar en las 24 horas previas a la toma' },
      { es: 'Ficha de España: no se usa con inhibidores de la PDE5 porque puede bajar la tolerancia ortostática.', literal: 'no se debe usar en pacientes que estén tomando inhibidores de la PDE5 debido a una posible disminución de la tolerancia ortostática' },
      { es: 'Ficha de España: el alcohol puede aumentar efectos adversos como el síncope.', literal: 'La combinación de alcohol con dapoxetina puede aumentar los efectos neurocognitivos relacionados con el alcohol y también puede aumentar los efectos adversos neurocardiogénicos como síncope' },
      { es: 'Ficha de España: contraindicada en insuficiencia hepática moderada y grave.', literal: 'Insuficiencia hepática moderada y grave.' },
      { es: 'Ficha de España: precaución en insuficiencia renal leve o moderada.', literal: 'Se debe tener precaución en pacientes con insuficiencia renal leve o moderada.' },
      { es: 'Ficha de España: en insuficiencia renal grave la exposición al medicamento fue casi el doble y los datos son limitados; allá no se recomienda su uso.', literal: 'El AUC en los sujetos con insuficiencia renal grave fue casi el doble que en los sujetos con función renal normal, aunque los datos disponibles sobre pacientes con insuficiencia renal grave son limitados.' },
      { es: 'Ficha de España: no están establecidas la eficacia ni la seguridad en pacientes de edad avanzada, desde los 65 años.', literal: 'los varones ancianos sanos y los varones adultos jóvenes sanos. No se han establecido la eficacia y la seguridad en esta población' },
      { es: 'Ficha de España: los antidepresivos, incluidos los ISRS, aumentaron las ideas suicidas en estudios cortos con niños y adolescentes con trastornos psiquiátricos.', literal: 'Los antidepresivos, incluidos los ISRS, aumentaron el riesgo de ideas suicidas y comportamientos suicidas en comparación con placebo en estudios a corto plazo realizados con niños y adolescentes' },
      { es: 'Ficha de España: en los ensayos de eyaculación precoz no hubo indicios claros de conducta suicida durante el tratamiento.', literal: 'no hubo indicios claros de comportamientos suicidas ocurridos durante el tratamiento' },
      { es: 'Ficha de España: al suspender 60 mg diarios tras 62 días hubo síntomas leves de abstinencia, con algo más de insomnio y mareo.', literal: 'se observaron síntomas leves de abstinencia, con un ligero aumento de la incidencia de insomnio y mareo en los pacientes que pasaron a recibir placebo después de la administración diaria' },
      { es: 'Ficha de España, efectos más frecuentes con 30 mg y 60 mg: náuseas 11,0 % y 22,2 %; mareos 5,8 % y 10,9 %; dolor de cabeza 5,6 % y 8,8 %.', literal: 'náuseas (11,0% y 22,2% en los grupos que recibieron 30 mg y 60 mg de dapoxetina, tomada según las necesidades, respectivamente), mareos (5,8% y 10,9%), cefaleas (5,6% y 8,8%)' },
      { es: 'Ficha de España, con 30 mg y 60 mg: diarrea 3,5 % y 6,9 %; insomnio 2,1 % y 3,9 %; cansancio 2,0 % y 4,1 %.', literal: 'diarrea (3,5% y 6,9%), insomnio (2,1% y 3,9%) y cansancio (2,0% y 4.1%)' },
      { es: 'Ficha de España, síncope: 0,06 % con 30 mg y 0,23 % con 60 mg en fase 3; 0,64 % en voluntarios sanos de fase 1.', literal: '0,06 % (30 mg) al 0,23 % (60 mg) entre los sujetos en los ensayos clínicos de Fase 3 controlados con placebo, y del 0,64 % (todas las dosis combinadas) en los estudios de Fase 1 con voluntarios sanos sin EP.' },
      { es: 'Ficha de España: la mayoría de los síncopes ocurrió en las 3 horas siguientes a la toma, tras la primera dosis o con procedimientos del estudio.', literal: 'la mayor parte ocurrieron en las 3 horas siguientes a la administración, después de la primera dosis, o se asociaron a procedimientos relacionados con el estudio en la consulta' },
      { es: 'Límite: los pacientes con enfermedad cardiovascular fueron excluidos de los ensayos de fase 3.', literal: 'Los pacientes con enfermedades cardiovasculares subyacentes fueron excluidos de los ensayos clínicos de Fase 3.' },
      { es: 'Ficha de España, estudio de 24 semanas: la mediana del tiempo fue 1,05 minutos con placebo, 1,72 con 30 mg y 1,91 con 60 mg.', literal: 'Mediana 1,05 min 1,72 min 1,91 min' },
      { es: 'Ficha de España, semana 24: se sintió mejor o mucho mejor el 28,4 % con 30 mg y el 35,5 % con 60 mg, frente al 14 % con placebo.', literal: 'Al final del estudio (Semana 24), el 28,4% (grupo de 30 mg) y el 35,5% (grupo de 60 mg) de los sujetos declararon que su estado era “mejor” o “mucho mejor”, en comparación con el 14% de los que recibieron placebo' },
      { es: 'Ficha de España: contraindicada con antidepresivos que actúan sobre la serotonina: ISRS, duales y tricíclicos.', literal: 'inhibidores selectivos de la recaptación de serotonina (ISRS), inhibidores de la recaptación de serotonina-adrenalina (IRSA), antidepresivos tricíclicos (ATC)' },
      { es: 'Ficha de España: no se recomienda suspender un tratamiento para la depresión o la ansiedad con el fin de empezar dapoxetina.', literal: 'No se recomienda la suspensión del tratamiento existente para la depresión o ansiedad con el fin de iniciar el tratamiento' },
      { es: 'Ficha de España: precaución con bloqueadores alfa y nitratos, porque puede bajar la tolerancia ortostática.', literal: 'tales como antagonistas de receptores alfa adrenérgicos y nitratos' },
      { es: 'Ficha de España: con drogas como ketamina, MDMA o LSD puede haber arritmia, fiebre alta y síndrome serotoninérgico.', literal: 'arritmia, hipertermia y síndrome serotoninérgico' },
      { es: 'Ficha de España: si el paciente convulsiona, se suspende.', literal: 'en cualquier paciente que presente convulsiones' },
      { es: 'Ficha de España: precaución con anticoagulantes, ácido acetilsalicílico y antiinflamatorios, por riesgo de sangrado.', literal: 'ácido acetilsalicílico, antiinflamatorios no esteroideos [AINE], antiplaquetarios) o junto con anticoagulantes' },
      { es: 'Ficha de España: precaución si hay riesgo de glaucoma de ángulo cerrado.', literal: 'con riesgo de glaucoma de ángulo cerrado' },
      { es: 'Ficha de España: precaución al subir a 60 mg en quien toma inhibidores potentes del CYP2D6.', literal: 'Se recomienda precaución si se aumenta la dosis a 60 mg en pacientes tomando inhibidores potentes del CYP2D6' },
      { es: 'Ficha de España: antes del síncope suele haber náuseas, mareo, palpitaciones, debilidad, confusión o sudor.', literal: 'pródromos como náuseas, mareo, vértigos, palpitaciones, astenia, confusión y diaforesis' },
      { es: 'Ficha de España: el síncope puede ocurrir en cualquier momento, con aviso o sin él.', literal: 'podrían sufrir un síncope en cualquier momento, con o sin pródromos' },
      { es: 'Ficha de España: es un inhibidor selectivo de la recaptación de serotonina (ISRS) potente.', literal: 'La dapoxetina es un potente inhibidor selectivo de la recaptación de serotonina (ISRS)' },
      { es: 'Ficha de España: su acción se supone ligada a que inhibe la recaptación de serotonina en las neuronas.', literal: 'Se supone que el mecanismo de acción de la dapoxetina en la eyaculación precoz está relacionado con la inhibición de la recaptación neuronal de serotonina' },
      { es: 'Ficha de España: la concentración máxima llega entre 1 y 2 horas después de la toma.', literal: 'con concentraciones plasmáticas máximas (Cmax) en 1-2 horas tras la ingesta del comprimido.' },
      { es: 'Ficha de España: la biodisponibilidad absoluta es 42 %, con un rango de 15 a 76 %.', literal: 'La biodisponibilidad absoluta es del 42% (rango 15-76%)' },
      { es: 'Ficha de España: más del 99 % se une a proteínas de la sangre.', literal: 'Más del 99% de la dapoxetina se une in vitro a las proteínas del suero humano.' },
      { es: 'Ficha de España: la vida media inicial es de unas 1,5 horas y la terminal de unas 19 horas; a las 24 horas queda menos del 5 % del pico.', literal: 'la dapoxetina tuvo una semivida inicial (eliminación) de aproximadamente 1,5 horas, con unas concentraciones plasmáticas inferiores al 5% de las concentraciones máximas 24 horas después de la dosis, y una semivida terminal de aproximadamente 19 horas.' },
      { es: 'Ficha de España: con narcóticos y benzodiacepinas puede aumentar la somnolencia y el mareo.', literal: 'drogas con propiedades sedantes tales como narcóticos y benzodiacepinas pueden aumentar adicionalmente la somnolencia y el mareo' },
      { es: 'Ficha de España, estudio de seguridad: el insomnio y el mareo al suspender el uso diario fueron de leves a moderados.', literal: 'insomnio y mareo leves a moderados en los sujetos que pasaron a recibir placebo después de la administración diaria' },
      { es: 'Ficha de España: en insuficiencia hepática grave aumentó la exposición a la dapoxetina libre en la sangre.', literal: 'la AUC de la fracción no unida aumentó aproximadamente un 223%' },
      { es: 'Ficha de España: no se usa en hombres con depresión porque no se puede descartar que empeore.', literal: 'no se puede descartar un empeoramiento de los síntomas asociados a la depresión' },
      { es: 'Ficha de España: los desmayos con pulso lento o pausa del corazón se consideraron vasovagales.', literal: 'con bradicardia o parada sinusal observados en pacientes que llevaban monitores Holter se consideraron de etiología vasovagal' },
      { es: 'Ficha de España: mantener una buena hidratación reduce la probabilidad de lesiones por una caída.', literal: 'mantener una hidratación adecuada' },
      { es: 'Ficha de España: los ensayos excluyeron a hombres con otras disfunciones sexuales, como la eréctil.', literal: 'Se excluyó de todos los estudios a los sujetos que presentaban otras formas de disfunción sexual, como la disfunción eréctil' },
      { es: 'Ficha de España: la eyaculación parte de un centro reflejo de la médula en el que influye el cerebro.', literal: 'La vía de la eyaculación se origina en un centro reflejo medular' },
      { es: 'Ficha de España: en ratas, la dapoxetina actúa sobre el reflejo por encima de la médula.', literal: 'En ratas, la dapoxetina inhibe el reflejo de expulsión de la eyaculación actuando a un nivel supramedular' },
    ],
  },
  x4: {
    cita: 'Health Products Regulatory Authority. Summary of product characteristics: dapoxetine 30 mg film-coated tablets, PA1113/033/001. Dublin: HPRA; revisión del texto de septiembre de 2025, documento del 8 de julio de 2026 [consultado el 31 de diciembre de 2026].',
    url: 'https://assets.hpra.ie/products/Human/29542/Licence_PA1113-033-001_08072026135224.pdf',
    dice: [
      { es: 'Ficha de Irlanda, más reciente que la de España: conserva el criterio de menos de 2 minutos.', literal: 'An intravaginal ejaculatory latency time (IELT) of less than two minutes; and' },
      { es: 'Ficha de Irlanda: todos los pacientes empiezan con 30 mg.', literal: 'The recommended starting dose for all patients is 30 mg, taken as needed approximately 1 to 3 hours prior to sexual activity.' },
      { es: 'Ficha de Irlanda: no se empieza con 60 mg.', literal: 'should not be initiated with the 60 mg dose.' },
      { es: 'Ficha de Irlanda: no es para uso diario continuo.', literal: 'is not intended for continuous daily use.' },
      { es: 'Ficha de Irlanda: no se usa con inhibidores de la PDE5 por la posible menor tolerancia ortostática.', literal: 'should not be used in patients using PDE5 inhibitors due to possible reduced orthostatic tolerance' },
      { es: 'Ficha de Irlanda: no están establecidas la eficacia y la seguridad en pacientes de 65 años o más.', literal: 'have not been established in patients age 65 years and over' },
      { es: 'Ficha de Irlanda: el paciente evita conducir o usar maquinaria peligrosa por si aparece síncope o mareo.', literal: 'Patients should be cautioned to avoid situations where injury could result, including driving or operating hazardous machinery, should syncope or its prodromal symptoms such as dizziness or lightheadedness occur' },
    ],
  },
  x5: {
    cita: 'European Association of Urology. EAU guidelines on sexual and reproductive health: disorders of ejaculation. Arnhem: EAU; 2026 [consultado el 31 de diciembre de 2026].',
    url: 'https://uroweb.org/guidelines/sexual-and-reproductive-health/chapter/disorders-of-ejaculation',
    dice: [
      { es: 'Guía europea 2026: la dapoxetina de 30 y 60 mg está aprobada en muchos países, pero no en Estados Unidos.', literal: 'Dapoxetine (30 and 60mg) is the first on-demand oral pharmacological agent approved for lifelong and acquired PE in many countries, except for the USA' },
      { es: 'Guía europea 2026, recomendación fuerte: dapoxetina o aerosol de lidocaína con prilocaína como primera línea si el problema existe desde siempre.', literal: 'Use either dapoxetine or a lidocaine/prilocaine spray as first-line treatments for lifelong premature ejaculation (PE). Strong' },
      { es: 'Guía europea 2026: si el problema es adquirido, primero se trata la causa, por ejemplo disfunción eréctil, prostatitis, ansiedad o hipertiroidismo.', literal: 'whereas treating the underlying cause (e.g. ED, prostatitis, LUTS, anxiety and hyperthyroidism) must be the initial goal for patients with acquired PE' },
      { es: 'Guía europea 2026: el diagnóstico se basa en la historia médica y sexual.', literal: 'Diagnosis of PE is based on the patient’s medical and sexual history' },
      { es: 'Guía europea 2026: no se piden exámenes de laboratorio de rutina.', literal: 'Do not perform routine laboratory or physiological tests.' },
      { es: 'Guía europea 2026: los ISRS diarios y la clomipramina son segunda línea y su uso está fuera de lo aprobado.', literal: 'Use off-label oral treatment with daily selective serotonin re-uptake inhibitor (SSRIs) or daily/on-demand clomipramine as a viable alternative for second-line treatments.' },
      { es: 'Guía europea 2026: el tramadol es tercera línea, con cautela y fuera de lo aprobado.', literal: 'Use off-label tramadol with caution as a viable on-demand third-line treatment alternative' },
      { es: 'Guía europea 2026, distinta de las fichas de España e Irlanda: acepta los inhibidores de la PDE5 solos o combinados.', literal: 'Use phosphodiesterase type 5 inhibitors alone or in combination with other therapies in patients with PE (without ED). Strong' },
      { es: 'Guía europea 2026, recomendación débil: la terapia psicológica o conductual acompaña al medicamento si el problema es adquirido.', literal: 'Use psychological/behavioural therapies in combination with pharmacological treatment in the management of acquired PE. Weak' },
      { es: 'Guía europea 2026: presión arterial y frecuencia cardiaca ortostáticas se miden antes de empezar.', literal: 'vital orthostatic signs (blood pressure and heart rate) must be measured prior to starting dapoxetine' },
      { es: 'Guía europea 2026: el síncope vasovagal en fase 3 fue de 0,1 %.', literal: 'A low rate (0.1%) of vasovagal syncope was reported in phase III studies' },
      { es: 'Guía europea 2026: los efectos adversos causaron el abandono del estudio en 4 % con 30 mg y 10 % con 60 mg.', literal: 'Treatment-emergent adverse events (TEAEs) were responsible for study discontinuation in 4% (30mg) and 10% (60mg) of subjects' },
      { es: 'Guía europea 2026: pocos hombres buscan tratamiento.', literal: 'few men seek treatment' },
      { es: 'Límite que reconoce la guía europea 2026: no se conocen los resultados a largo plazo de los medicamentos.', literal: 'The long-term outcomes of pharmacological treatments are unknown.' },
      { es: 'Guía europea 2026: puede afectar la confianza y la relación, y a veces causa angustia, ansiedad, vergüenza y depresión.', literal: 'can have a detrimental effect on self-confidence and the relationship with a partner, and may sometimes cause mental distress, anxiety, embarrassment and depression' },
      { es: 'Guía europea 2026: algunos no saben que perder la erección después de eyacular es normal y consultan por disfunción eréctil.', literal: 'some patients are unaware that loss of erection after ejaculation is normal and may erroneously complain of ED, while the actual problem is PE' },
      { es: 'Guía europea 2026: el tiempo solo no alcanza para definir el problema.', literal: 'the use of IELT alone is not sufficient to define PE, as there is significant overlap between men with and without PE' },
      { es: 'Guía europea 2026: la forma variable es una variación normal.', literal: 'representing a normal variation in sexual performance' },
      { es: 'Guía europea 2026: la causa se conoce poco.', literal: 'The aetiology of PE is relatively unknown' },
      { es: 'Guía europea 2026: en la consulta basta el tiempo que calcula el paciente.', literal: 'In everyday clinical practice, self-estimated IELT is sufficient' },
      { es: 'Guía europea 2026: el examen físico hace parte de la primera valoración.', literal: 'Include physical examination in the initial assessment of PE' },
      { es: 'Guía europea 2026: los exámenes se piden si la historia o el examen físico los justifican.', literal: 'They should only be directed by specific findings from history or physical examination.' },
      { es: 'Guía europea 2026: antes de tratar se define la forma y se habla de lo que espera el paciente.', literal: 'it is essential to define the subtype of PE and discuss patient’s expectations thoroughly' },
      { es: 'Guía europea 2026: el efecto de los ISRS diarios se nota más tras una o dos semanas.', literal: 'it is more evident after one to two weeks' },
      { es: 'Guía europea 2026: la crema anestésica puede pasar a la pareja y dormirle la zona.', literal: 'may be transferred to the partner, resulting in vaginal numbness' },
      { es: 'Guía europea 2026: es poco probable que el aerosol anestésico cause efectos en el resto del cuerpo.', literal: 'is unlikely to be associated with systemic TEAEs' },
      { es: 'Guía europea 2026: la FDA advirtió que el tramadol puede causar adicción y dificultad para respirar.', literal: 'potential to cause addiction and difficulty in breathing' },
      { es: 'Guía europea 2026: hay pocos datos de la seguridad del tramadol a largo plazo en este uso.', literal: 'the limited evidence available on the long term safety of this agent in this specific context' },
      { es: 'Guía europea 2026: la terapia sexual sola tiene poco respaldo.', literal: 'Psychosexual interventions alone for PE lack empirical support.' },
      { es: 'Guía europea 2026: la terapia sumada al medicamento da mejores resultados que el medicamento solo.', literal: 'yields superior outcomes compared to pharmacological interventions alone' },
      { es: 'Guía europea 2026: el tiempo de penetración vaginal no se aplica a los hombres que tienen sexo con hombres.', literal: 'many of these patients may also suffer from PE and IELT cannot be applied' },
      { es: 'Guía europea 2026: la dapoxetina con un inhibidor de la PDE5 se toleró bien en los estudios que cita.', literal: 'When dapoxetine is co-administered with PDE5Is, it is well tolerated' },
    ],
  },
  x6: {
    cita: 'Althof SE, McMahon CG, Waldinger MD, Serefoglu EC, Shindel AW, Adaikan PG, et al. An update of the International Society of Sexual Medicine’s guidelines for the diagnosis and treatment of premature ejaculation (PE). Sex Med. 2014;2(2):60-90.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4184677/',
    dice: [
      { es: 'Definición internacional de 2014, forma de toda la vida: ocurre siempre o casi siempre en cerca de 1 minuto desde la primera experiencia.', literal: 'ejaculation that always or nearly always occurs prior to or within about 1 minute of vaginal penetration from the first sexual experience' },
      { es: 'Definición internacional de 2014, forma adquirida: el tiempo se reduce de manera importante, a menudo a 3 minutos o menos.', literal: 'a clinically significant reduction in latency time, often to about 3 minutes or less (acquired premature ejaculation)' },
      { es: 'Definición internacional de 2014: también exige consecuencias personales negativas, como angustia, molestia o frustración.', literal: 'negative personal consequences, such as distress, bother, frustration, and/or the avoidance of sexual intimacy' },
      { es: 'Estimación internacional de 2014: la forma de toda la vida difícilmente supera el 4 % de la población general.', literal: 'is unlikely to exceed 4% of the general population' },
      { es: 'Turquía, Estados Unidos, Reino Unido, Países Bajos y España: la mediana del tiempo en hombres de la población general fue 5,4 minutos en un estudio y 6,0 en otro.', literal: 'studies of IELT in men from the general population, the median IELT was 5.4 minutes (range 0.55–44.1 minutes) and 6.0 minutes (range 0.1–52.7 minutes), respectively' },
      { es: 'Límite: es una guía de 2014 y la reunión recibió apoyo económico del fabricante de dapoxetina, sin representantes de la industria presentes.', literal: 'the manufacturer of dapoxetine. ISSM required complete independence from industry; there were no industry representatives at the meeting' },
      { es: 'Guía internacional de 2014: ninguna de las causas propuestas se ha confirmado en estudios grandes.', literal: 'none of these etiologies has been confirmed in large scale studies.' },
      { es: 'Guía internacional de 2014: la serotonina es el mensajero de más interés en el control de la eyaculación.', literal: 'Serotonin is the neurotransmitter of greatest interest in the control of ejaculation' },
      { es: 'Guía internacional de 2014, hipótesis: la serotonina tiende a retrasar la eyaculación, y algunos hombres tendrían de nacimiento un umbral más bajo.', literal: 'As serotonin tends to delay ejaculation, men low in 5-HT neurotransmission and/or 5-HT2C receptor hyposensitivity may have intrinsically lower ejaculatory thresholds.' },
      { es: 'Guía internacional de 2014: en hombres con hipertiroidismo, la forma adquirida bajó del 50 % al 15 % después de normalizar la tiroides.', literal: 'After normalizing thyroid function in hyperthyroid men, the prevalence of APE fell from 50% to 15%' },
    ],
  },
  x7: {
    cita: 'Shindel AW, Althof SE, Carrier S, Chou R, McMahon CG, Mulhall JP, et al. Disorders of ejaculation: an AUA/SMSNA guideline. J Urol. 2022;207(3):504-12.',
    url: 'https://pubmed.ncbi.nlm.nih.gov/34961344/',
    solo_resumen: true,
    dice: [
      { es: 'Estados Unidos, guía de 2022: la FDA no ha aprobado ningún medicamento para la eyaculación precoz.', literal: 'none of these pharmacotherapy options have achieved approval from the United States Food and Drug Administration' },
      { es: 'Estados Unidos, guía de 2022: por eso su uso allá se considera fuera de lo aprobado.', literal: 'their use in the treatment of PE and DE is considered off-label' },
      { es: 'Estados Unidos, guía de 2022: la decisión se comparte con el paciente.', literal: 'The Panel recommends shared decision-making as fundamental in the management of disorders of ejaculation' },
    ],
  },
  x8: {
    cita: 'Shindel AW, Rowland D, Varela N, Holmes RS, Bajic P. Disorders of ejaculation: AUA/SMSNA guideline (2027). J Urol. 2026:101097JU0000000000005378. Publicación electrónica previa a la impresión.',
    url: 'https://pubmed.ncbi.nlm.nih.gov/43042700/',
    solo_resumen: true,
    dice: [
      { es: 'Estados Unidos, actualización de la guía: algunas terapias sin medicamentos pueden ser eficaces.', literal: 'some of these therapies may be effective' },
      { es: 'Estados Unidos, actualización de la guía: el posible uso de inhibidores de la PDE5 se apoya solo en opinión de expertos.', literal: 'A new Expert Opinion statement on the potential use of PDE5i for the treatment of PE was written.' },
      { es: 'Estados Unidos, actualización de la guía: la decisión compartida es la regla básica con cualquier tratamiento. Límite: el resumen no nombra la dapoxetina.', literal: 'shared decision-making should be the fundamental precept in the management of disorders of ejaculation regardless of the treatment option utilized' },
    ],
  },
  x9: {
    cita: 'Hackett GI, Kirby M, Schartau P, Ossei-Gerning N, David J, Lee WG. British Society for Sexual Medicine (BSSM) position statement on premature ejaculation. World J Mens Health. 2025;43(3):510-22.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12257332/',
    dice: [
      { es: 'Reino Unido, 2025: la sociedad británica prefiere la dapoxetina a demanda antes que un ISRS diario fuera de lo aprobado.', literal: 'takes issue with the advice to use off label treatments, such as daily selective serotonin reuptake inhibitors treatment, favoring on-demand dapoxetine.' },
      { es: 'Reino Unido, 2025: la dapoxetina es el único medicamento con licencia allá para este problema.', literal: 'dapoxetine is the only medicine licensed in the UK for the treatment of PE' },
      { es: 'Reino Unido, 2025: apoya usar pronto inhibidores de la PDE5, solos o con dapoxetina, distinto de las fichas de España e Irlanda.', literal: 'supports the early use of PDE5 inhibitors either alone or in combination with dapoxetine or psychosexual interventions' },
      { es: 'Dato mundial citado en el Reino Unido: la prevalencia publicada va de 2 % a 60 %.', literal: 'with the overall PE prevalence being from 2% to 60%' },
      { es: 'Encuesta mundial, América Central y del Sur: 28,3 % de los hombres dijo llegar demasiado rápido al orgasmo; es una respuesta de encuesta, no un diagnóstico.', literal: 'Central/South America 12.6 13.6 28.3 4.7 9.0 13.7' },
      { es: 'Límite: la prevalencia cambia según la población, la edad, el método y la definición usada.', literal: 'Such a wide disparity is related to differences in the selected study population' },
    ],
  },
  x10: {
    cita: 'McMahon CG, Althof SE, Kaufman JM, Buvat J, Levine SB, Aquilina JW, et al. Efficacy and safety of dapoxetine for the treatment of premature ejaculation: integrated analysis of results from five phase 3 trials. J Sex Med. 2011;8(2):524-39.',
    url: 'https://pubmed.ncbi.nlm.nih.gov/21059176/',
    solo_resumen: true,
    dice: [
      { es: 'Más de 25 países: el análisis reunió cinco ensayos controlados con placebo.', literal: 'Data were from five randomized, multicenter, double-blind, placebo-controlled studies conducted in over 25 countries.' },
      { es: 'Participaron 6.081 hombres desde los 18 años.', literal: 'Men (N=6,081)≥18 years' },
      { es: 'En la semana 12, el tiempo promedio pasó de 0,9 minutos a 3,1 con 30 mg, 3,6 con 60 mg y 1,9 con placebo.', literal: 'increased from baseline (across groups, 0.9 [0.49] minutes, 0.8 [1.01] minutes) to a significantly greater extent with dapoxetine 30 (3.1 [3.91] minutes, 2.0 [1.03] minutes) and 60 mg (3.6 [3.85] minutes, 2.3 [1.03] minutes) vs. placebo (1.9 [2.43] minutes, 1.3 [1.02] minutes; P<0.001 for all) at week 12' },
      { es: 'El tiempo se multiplicó por 2,5 con 30 mg, por 3,0 con 60 mg y por 1,6 con placebo.', literal: 'geometric mean fold increase, 2.5, 3.0, and 1.6, respectively' },
      { es: 'También mejoró lo que reporta el paciente: control, angustia, satisfacción e impresión de cambio, con las dos dosis.', literal: 'All PEP items and CGIC improved significantly with both doses of dapoxetine vs. placebo (P<0.001 for all).' },
      { es: 'Los efectos adversos más comunes fueron náuseas, mareo y dolor de cabeza.', literal: 'The most common AEs included nausea, dizziness, and headache' },
      { es: 'Límite: los ensayos duraron poco, 12 o 24 semanas en cuatro y 9 semanas en uno.', literal: 'were evaluated for either 12 or 24 weeks in four studies; one study evaluated dapoxetine 60 mg daily (qd; included in safety assessments only) or prn for 9 weeks' },
    ],
  },
  x11: {
    cita: 'Pryor JL, Althof SE, Steidle C, Rosen RC, Hellstrom WJ, Shabsigh R, et al. Efficacy and tolerability of dapoxetine in treatment of premature ejaculation: an integrated analysis of two double-blind, randomised controlled trials. Lancet. 2006;368(9539):929-37.',
    url: 'https://pubmed.ncbi.nlm.nih.gov/16962882/',
    solo_resumen: true,
    dice: [
      { es: 'Estados Unidos: dos ensayos de 12 semanas en 121 centros.', literal: 'two 12-week randomised, double-blind, placebo-controlled, phase III trials of identical design done independently, in parallel, at 121 sites in the USA' },
      { es: 'Estados Unidos: 870 hombres recibieron placebo, 874 recibieron 30 mg y 870 recibieron 60 mg.', literal: 'took placebo (n=870), 30 mg dapoxetine (874), or 60 mg dapoxetine (870) on-demand' },
      { es: 'Estados Unidos: al final, el tiempo promedio fue 1,75 minutos con placebo, 2,78 con 30 mg y 3,32 con 60 mg.', literal: 'was 1.75 (2.21) minutes for placebo, 2.78 (3.48) minutes for 30 mg dapoxetine, and 3.32 (3.68) minutes for 60 mg dapoxetine' },
      { es: 'Estados Unidos: hubo náuseas en 8,7 % con 30 mg y 20,1 % con 60 mg.', literal: 'nausea (8.7%, 20.1%)' },
      { es: 'Límite: solo incluyó hombres con pareja heterosexual estable y un problema de moderado a severo.', literal: 'Men with moderate-to-severe premature ejaculation in stable, heterosexual relationships' },
    ],
  },
  x12: {
    cita: 'Sathianathen NJ, Hwang EC, Mian R, Bodie JA, Soubra A, Lyon JA, et al. Selective serotonin re-uptake inhibitors for premature ejaculation in adult men. Cochrane Database Syst Rev. 2021;(3):CD012799.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8094926/',
    dice: [
      { es: 'Revisión Cochrane 2021: 31 estudios y 8.254 participantes, con ISRS o placebo.', literal: 'We identified 31 studies in which 8254 participants were randomized to receiving either SSRIs or placebo.' },
      { es: 'Revisión Cochrane 2021: 202 hombres más de cada 1.000 se sintieron mejor con ISRS que con placebo.', literal: '202 more per 1000 (145 more to 270 more)' },
      { es: 'Revisión Cochrane 2021: 175 hombres más de cada 1.000 quedaron más satisfechos.', literal: '175 more (117 more to 242 more) per 1000 men with greater satisfaction with intercourse with SSRIs' },
      { es: 'Revisión Cochrane 2021: 30 hombres más de cada 1.000 dejaron el tratamiento por efectos adversos; la certeza es baja.', literal: '30 more men per 1000 (95% CI 17 more to 49 more) ceasing treatment due to adverse events with SSRIs' },
      { es: 'Revisión Cochrane 2021: 173 hombres más de cada 1.000 tuvieron un efecto adverso.', literal: '173 more (117 more to 241 more) men having an adverse event with SSRIs' },
      { es: 'Revisión Cochrane 2021: el tiempo aumentó 3,09 minutos frente a placebo, con certeza baja.', literal: '(mean difference (MD) 3.09 minutes longer, 95% CI 1.94 longer to 4.25 longer; low‐certainty evidence)' },
      { es: 'Límite: reúne a todos los ISRS, no solo la dapoxetina, y no da un dato propio de Colombia.', literal: 'Buvat 2009 I1: dapoxetine 30 mg on‐demand I2: dapoxetine 60 mg on‐demand C1: placebo daily C2: placebo daily Farnia 2009 I1: citalopram 20 mg on‐demand' },
    ],
  },
  x13: {
    cita: 'Raisi F, Soleimani R, Ahmadzadeh A, Sadati SN, Fakhrian A, Jalali MM. Efficacy and safety of pharmacological treatments in patients with premature ejaculation: an umbrella review of meta-analyses of randomized controlled trials. J Sex Med. 2025;22(6):1014-23.',
    url: 'https://pubmed.ncbi.nlm.nih.gov/40326158/',
    solo_resumen: true,
    dice: [
      { es: 'Revisión de revisiones 2025, cuyo resumen no dice los países: 44 metaanálisis que cubren 65 ensayos.', literal: 'This review included 44 SR-MAs covering 65 RCTs.' },
      { es: 'Límite de la evidencia: solo 2 de los 44 metaanálisis tuvieron calidad de moderada a alta.', literal: 'Only two SR-MAs rated as moderate to high quality in the AMSTAR-2 assessment.' },
      { es: 'Límite de la evidencia: solo 6 de los 65 ensayos tuvieron bajo riesgo de sesgo.', literal: 'only six out of 65 RCTs had a low risk of bias' },
      { es: 'Revisión de revisiones 2025: el riesgo relativo de efectos adversos con dapoxetina fue 1,8.', literal: '2.4 for tramadol, and 1.8 for dapoxetine' },
      { es: 'Revisión de revisiones 2025: solo los anestésicos tópicos y la paroxetina llegaron a certeza de moderada a alta; la dapoxetina no.', literal: 'Only topical anesthetics and paroxetine demonstrated a moderate to high rating in the GRADE assessment.' },
    ],
  },
  x14: {
    cita: 'Mirone V, Arcaniolo D, Rivas D, Bull S, Aquilina JW, Verze P, et al. Results from a prospective observational study of men with premature ejaculation treated with dapoxetine or alternative care: the PAUSE study. Eur Urol. 2014;65(4):733-9.',
    url: 'https://pubmed.ncbi.nlm.nih.gov/23993257/',
    solo_resumen: true,
    dice: [
      { es: 'Estudio en consulta real, cuyo resumen no dice los países: 6.712 pacientes recibieron dapoxetina y 3.316 otra atención.', literal: 'with 6712 patients (67.6%) treated with dapoxetine 30-60 mg (group A) and 3316 (32.4%) treated with alternative care/nondapoxetine (group B)' },
      { es: 'En consulta real: el 93,0 % empezó con 30 mg.', literal: '93.0% of the patients were initially prescribed dapoxetine 30 mg' },
      { es: 'En consulta real: hubo efectos adversos en 12,0 % con dapoxetina y 8,9 % con otra atención.', literal: 'TEAEs were reported by 12.0% and 8.9% of group A and group B, respectively' },
      { es: 'En consulta real: los mayores de 65 años tuvieron más efectos adversos con dapoxetina, 21,4 %.', literal: 'with the highest incidence observed in patients aged >65 yr for group A (21.4%)' },
      { es: 'En consulta real: no hubo síncopes con dapoxetina y hubo uno en el otro grupo.', literal: 'There were no cases of syncope in group A and one case in group B.' },
      { es: 'Límite: no fue aleatorizado, fue abierto, corto y sin datos de eficacia.', literal: 'A major limitation is that this was a nonrandomized, open-label, short-term study lacking efficacy data.' },
      { es: 'Límite: los autores lo relacionan con que los médicos respetaron las contraindicaciones y precauciones.', literal: 'The high level of adherence by healthcare providers to the contraindications, special warnings, and precautions for dapoxetine minimizes the risk' },
    ],
  },
  x15: {
    cita: 'Park HJ, Park NC, Kim TN, Baek SR, Lee KM, Choe S. Discontinuation of dapoxetine treatment in patients with premature ejaculation: a 2-year prospective observational study. Sex Med. 2017;5(2):e99-105.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5440632/',
    dice: [
      { es: 'Corea del Sur: dejó el tratamiento el 26,4 % al mes, 61,6 % a los 3 meses, 79,1 % a los 6, 87,3 % a los 12 y 90,1 % a los 24.', literal: 'The cumulative discontinuation rates at 1, 3, 6, 12, and 24 months were 26.4%, 61.6%, 79.1%, 87.3%, and 90.1%, respectively.' },
      { es: 'Corea del Sur, motivos: costo 29,9 %; decepción porque no cura y se toma cada vez 25 %; efectos adversos 11,6 %; poca eficacia 9,8 %.', literal: 'The reasons for discontinuation were cost (29.9%), disappointment that PE was not curable and that dapoxetine was required every time sexual intercourse was contemplated (25%), side effects (11.6%), perceived poor efficacy (9.8%)' },
      { es: 'Límite: se hizo en un solo centro.', literal: 'conducted in a single clinical center' },
      { es: 'Límite: hay sesgo de memoria, porque los motivos se preguntaron después.', literal: 'the first of which was recall bias' },
    ],
  },
  x16: {
    cita: 'Zhong C, Li C, Geng Q, Han Q, Gao Q, Zhang J, et al. Reasons and treatment strategy for discontinuation of dapoxetine treatment in premature ejaculation patients in China: a retrospective observational study. Andrologia. 2022;54(7):1598-604.',
    url: 'https://pubmed.ncbi.nlm.nih.gov/35324028/',
    solo_resumen: true,
    dice: [
      { es: 'China: dejó el tratamiento el 12 % a las 4 semanas, 41,3 % a las 8 y 62,7 % a las 12.', literal: 'The cumulative discontinuation rates at the 4th, 8th and 12th weeks were 12%, 41.3% and 62.7%, respectively.' },
      { es: 'China, motivos: esperar demasiado del medicamento 30,9 %; recaída al suspender 26,6 %; costo 25,5 %; efectos adversos 9,6 %.', literal: 'overexpectation of efficacy (30.9%), relapsing after drug withdrawal (26.6%), high cost (25.5%), side effects (9.6%)' },
      { es: 'Límite: el estudio chino fue pequeño, con 150 pacientes escogidos de 906.', literal: 'Information on 906 PE outpatients was obtained from the hospital information system (HIS) in 2019. Of these, 150 patients were chosen.' },
    ],
  },
  x17: {
    cita: 'Kowey PR, Mudumbi RV, Aquilina JW, DiBattiste PM. Cardiovascular safety profile of dapoxetine during the premarketing evaluation. Drugs R D. 2011;11(1):1-11.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3585760/',
    dice: [
      { es: 'Estudios previos a la comercialización, hechos por el fabricante: la dapoxetina no prolongó el intervalo QT.', literal: 'dapoxetine did not prolong the QT/QTc interval' },
      { es: 'Cinco ensayos de fase 3: síncope en 0,11 % con placebo y 0,19 % con dapoxetina; síncope vasovagal en 0,05 % y 0,12 %.', literal: 'the respective incidence was 0.11% and 0.19% for syncope, and 0.05% and 0.12% for vasovagal syncope' },
      { es: 'Esos datos indican un riesgo relativo de síncope cercano a 2 con dapoxetina.', literal: 'indicating a relative risk of about 2 with dapoxetine' },
      { es: 'Fase 3: hubo hipotensión ortostática en 1,3 % con dapoxetina.', literal: 'Orthostatic hypotension was also seen in 1.3% of dapoxetine-treated subjects.' },
      { es: 'Tras instruir a los pacientes y quitar las maniobras ortostáticas del estudio, no hubo síncopes nuevos en 1.175 personas.', literal: 'No new cases of syncope were reported in the 1175 subjects who received dapoxetine treatment' },
      { es: 'Los autores piden contar el síncope, aunque raro, al valorar beneficio y riesgo.', literal: 'The incidence of syncope, albeit rare, should be considered as part of the benefit/risk analysis' },
      { es: 'Límite: tres de los cuatro autores eran empleados del fabricante.', literal: 'Drs Peter DiBattiste, Ramagopal Mudumbi, and Joseph W. Aquilina are employees of' },
    ],
  },
  x18: {
    cita: 'Modi NB, Dresser MJ, Simon M, Lin D, Desai D, Gupta S. Single- and multiple-dose pharmacokinetics of dapoxetine hydrochloride, a novel agent for the treatment of premature ejaculation. J Clin Pharmacol. 2006;46(3):301-9.',
    url: 'https://pubmed.ncbi.nlm.nih.gov/16490806/',
    solo_resumen: true,
    dice: [
      { es: 'Voluntarios sanos, país no indicado en el resumen: la concentración máxima llegó cerca de 1 hora después de la dosis.', literal: 'with peak plasma concentrations reached approximately 1 hour after dosing' },
      { es: 'Voluntarios sanos: a las 24 horas quedaba cerca del 5 % del pico.', literal: 'decreased rapidly to approximately 5% of peak concentrations by 24 hours' },
      { es: 'Voluntarios sanos: la vida media inicial fue de unas 1,4 horas y la terminal de unas 20 horas.', literal: 'an initial half-life of approximately 1.4 hours and a terminal half-life of approximately 20 hours' },
      { es: 'Límite: se estudió en voluntarios sanos, no en pacientes.', literal: 'to healthy male volunteers' },
    ],
  },
  x19: {
    cita: 'Ferrer JE, Velez JD, Echeverri MC, Herrera AM. Patrón usual de eyaculación en Colombia. Urología (Sociedad Colombiana de Urología). XIV(3). El año no aparece en la copia consultada [consultado el 31 de diciembre de 2026].',
    url: 'https://encolombia.com/medicina/revistas-medicas/urologia/vu-143/patron-usual-eyaculacion/',
    dice: [
      { es: 'Colombia: encuesta en Bogotá, Medellín, Cali y Barranquilla.', literal: 'cada una de las 4 más grandes ciudades de Colombia (Bogotá, Medellín, Cali y Barranquilla)' },
      { es: 'Colombia: respondieron 349 hombres y 330 mujeres.', literal: '349 hombres y 330 mujeres aceptaron participar' },
      { es: 'Colombia: el 22 % de los hombres dijo que eyaculaba antes de lo deseado.', literal: 'eyaculación antes de lo deseado en 22%' },
      { es: 'Colombia: el 10 % de los hombres reportó conflicto con la pareja por esta causa.', literal: '10% de los hombres y 11% de las mujeres reportaron conflicto con su pareja causados por el momento de la eyaculación.' },
      { es: 'Cinco países de América Latina, incluida Colombia: el 23 % de 1.015 hombres eyaculaba antes de lo deseado, según un estudio que cita la encuesta.', literal: '23% de 1015 hombres eyaculaba antes de lo deseado' },
      { es: 'Límite: usó un cuestionario de 5 preguntas sin validar; mide una percepción, no un diagnóstico.', literal: 'Un cuestionario de 5 preguntas no validado fue utilizado.' },
    ],
  },
  x20: {
    cita: 'Vallejo-Medina P, Saffon JP, Álvarez-Muelas A. Translation, adaptation, and clinical validation of the Premature Ejaculation Diagnostic Tool in Spanish (Colombia). Sex Med. 2023;11(1):qfac017.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10065186/',
    dice: [
      { es: 'Colombia: el cuestionario PEDT se adaptó y validó con 1.110 hombres y una segunda muestra de 123.', literal: 'The first was made up of 1110 men who were recruited to evaluate validity and reliability.' },
      { es: 'Colombia: un puntaje de 11 o más sugiere eyaculación precoz.', literal: 'a score ≥11 points suggested the presence of premature ejaculation' },
      { es: 'Colombia: el área bajo la curva del cuestionario fue 96,8 %.', literal: 'with an area under the curve of 96.8%' },
      { es: 'Límite: valida un cuestionario, no mide la prevalencia; los autores piden evaluar mejor el diagnóstico.', literal: 'More in-depth evaluation of the diagnosis of premature ejaculation is required' },
    ],
  },
  x21: {
    cita: 'Nieves Martín M, Marín Novoa P, Avendaño-Coy J. Dapoxetine combined with non-pharmacological approaches for lifelong premature ejaculation. A systematic review and meta-analysis. J Sex Med. 2025;22(11):1948-57.',
    url: 'https://pubmed.ncbi.nlm.nih.gov/41020367/',
    solo_resumen: true,
    dice: [
      { es: 'Revisión de 2025, cuyo resumen no dice los países: 8 ensayos y 656 participantes.', literal: 'Eight RCTs (n = 656 participants) were included.' },
      { es: 'Revisión de 2025: sumar terapias sin medicamento mejoró el tiempo más que la dapoxetina sola, con certeza moderada.', literal: 'a significant effect of dapoxetine combined with non-pharmacological therapies in improving IELT compared to dapoxetine monotherapy' },
      { es: 'Límite: mezcló terapias muy distintas, desde psicoterapia y terapia conductual hasta ondas de choque.', literal: 'The non-pharmacological therapies included shockwave therapy, biofeedback, electric stimulation, pelvic floor muscle training, desensitization techniques, psychotherapy, and behavioral therapy.' },
    ],
  },
  x22: {
    cita: 'Comité de Evaluación de Nuevos Medicamentos de Euskadi. Informe de evaluación: dapoxetina. Vitoria-Gasteiz: Gobierno Vasco; enero de 2010.',
    url: 'https://www.euskadi.eus/contenidos/informacion/medicamentos_atencion_primaria/es_def/adjuntos/D/dapoxetina/dapoxetina_informe.pdf',
    dice: [
      { es: 'País Vasco, España, 2010: el comité que evalúa medicamentos nuevos aconsejó no usar dapoxetina, porque vio un beneficio modesto frente al riesgo de síncope.', literal: 'puesto que no parece razonable exponer a los hombres a un riesgo de efectos adversos potencialmente graves (síncope) por un beneficio sintomático tan modesto.' },
      { es: 'País Vasco, España, 2010: concluyó que no supone un avance terapéutico.', literal: 'NO SUPONE UN AVANCE TERAPÉUTICO' },
      { es: 'País Vasco, España, 2010: señaló que en un ensayo de 24 semanas abandonó el 47 %.', literal: 'Las tasas de abandono de los ensayos fueron del 25% en 2 de los ensayos de 12 semanas de duración5 y del 47% en el ensayo de 24 semanas' },
      { es: 'Límite: el informe es de enero de 2010, anterior al análisis conjunto de los cinco ensayos.', literal: 'Fecha de evaluación: Enero 2010' },
    ],
  },
  x23: {
    cita: 'Instituto Nacional de Vigilancia de Medicamentos y Alimentos, Comisión Revisora, Sala Especializada de Medicamentos. Acta No. 13 de 2024 SEM, numeral 3.1.13.14, contraindicaciones de darunavir potenciado. Bogotá: INVIMA; 2024. p. 210-1.',
    url: 'https://www.invima.gov.co/biblioteca/download/124223',
    dice: [
      { es: 'Colombia, acta del INVIMA de 2024: la dapoxetina está contraindicada con darunavir potenciado con ritonavir o cobicistat.', literal: 'esto se aplica a darunavir potenciado con ritonavir o cobicistat' },
    ],
  },
  x24: {
    cita: 'Biblioteca Nacional de Medicina de Estados Unidos. Desmayo. MedlinePlus enciclopedia médica [internet]. Bethesda (MD): NLM; revisado el 19 de mayo de 2025 [consultado el 31 de diciembre de 2026].',
    url: 'https://medlineplus.gov/spanish/ency/article/003092.htm',
    dice: [
      { es: 'Desmayo por cualquier causa: se llama a emergencias si la persona tiene más de 50 años.', literal: 'Tiene más de 50 años' },
      { es: 'Desmayo por cualquier causa: se llama a emergencias si tiene diabetes.', literal: 'Tiene diabetes (revise en busca de brazaletes de identificación médica)' },
      { es: 'Desmayo por cualquier causa: se llama a emergencias si no recupera pronto el conocimiento.', literal: 'No recupera el conocimiento rápidamente (en un par de minutos)' },
      { es: 'Desmayo por cualquier causa: se llama a emergencias si hay lesión, sobre todo tras caer de una altura.', literal: 'Cayó desde una altura, especialmente si está lesionada o sangrando' },
      { es: 'Desmayo por cualquier causa: se llama a emergencias si hay dolor en el pecho.', literal: 'Siente dolor, presión o molestia en el pecho' },
      { es: 'Desmayo por cualquier causa: se llama a emergencias si hay latidos fuertes o irregulares.', literal: 'Presenta latidos cardíacos fuertes o irregulares' },
      { es: 'Desmayo por cualquier causa: se llama a emergencias si le cuesta hablar, ver o mover una extremidad.', literal: 'Presenta pérdida del habla, problemas de visión o incapacidad para mover una o más extremidades' },
      { es: 'Desmayo por cualquier causa: se llama a emergencias si convulsiona.', literal: 'Tiene convulsiones, lesión en la lengua o pérdida del control de esfínteres' },
    ],
  },
}
