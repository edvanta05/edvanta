/**
 * Expediente de fuentes del curso de metoprolol para visitadores médicos.
 * Solo fuentes: aquí no hay clases.
 *
 * Cada `literal` se copió de la fuente abierta el 31 de diciembre de 2026.
 * `solo_resumen: true` = solo se leyó el resumen de PubMed; no apoya nada más
 * que lo que el resumen dice.
 *
 * Cómo leerlo:
 * - Lo aprobado en Colombia sale de m1 (unificación de 2021, la más reciente
 *   que se encontró) y m2. En m1 el INVIMA titula «metoprolol tartrato», pero
 *   define cada tableta de liberación prolongada como succinato equivalente a
 *   25, 50, 100 o 200 mg de tartrato. Por eso las dosis van en esa equivalencia.
 * - m3 transcribe la información que presentó el solicitante de otro producto;
 *   el concepto de la Sala solo aceptó los estudios farmacocinéticos.
 * - m5 (Unión Europea) y m6-m7 (Estados Unidos) NO son lo aprobado en Colombia.
 * - m7 y m10 son de tartrato: no se trasladan al succinato.
 * - Los conceptos de la Sala no reemplazan el registro vigente del producto.
 */
export const FUENTES = {
  m1: {
    cita: 'Instituto Nacional de Vigilancia de Medicamentos y Alimentos, Comisión Revisora, Sala Especializada de Medicamentos. Acta No. 12 de 2021 SEM, numeral 3.1.13.1, unificación de metoprolol. Bogotá: INVIMA; 2021.',
    url: 'https://invima.gov.co/biblioteca/download/123670',
    dice: [
      { es: 'En Colombia, la tableta de liberación prolongada de 25 mg contiene metoprolol succinato equivalente a 25 mg de metoprolol tartrato. La dosis se nombra en tartrato, aunque la sal sea succinato.', literal: 'Cada tableta de liberación prolongada contiene metoprolol succinato equivalente a 25 mg metoprolol tartrato' },
      { es: 'Indicaciones en Colombia de las tabletas, incluida la de liberación prolongada: hipertensión, angina, arritmias, infarto agudo y terapia posterior, profilaxis de migraña y falla cardíaca.', literal: 'Hipertensión arterial, angina de pecho, arritmias cardiacas, incluyendo taquicardias supra ventricular. Tratamiento del infarto agudo del miocardio y terapia pos-infarto. Profilaxis de la migraña y falla cardiaca.' },
      { es: 'El INVIMA indica iniciar y ajustar la dosis con las tabletas regulares (tartrato). La liberación prolongada puede preferirse para el mantenimiento, porque se toma una vez al día.', literal: 'Debe iniciarse el tratamiento y la titulación individual de la dosis con las tabletas regulares. Las formulaciones de liberación prolongada pueden preferirse para mantenimiento debido a la conveniencia de la administración una vez al día' },
      { es: 'La liberación prolongada se toma una vez al día, preferiblemente por la mañana.', literal: 'de liberación prolongada se toma una vez al día, preferiblemente por la mañana.' },
      { es: 'Hipertensión, liberación prolongada: 50 a 100 mg una vez al día, en equivalente de tartrato.', literal: 'Tabletas de liberación prolongada con 50-100 mg metoprolol tartrato una vez al día.' },
      { es: 'Si 100 mg no bastan en hipertensión, se combina con otro antihipertensivo o se sube a 200 mg una vez al día.', literal: 'la dosis puede ser combinada con otros agentes antihipertensivos, preferentemente diuréticos y antagonistas de calcio de tipo dihidropiridina, o aumentado a tabletas de liberación prolongada de 200 mg de metoprolol tartrato una vez al día.' },
      { es: 'Angina de pecho, liberación prolongada: 100 a 200 mg una vez al día.', literal: 'Angina de pecho: Tabletas de liberación prolongada con 100-200 mg metoprolol tartrato una vez al día.' },
      { es: 'Arritmias cardíacas, liberación prolongada: 100 a 200 mg una vez al día.', literal: 'Arritmias cardíacas: Tabletas de liberación prolongada con 100-200 mg metoprolol tartrato una vez al día.' },
      { es: 'Después de un infarto, liberación prolongada: 200 mg una vez al día como mantenimiento.', literal: 'Como dosis de mantenimiento, 200 mg metoprolol tartrato en tabletas de liberación prolongada una vez al día.' },
      { es: 'Profilaxis de migraña, liberación prolongada: 100 a 200 mg una vez al día.', literal: 'Profilaxis de migraña: 100-200 mg metoprolol tartrato en tabletas de liberación prolongada una vez al día.' },
      { es: 'Para empezar en falla cardíaca, el paciente debe estar estable: sin descompensación en las últimas 6 semanas y sin cambios importantes de tratamiento en las últimas 2.', literal: 'Los pacientes deben tener una insuficiencia cardíaca crónica estable, sin insuficiencia aguda en las últimas 6 semanas y en tratamiento basal esencialmente sin cambios en las últimas 2 semanas.' },
      { es: 'Falla cardíaca clase II: se inicia con 25 mg de liberación prolongada una vez al día durante dos semanas.', literal: 'Se recomienda una dosis inicial para las primeras dos semanas de 25 mg metoprolol tartrato en tabletas de liberación prolongada una vez al día.' },
      { es: 'Después se pasa a 50 mg y se puede doblar cada dos semanas. La meta a largo plazo es 200 mg al día.', literal: 'después puede ser doblada cada dos semanas, y la dosis objetivo para tratamiento a plazo largo es de 200 mg' },
      { es: 'Falla cardíaca clases III y IV: se inicia con 12,5 mg una vez al día.', literal: 'La dosis inicial recomendada es de 12.5 mg metoprolol tartrato tomado una vez al día.' },
      { es: 'En falla cardíaca grave (clase IV de la NYHA), solo debe iniciarlo un médico con entrenamiento especial.', literal: 'La iniciación del tratamiento en pacientes con insuficiencia cardíaca grave (NYHA IV) sólo debe ser realizada por médicos especialmente entrenados en tratamiento de insuficiencia cardíaca.' },
      { es: 'Contraindicado con bradicardia sinusal relevante: menos de 45 a 50 latidos por minuto.', literal: 'Bradicardia sinusal clínicamente relevante (frecuencia cardíaca menor de 45-50 latidos/minuto)' },
      { es: 'Contraindicado en el bloqueo auriculoventricular de segundo o tercer grado y en la insuficiencia cardíaca descompensada.', literal: 'Bloqueo aurículoventricular de segundo o tercer grado Insuficiencia cardiaca descompensada' },
      { es: 'Concepto de 2021: contraindicado en asma bronquial grave y con antecedente de broncoespasmo grave.', literal: 'Asma bronquial grave y antecedentes de broncoespasmo grave' },
      { es: 'En un infarto, contraindicado con menos de 45 a 50 latidos por minuto, intervalo PR mayor de 0,24 segundos o presión sistólica menor de 100 mmHg.', literal: 'una frecuencia cardíaca de menos de 45 a 50 latidos/minuto, un intervalo P-R mayor de 0,24 segundos, una presión sanguínea sistólica de menos de 100 mmHg y/o insuficiencia cardíaca grave' },
      { es: 'En Colombia, el embarazo y la lactancia son contraindicaciones.', literal: 'insuficiencia cardíaca grave Embarazo Lactancia' },
      { es: 'No se suspende de forma abrupta, sobre todo en enfermedad cardíaca isquémica.', literal: 'El tratamiento no debe suspenderse en ningún caso de forma abrupta, siendo esto especialmente importante en pacientes con enfermedad cardíaca isquémica.' },
      { es: 'El INVIMA indica reducir la dosis poco a poco durante 1 a 3 semanas.', literal: 'la dosis debe reducirse gradualmente durante 1-3 semanas' },
      { es: 'Puede ocultar la taquicardia que avisa de una hipoglucemia. El sudor y el mareo pueden mantenerse.', literal: 'pueden enmascarar la taquicardia producida por la hipoglucemia; sin embargo, otras manifestaciones de la hipoglucemia como mareos y sudoración pueden no desaparecer de forma significativa' },
      { es: 'No se administra verapamilo intravenoso a un paciente que toma metoprolol: hay riesgo de paro cardíaco.', literal: 'no debe administrarse intravenosamente a pacientes tratados con […] ya que hay un riesgo de paro cardíaco.' },
      { es: 'No requiere ajuste de dosis en la disfunción renal.', literal: 'no es necesario por tanto un ajuste de dosis en disfunción renal' },
      { es: 'En enfermedad broncoespástica leve o moderada solo se usa con precaución, si no sirven otros tratamientos, con un agonista beta-2 y la dosis más baja posible.', literal: 'puede administrarse con precaución a pacientes con enfermedades broncoespásticas leves o moderadas que no responden o no pueden tolerar otros tratamientos' },
      { es: 'Si el pulso baja de 50 a 55 latidos por minuto, la dosis se reduce poco a poco o se suspende lentamente.', literal: 'frecuencia cardíaca inferior a 50 ó 55 latidos/minuto), la dosis debe reducirse gradualmente o suspender el tratamiento lentamente' },
      { es: 'En general, los pacientes con enfermedades broncoespásticas no deben recibir betabloqueadores.', literal: 'En general, los pacientes con enfermedades broncoespásticas no deben ser tratados con beta-bloqueantes.' },
      { es: 'A quien ya lo toma no se le retira de rutina antes de una cirugía mayor. Se avisa al anestesiólogo.', literal: 'La terapia con beta-bloqueantes administrados de forma crónica no debe retirarse de forma rutinaria antes de una cirugía mayor.' },
      { es: 'Tableta común de tartrato en hipertensión: 100 a 200 mg al día, en 1 toma por la mañana o en 2 tomas.', literal: 'La dosis oral diaria es de entre 100 y 200 mg en una sola toma por la mañana o repartida en 2 tomas (mañana y noche).' },
      { es: 'Los digitálicos, junto con un betabloqueador, pueden bajar el pulso.', literal: 'Los glucósidos digitálicos, en asociación con los betabloqueantes, pueden aumentar el tiempo de conducción auriculoventricular e inducir bradicardia.' },
      { es: 'El verapamilo y el diltiazem suman su efecto al del metoprolol: el corazón late más lento y con menos fuerza.', literal: 'Puede producirse un aumento de los efectos inotrópicos y cronotrópicos negativos cuando se administra metoprolol junto con antagonistas del calcio del tipo verapamilo y diltiazem.' },
      { es: 'Con clonidina, si hay que retirarla, el betabloqueador se interrumpe varios días antes.', literal: 'deberá interrumpirse la medicación con betabloqueantes varios días antes que la clonidina.' },
      { es: 'Al empezar en falla cardíaca, los síntomas pueden empeorar por un tiempo.', literal: 'El tratamiento de la insuficiencia cardíaca con beta-bloqueantes a veces puede causar una exacerbación provisional del cuadro sintomático.' },
      { es: 'En los mayores no hace falta ajustar la dosis. En la falla hepática muy grave se considera reducirla.', literal: 'Sólo cuándo existen señales de insuficiencia muy grave de la función hepática' },
      { es: 'En Colombia no se ha establecido la seguridad ni la eficacia en niños.', literal: 'No se ha establecido la seguridad y eficacia en pacientes pediátricos.' },
    ],
  },
  m2: {
    cita: 'Instituto Nacional de Vigilancia de Medicamentos y Alimentos, Comisión Revisora, Sala Especializada de Medicamentos y Productos Biológicos. Acta No. 21 de 2015 SEMPB, numeral 3.4.12, metoprolol succinato en tableta de liberación prolongada de 25, 50, 100 y 200 mg. Bogotá: INVIMA; 2015.',
    url: 'https://invima.gov.co/invima_website/static/attachments/medicamentos_sala_especializada_medicamentos_sintesis/Acta_20No._2021_20de_202015_20SEMPB.pdf',
    dice: [
      { es: 'En 2015 el INVIMA contraindicó el succinato de liberación prolongada en el asma bronquial, sin limitarlo a la grave, y en broncoespasmo, hipoglucemia, acidosis metabólica, embarazo y lactancia.', literal: 'Asma bronquial, broncoespasmo, hipoglicemia, acidosis metabólica, embarazo y lactancia. La interrupción abrupta del medicamento debe evitarse' },
      { es: 'El síndrome de seno enfermo contraindica su uso, salvo que el paciente tenga marcapasos permanente.', literal: 'síndrome de seno enfermo (a menos que esté colocado un marcapasos permanente)' },
      { es: 'El INVIMA exige que el inserto y la información para prescribir traigan el esquema de dosis para falla cardíaca.', literal: 'Debe incluir en el inserto y en la información para prescribir los esquemas de dosificación para falla cardiaca y las contraindicaciones y precauciones especiales para esta indicación.' },
    ],
  },
  m3: {
    cita: 'Instituto Nacional de Vigilancia de Medicamentos y Alimentos, Comisión Revisora, Sala Especializada de Medicamentos y Productos Biológicos. Acta No. 13 de 2013 SEMPB, numeral 3.2.1, estudios farmacocinéticos de metoprolol succinato en tableta de liberación sostenida. Bogotá: INVIMA; 2013.',
    url: 'https://investigacionsanitaria.invima.gov.co/invima_website/static/attachments/medicamentos_sala_especializada_medicamentos_sintesis/Acta_20No._2013_20de_202013_20SEMPB_20para_20publicar.pdf',
    dice: [
      { es: 'Para un genérico de succinato, el INVIMA aceptó los estudios farmacocinéticos de la tableta de 100 mg.', literal: 'recomienda aceptar los estudios farmacocinéticos como evidencia del proceso de absorción del medicamento en su concentración de 100 mg.' },
      { es: 'A las tabletas de 50 y 25 mg de ese genérico les autorizó la bioexención: no repetir el estudio en personas, con base en perfiles de disolución.', literal: 'se autoriza la bioexención para las concentraciones de 50 mg y 25 mg con base en los perfiles de disolución comparativos allegados.' },
      { es: 'Texto del solicitante de ese producto: retirar en al menos dos semanas, bajando la dosis a la mitad cada vez hasta 12,5 mg.', literal: 'de forma gradual durante al menos dos semanas, reduciendo la dosis a la mitad de forma escalonada hasta la dosis final de 12,5 mg de metoprolol.' },
      { es: 'Texto del solicitante de ese producto: su tableta no se mastica, no se tritura y tampoco se rompe. Partirla depende de cada producto.', literal: 'no se deben masticar, triturar, humedecer, disolver o romper para la administración.' },
      { es: 'Texto del solicitante de ese producto: el cansancio es muy frecuente, en 1 de cada 10 personas o más.', literal: 'Muy frecuentes: Cansancio' },
      { es: 'Texto del solicitante de ese producto: son frecuentes la bradicardia, la hipotensión postural, las manos y pies fríos y las palpitaciones.', literal: 'Frecuentes: Bradicardia, hipotensión postural (muy raramente con síncope), manos y pies fríos, palpitaciones.' },
    ],
  },
  m4: {
    cita: 'Instituto Nacional de Vigilancia de Medicamentos y Alimentos, Comisión Revisora, Sala Especializada de Medicamentos. Acta No. 14 de 2021 SEM, numeral 3.1.7.3, bioequivalencia de metoprolol succinato en tableta de liberación prolongada de 50 y 100 mg. Bogotá: INVIMA; 2021.',
    url: 'https://invima.gov.co/biblioteca/download/123696',
    dice: [
      { es: 'Una tableta de liberación prolongada de «50 mg» tiene 47,5 mg de metoprolol succinato, que equivalen a 50 mg de metoprolol tartrato.', literal: 'metoprolol succinato 47,5 mg equivalente a metoprolol tartrato 50mg' },
      { es: 'Para declarar bioequivalente un succinato de liberación prolongada, el INVIMA pidió también el estudio con alimentos, no solo en ayunas.', literal: 'Allegar el estudio para Metoprolol de 200mg en condiciones post-prandiales considerando la forma farmacéutica del producto liberación prolongada de acuerdo a la Resolución 1124 de 2016' },
      { es: 'La bioexención por proporcionalidad de dosis exige un estudio en personas, hecho y aprobado, en al menos una de las concentraciones.', literal: 'Un estudio de equivalencia in vivo ha sido realizado y aprobado para al menos una de las concentraciones de la formulación.' },
    ],
  },
  m5: {
    cita: 'Medical Products Agency (Suecia). Metoprolol Medical Valley 25 mg, 50 mg, 100 mg and 200 mg prolonged-release tablets: summary of product characteristics. Uppsala: MPA; revisión del 23 de febrero de 2026.',
    url: 'https://docetp.mpa.se/LMF/Metoprolol%20Medical%20Valley%20prolonged-release%20tablet%20ENG%20SmPC_09001bee83bf4a08.pdf',
    dice: [
      { es: 'Ficha europea: 95 mg de metoprolol succinato corresponden a 100 mg de metoprolol tartrato.', literal: '95 mg of metoprolol succinate, corresponding to 100 mg of metoprolol tartrate' },
      { es: 'Ficha europea: el metoprolol bloquea los receptores beta-1 del corazón con dosis menores que las necesarias para los beta-2 de vasos y bronquios.', literal: 'metoprolol affects the beta-1 receptors of the heart in lower doses than needed to affect beta-2 receptors in peripheral vessels and bronchi.' },
      { es: 'Ficha europea: con la liberación prolongada el pico en sangre es menor y la selectividad beta-1 es mayor que con la misma dosis en tableta común.', literal: 'as the peak plasma concentration for this dosage form is significantly lower compared to the same dose given as ordinary tablets, a higher degree of beta1-selectivity is obtained with the prolonged release dosage form.' },
      { es: 'Ficha europea: reduce el efecto de las catecolaminas, como la adrenalina, sobre el corazón durante el esfuerzo y la tensión emocional.', literal: 'Metoprolol therapy reduces the effect of catecholamines in association with physical and psychic strain' },
      { es: 'Ficha europea: baja la frecuencia cardíaca, el gasto cardíaco y la presión arterial.', literal: 'gives lower heart rate, cardiac output and blood pressure.' },
      { es: 'Ficha europea: la tableta de succinato libera el fármaco a ritmo casi constante durante unas 20 horas y el efecto dura 24.', literal: 'goes on with an almost constant rate for about 20 hours. The dosage form gives an even plasma concentration and effect duration over 24 hours.' },
      { es: 'Ficha europea: la biodisponibilidad del succinato de liberación prolongada es de 30 a 40 %.', literal: 'The bioavailability of <Invented name> is 30-40%.' },
      { es: 'Ficha europea: la tableta se puede partir en dos dosis iguales, pero ni entera ni partida se mastica o se tritura.', literal: 'tablets (or the divided halves) should not be chewed or crushed.' },
      { es: 'Ficha europea, distinta a Colombia: aprobado para hipertensión desde los 6 hasta los 18 años.', literal: 'Children and adolescents 6-18 years of age: - Treatment of hypertension.' },
      { es: 'Ficha europea: el retiro se hace en al menos dos semanas, si es posible.', literal: 'if possible, be made gradually over at least two weeks' },
      { es: 'Ficha europea: suspenderlo de golpe puede agravar la falla cardíaca y aumentar el riesgo de infarto y muerte súbita.', literal: 'may aggravate chronic heart failure as well as increase the risk of myocardial infarction and sudden death.' },
      { es: 'Ficha europea: paroxetina, fluoxetina, sertralina, terbinafina, celecoxib y difenhidramina inhiben la enzima CYP2D6 que elimina el metoprolol.', literal: 'Examples of drugs that inhibit CYP2D6 are quinidine, terbinafine, paroxetine, fluoxetine, sertraline, celecoxib, propafenon and difenhydramine.' },
      { es: 'Ficha europea: con una sulfonilurea puede aumentar el riesgo de hipoglucemia grave.', literal: 'Beta-blockers could further increase the risk of severe hypoglycaemia when used concurrently with sulfonylureas.' },
      { es: 'Ficha europea, distinta a Colombia: en asma o EPOC se usa junto con un broncodilatador adecuado.', literal: 'In bronchial asthma or other chronic obstructive lung diseases, adequate bronchodilating therapy should be given concomitantly.' },
      { es: 'Ficha europea, distinta a Colombia: en embarazo y lactancia, solo si se considera esencial.', literal: 'should only be given during pregnancy and lactation when its use is considered essential.' },
    ],
  },
  m6: {
    cita: 'U.S. Food and Drug Administration. Metoprolol succinate extended-release tablets: prescribing information. En: DailyMed [Internet]. Bethesda: National Library of Medicine; vigente desde el 3 de marzo de 2026.',
    url: 'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=496ddfaa-7c9c-4888-b747-a210249b367a',
    dice: [
      { es: 'FDA, distinto a Colombia: en Estados Unidos el succinato de liberación prolongada solo tiene tres indicaciones: hipertensión, angina y falla cardíaca. No figuran arritmias, infarto ni migraña.', literal: 'is a beta-adrenergic blocker indicated for the treatment of: Hypertension, to lower blood pressure. Lowering blood pressure reduces the risk of fatal and non-fatal cardiovascular events, primarily strokes and myocardial infarctions. ( 1.1 ) Angina Pectoris. ( 1.2 ) Heart Failure, to reduce the risk of cardiovascular mortality and heart failure hospitalizations in patients with heart failure' },
      { es: 'FDA: las tabletas tienen 23,75; 47,5; 95 y 190 mg de succinato, equivalentes a 25, 50, 100 y 200 mg de tartrato.', literal: 'The tablets contain 23.75, 47.5, 95 and 190 mg of metoprolol succinate equivalent to 25, 50, 100 and 200 mg of metoprolol tartrate, USP, respectively.' },
      { es: 'FDA: no se han estudiado dosis de succinato por encima de 400 mg al día. En Colombia el esquema de 2021 llega a 200 mg.', literal: 'Dosages above 400 mg per day have not been studied.' },
      { es: 'FDA: al pasar de liberación inmediata a prolongada se usa la misma dosis total diaria.', literal: 'use the same total daily dose' },
      { es: 'FDA: el pico en sangre con la liberación prolongada es de una cuarta parte a la mitad del que da el metoprolol convencional.', literal: 'average one-fourth to one-half the peak plasma levels obtained following a corresponding dose of conventional metoprolol' },
      { es: 'FDA: la biodisponibilidad del succinato de liberación prolongada es el 77 % de la del metoprolol convencional.', literal: 'was 77% relative to the corresponding single or divided doses of conventional metoprolol' },
      { es: 'FDA: la selectividad beta-1 no es absoluta. Se pierde cuando sube la concentración en sangre, por encima de 300 nmol/L.', literal: 'selectivity of metoprolol diminishes and blockade of beta 2 -adrenoceptors increases at plasma concentration above 300 nmol/L.' },
      { es: 'FDA: quinidina, fluoxetina, paroxetina y propafenona, inhibidores potentes de CYP2D6, duplicaron la concentración de metoprolol.', literal: 'strong inhibitors of CYP2D6 such as quinidine, fluoxetine, paroxetine, and propafenone were shown to double metoprolol concentrations' },
      { es: 'FDA: en 1092 pacientes con hipertensión, el succinato solo bajó la presión 6 a 8 mmHg la sistólica y 4 a 7 la diastólica más que el placebo, medida a las 24 horas.', literal: 'decreased sitting blood pressure by 6-8/4-7 mmHg (placebo-corrected change from baseline) at 24 hours post-dose.' },
      { es: 'FDA: la eficacia en angina se demostró con metoprolol de liberación inmediata. La prolongada se apoya en un bloqueo beta similar.', literal: 'In controlled clinical trials, an immediate-release formulation of metoprolol has been shown to be an effective antianginal agent' },
      { es: 'FDA: en el estudio MERIT-HF, con succinato, la muerte por cualquier causa bajó 34 %.', literal: 'The trial was terminated early for a statistically significant reduction in all-cause mortality (34%, nominal p= 0.00009).' },
      { es: 'FDA, tabla de MERIT-HF, riesgo relativo e intervalo: muerte por cualquier causa 0,66 (0,53 a 0,81); muerte cardiovascular 0,62 (0,50 a 0,78); muerte súbita 0,59 (0,45 a 0,78); muerte por empeoramiento de la falla 0,51 (0,33 a 0,79); muerte u hospitalización por cualquier causa 0,81 (0,73 a 0,9).', literal: 'All-cause mortality 217 145 0.66(0.53- 0.81) 34%' },
      { es: 'FDA: los pacientes de MERIT-HF ya recibían el tratamiento de base para la falla cardíaca.', literal: 'Patients were stabilized on optimal concomitant therapy for heart failure' },
      { es: 'FDA: MERIT-HF no incluyó a quien había tenido un infarto o una angina inestable en los últimos 28 días.', literal: 'those within 28 days of myocardial infarction or unstable angina.' },
      { es: 'FDA: la suma de muertes y hospitalizaciones por cualquier causa bajó 19 % con succinato en MERIT-HF.', literal: 'The risk of all-cause mortality plus all-cause hospitalization was reduced by 19% (p= 0.00012).' },
      { es: 'FDA: al final de MERIT-HF la dosis media de succinato fue 159 mg al día. No todos llegaron a 200.', literal: 'the mean daily dose of […] was 159 mg.' },
      { es: 'FDA: en MERIT-HF abandonó por efectos adversos el 10,3 % con succinato y el 12,2 % con placebo.', literal: '10.3% of […] patients discontinued for adverse reactions vs. 12.2% of placebo patients' },
      { es: 'FDA: bradicardia en el 1,5 % con succinato y el 0,4 % con placebo en MERIT-HF.', literal: 'Dizziness/vertigo 1.8 1.0 Bradycardia 1.5 0.4' },
      { es: 'FDA, distinto a Colombia: hay dosis para hipertensión desde los 6 años, con 1 mg/kg al día y máximo inicial de 50 mg.', literal: 'is 1 mg/kg once daily, but the maximum initial dose should not exceed 50 mg once daily.' },
      { es: 'FDA: el estudio en niños con hipertensión no alcanzó su objetivo principal.', literal: 'The study did not meet its primary endpoint (dose response for reduction in SBP).' },
      { es: 'FDA: con clonidina, el betabloqueador se retira varios días antes de empezar a bajar la clonidina.', literal: 'withdraw the beta-blocker several days before the gradual withdrawal of clonidine' },
      { es: 'FDA: el betabloqueador puede empeorar la subida de presión de rebote al retirar la clonidina.', literal: 'beta-blockers may exacerbate the rebound hypertension that can follow the withdrawal of clonidine' },
      { es: 'FDA: el retiro se hace en 1 a 2 semanas y con vigilancia.', literal: 'gradually reduce the dosage over a period of 1 to 2 weeks and monitor the patient' },
      { es: 'FDA: en 8351 pacientes, iniciar succinato en dosis altas 2 a 4 horas antes de una cirugía no vascular causó más accidentes cerebrovasculares (1,0 % contra 0,5 %) y más muertes (3,1 % contra 2,3 %) que el placebo.', literal: 'stroke (1.0% vs. 0.5%; HR 2.17; 95% CI 1.26, 3.74) and death (3.1% vs. 2.3%; HR 1.33; 95% CI 1.03, 1.74) compared to placebo.' },
    ],
  },
  m7: {
    cita: 'U.S. Food and Drug Administration. Metoprolol tartrate tablets: prescribing information. En: DailyMed [Internet]. Bethesda: National Library of Medicine; vigente desde el 26 de enero de 2026.',
    url: 'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=b5f4fed2-369c-4808-a682-8a5b8cfdbb4f',
    dice: [
      { es: 'Tartrato, no succinato: esta ficha de la FDA lo indica en adultos estables con infarto, para reducir la muerte cardiovascular.', literal: 'indicated in the treatment of hemodynamically stable adult patients with myocardial infarction (MI) to reduce cardiovascular mortality.' },
      { es: 'Tartrato: el estudio que apoyó esa indicación se hizo antes de la era de la reperfusión, es decir, antes de abrir la arteria de rutina.', literal: 'The study supporting the approval of metoprolol post-myocardial infarction to reduce cardiovascular mortality was conducted before the reperfusion era.' },
      { es: 'Tartrato: en ese estudio de 1395 pacientes, la muerte cardiovascular a 3 meses bajó 36 %.', literal: 'reduced 3-month cardiovascular mortality by 36%.' },
      { es: 'Tartrato: la vida media es de 3 a 4 horas y puede llegar a 7 a 9 en quien metaboliza poco por CYP2D6.', literal: 'The mean elimination half-life of metoprolol is 3 to 4 hours; in poor CYP2D6 metabolizers the half-life may be 7 to 9 hours.' },
    ],
  },
  m8: {
    cita: 'MERIT-HF Study Group. Effect of metoprolol CR/XL in chronic heart failure: Metoprolol CR/XL Randomised Intervention Trial in Congestive Heart Failure (MERIT-HF). Lancet. 1999;353(9169):2001-7. PMID: 10376614.',
    url: 'https://pubmed.ncbi.nlm.nih.gov/10376614/',
    solo_resumen: true,
    dice: [
      { es: 'MERIT-HF incluyó 3991 pacientes con falla cardíaca crónica, clases II a IV, y fracción de expulsión de 0,40 o menos (40 % o menos). Se publicó en 1999. Usó la formulación CR/XL; la ficha de la FDA (m6) la identifica como succinato.', literal: 'We enrolled 3991 patients with chronic heart failure in New York Heart Association (NYHA) functional class II-IV and with ejection fraction of 0.40 or less' },
      { es: 'MERIT-HF, con succinato: 145 muertes (7,2 % por paciente-año) contra 217 (11,0 %) con placebo. Riesgo relativo 0,66.', literal: '(145 [7.2%, per patient-year of follow-up]) vs 217 deaths [11.0%], relative risk 0.66 [95% CI 0.53-0.81]' },
      { es: 'MERIT-HF, con succinato: 79 muertes súbitas contra 132 con placebo.', literal: 'There were fewer sudden deaths in the metoprolol CR/XL group than in the placebo group (79 vs 132, 0.59 [0.45-0.78]; p=0.0002)' },
      { es: 'MERIT-HF: la meta fue 200 mg una vez al día y se subió la dosis durante 8 semanas.', literal: 'The target dose was 200 mg once daily and doses were up-titrated over 8 weeks.' },
      { es: 'MERIT-HF se detuvo antes de tiempo por recomendación del comité de seguridad. El seguimiento medio fue de 1 año.', literal: 'The study was stopped early on the recommendation of the independent safety committee. Mean follow-up time was 1 year.' },
    ],
  },
  m9: {
    cita: 'World Health Organization. Cardiovascular diseases (CVDs) [Internet]. Ginebra: WHO; 31 de julio de 2025.',
    url: 'https://www.who.int/news-room/fact-sheets/detail/cardiovascular-diseases-(cvds)',
    dice: [
      { es: 'En 2022 murieron cerca de 19,8 millones de personas por enfermedad cardiovascular en el mundo: el 32 % de todas las muertes.', literal: 'An estimated 19.8 million people died from CVDs in 2022, representing approximately 32% of all global deaths.' },
      { es: 'El 85 % de esas muertes fue por infarto y accidente cerebrovascular.', literal: 'Of these deaths, 85% were due to heart attack and stroke.' },
    ],
  },
  m10: {
    cita: 'Poole-Wilson PA, Swedberg K, Cleland JG, Di Lenarda A, Hanrath P, Komajda M, et al. Comparison of carvedilol and metoprolol on clinical outcomes in patients with chronic heart failure in the Carvedilol Or Metoprolol European Trial (COMET): randomised controlled trial. Lancet. 2003;362(9377):7-13. doi: 10.1016/S0140-6736(03)13800-7. PMID: 12853193.',
    url: 'https://pubmed.ncbi.nlm.nih.gov/12853193/',
    solo_resumen: true,
    dice: [
      { es: 'COMET comparó carvedilol con metoprolol tartrato, no con succinato. La meta del tartrato fue 50 mg dos veces al día.', literal: '1518 to metoprolol (metoprolol tartrate, target dose 50 mg twice daily).' },
      { es: 'COMET: murió el 34 % con carvedilol y el 40 % con metoprolol tartrato. No dice nada del succinato.', literal: 'The all-cause mortality was 34% (512 of 1511) for carvedilol and 40% (600 of 1518) for metoprolol (hazard ratio 0.83 [95% CI 0.74-0.93], p=0.0017).' },
    ],
  },
  m11: {
    cita: 'Køber L, Adamo M, Ruwald AC, Tomasoni D, Anderson LJ, Andersson C, et al. 2026 ESC Guidelines for the management of heart failure. Eur Heart J. 2026;47(38):5346-457. doi: 10.1093/eurheartj/ehag100. PMID: 42661420. Hay una corrección publicada (doi: 10.1093/eurheartj/ehag1025).',
    url: 'https://academic.oup.com/eurheartj/article/47/38/5346/8766302',
    dice: [
      { es: 'Guía europea 2026: se recomienda un betabloqueador en pacientes estables con falla cardíaca sintomática y fracción de expulsión reducida, para bajar hospitalizaciones y muertes. Recomendación de clase I, nivel A.', literal: 'A beta-blocker is recommended in stable patients with symptomatic HFrEF to reduce the risk of HFH and death.' },
      { es: 'Guía europea 2026: la fracción de expulsión reducida pasa a ser la menor de 50 %. MERIT-HF incluyó 40 % o menos.', literal: 'HFrEF: characterized by LVEF <50% and symptoms and/or signs of HF.' },
      { es: 'Guía europea 2026: bisoprolol, metoprolol succinato y carvedilol redujeron el riesgo de muerte. Nombra la sal succinato.', literal: 'Bisoprolol, sustained-release metoprolol (succinate), and carvedilol have been shown to reduce the risk of death in patients with HFrEF' },
      { es: 'Guía europea 2026: metoprolol succinato, inicio con 12,5 a 25 mg una vez al día y meta de 200 mg una vez al día.', literal: 'Metoprolol succinate (CR/XL) | 12.5–25 mg o.d. | 200 mg o.d.' },
      { es: 'Guía europea 2026: subir los fármacos al menos cada 1 a 2 semanas, según síntomas, signos vitales y laboratorio. El INVIMA indica cada dos semanas para el metoprolol.', literal: 'Uptitration of FMT at least every 1–2 weeks in patients with HF, guided by symptoms, vital signs, and laboratory findings' },
      { es: 'Guía europea 2026: también lista el nebivolol, que solo redujo el resultado combinado.', literal: 'only reduced the combined endpoint' },
      { es: 'Guía europea 2026: en el paciente hospitalizado y ya estabilizado, recomienda empezar y subir pronto el tratamiento antes del alta.', literal: 'rapid initiation and uptitration of FMT before discharge' },
      { es: 'Guía europea 2026: en EPOC se prefieren los cardioselectivos, entre ellos metoprolol succinato. En asma piden más cautela y dosis bajas.', literal: 'The use of cardioselective beta-blockers (bisoprolol, metoprolol succinate, or nebivolol) should be preferred.' },
    ],
  },
  m12: {
    cita: 'McEvoy JW, McCarthy CP, Bruno RM, Brouwers S, Canavan MD, Ceconi C, et al. 2024 ESC Guidelines for the management of elevated blood pressure and hypertension. Eur Heart J. 2024;45(38):3912-4018. doi: 10.1093/eurheartj/ehae178. PMID: 39210715.',
    url: 'https://academic.oup.com/eurheartj/article/45/38/3912/7741010',
    dice: [
      { es: 'Guía europea 2024: en hipertensión, los betabloqueadores se agregan sobre todo si hay angina, falla cardíaca, infarto previo o necesidad de controlar la frecuencia.', literal: 'Beta-blockers can be added preferentially in circumstances such as in the presence of angina or heart failure, after myocardial infarction, or for controlling heart rate' },
      { es: 'Guía europea 2024: los betabloqueadores previenen menos el accidente cerebrovascular que las otras clases y más personas los dejan por efectos adversos.', literal: 'beta-blockers are less effective than ACE inhibitors, ARBs, CCBs, or diuretics at preventing stroke, and have a higher discontinuation rate due to side effects.' },
      { es: 'Guía europea 2024: con dosis estándar, cualquiera de las cinco clases baja cerca de 9/5 mmHg la presión en el consultorio.', literal: 'can be expected to be approximately 9/5 mmHg with office BP' },
    ],
  },
  m13: {
    cita: 'Jones DW, Ferdinand KC, Taler SJ, Johnson HM, Shimbo D, Abdalla M, et al. 2025 AHA/ACC/AANP/AAPA/ABC/ACCP/ACPM/AGS/AMA/ASPC/NMA/PCNA/SGIM Guideline for the Prevention, Detection, Evaluation and Management of High Blood Pressure in Adults. Circulation. 2025;152(11):e114-e218. doi: 10.1161/CIR.0000000000001356. PMID: 40811497.',
    url: 'https://www.ahajournals.org/doi/10.1161/CIR.0000000000001356',
    dice: [
      { es: 'Guía de Estados Unidos 2025: los betabloqueadores no son de primera línea en hipertensión, salvo enfermedad coronaria o falla cardíaca.', literal: 'Beta blockers are not recommended as first-line agents unless the patient has CHD or HF.' },
      { es: 'Guía de Estados Unidos 2025, hipertensión: metoprolol succinato, 50 a 200 mg al día en 1 toma.', literal: 'Metoprolol succinate | 50-200 | 1' },
      { es: 'Guía de Estados Unidos 2025, hipertensión: metoprolol tartrato, 100 a 200 mg al día en 2 tomas.', literal: 'Metoprolol tartrate | 100-200 | 2' },
      { es: 'Guía de Estados Unidos 2025: en falla cardíaca con fracción reducida se usa uno de tres betabloqueadores probados: bisoprolol, carvedilol o metoprolol succinato.', literal: 'use 1 of the 3 BBs proven to reduce mortality and hospitalizations (bisoprolol, carvedilol, metoprolol succinate).' },
    ],
  },
  m14: {
    cita: 'Yndigegn T, Lindahl B, Mars K, Alfredsson J, Benatar J, Brandin L, et al. Beta-Blockers after Myocardial Infarction and Preserved Ejection Fraction (REDUCE-AMI). N Engl J Med. 2024;390(15):1372-81. doi: 10.1056/NEJMoa2401479. PMID: 38587241.',
    url: 'https://pubmed.ncbi.nlm.nih.gov/38587241/',
    solo_resumen: true,
    dice: [
      { es: 'REDUCE-AMI: 5020 pacientes con infarto y fracción de expulsión de 50 % o más. Se usó metoprolol o bisoprolol; el resumen no dice la sal.', literal: 'had a left ventricular ejection fraction of at least 50% to receive either long-term treatment with a beta-blocker (metoprolol or bisoprolol) or no beta-blocker treatment.' },
      { es: 'REDUCE-AMI: muerte o nuevo infarto en 7,9 % con betabloqueador y 8,3 % sin él. No hubo diferencia.', literal: '199 of 2508 patients (7.9%) in the beta-blocker group and in 208 of 2512 patients (8.3%) in the no-beta-blocker group (hazard ratio, 0.96; 95% confidence interval, 0.79 to 1.16; P = 0.64).' },
    ],
  },
  m15: {
    cita: 'Ibanez B, Latini R, Rossello X, Dominguez-Rodriguez A, Fernández-Vazquez F, Pelizzoni V, et al. Beta-Blockers after Myocardial Infarction without Reduced Ejection Fraction (REBOOT). N Engl J Med. 2025;393(19):1889-900. doi: 10.1056/NEJMoa2504735. PMID: 40888702.',
    url: 'https://pubmed.ncbi.nlm.nih.gov/40888702/',
    solo_resumen: true,
    dice: [
      { es: 'REBOOT: 8438 pacientes con infarto y fracción de expulsión mayor de 40 %. El betabloqueador no cambió muerte, reinfarto ni hospitalización por falla cardíaca.', literal: '(hazard ratio, 1.04; 95% confidence interval [CI], 0.89 to 1.22; P = 0.63).' },
    ],
  },
  m16: {
    cita: 'Munkhaugen J, Kristensen AMD, Halvorsen S, Holmager T, Olsen MH, Bakken A, et al. Beta-Blockers after Myocardial Infarction in Patients without Heart Failure (BETAMI-DANBLOCK). N Engl J Med. 2025;393(19):1901-11. doi: 10.1056/NEJMoa2505985. PMID: 40888716.',
    url: 'https://pubmed.ncbi.nlm.nih.gov/40888716/',
    solo_resumen: true,
    dice: [
      { es: 'BETAMI-DANBLOCK: 5574 pacientes con fracción de expulsión de 40 % o más. Hubo menos eventos con betabloqueador: 14,2 % contra 16,3 %.', literal: '394 patients (14.2%) in the beta-blocker group and in 454 patients (16.3%) in the no-beta-blocker group (hazard ratio, 0.85; 95% confidence interval [CI], 0.75 to 0.98; P = 0.03).' },
      { es: 'BETAMI-DANBLOCK: la muerte fue casi igual, 4,2 % contra 4,4 %. La diferencia estuvo en los infartos, 5,0 % contra 6,7 %.', literal: 'Death from any cause occurred in 4.2% of the patients in the beta-blocker group and in 4.4% of those in the no-beta-blocker group; myocardial infarction occurred in 5.0% and 6.7%, respectively' },
    ],
  },
  m17: {
    cita: 'Kristensen AMD, Rossello X, Atar D, Yndigegn T, Kimura T, Latini R, et al. Beta-Blockers after Myocardial Infarction with Normal Ejection Fraction. N Engl J Med. 2026;394(6):540-50. doi: 10.1056/NEJMoa2512686. PMID: 41211954.',
    url: 'https://pubmed.ncbi.nlm.nih.gov/41211954/',
    solo_resumen: true,
    dice: [
      { es: 'Metaanálisis de 5 ensayos, con 17.801 pacientes y fracción de expulsión de 50 % o más tras un infarto: 8,1 % de eventos con betabloqueador y 8,3 % sin él.', literal: '717 patients (8.1%) in the beta-blocker group and 748 patients (8.3%) in the no-beta-blocker group (hazard ratio, 0.97; 95% confidence interval [CI], 0.87 to 1.07; P = 0.54).' },
      { es: 'Conclusión: si la fracción es de 50 % o más y no hay otra razón para usarlo, el betabloqueador no redujo muerte, infarto ni falla cardíaca.', literal: 'beta-blocker therapy did not reduce the incidence of death from any cause, myocardial infarction, or heart failure in patients with an LVEF of at least 50% after myocardial infarction without other indications for beta-blockers.' },
    ],
  },
  m18: {
    cita: 'Rossello X, Prescott EIB, Kristensen AMD, Latini R, Fuster V, Fagerland MW, et al. β blockers after myocardial infarction with mildly reduced ejection fraction: an individual patient data meta-analysis of randomised controlled trials. Lancet. 2025;406(10508):1128-37. doi: 10.1016/S0140-6736(25)01592-2. PMID: 40897190.',
    url: 'https://pubmed.ncbi.nlm.nih.gov/40897190/',
    solo_resumen: true,
    dice: [
      { es: 'Tras un infarto con fracción de expulsión de 40 a 49 %, el betabloqueador sí redujo muerte, infarto o falla cardíaca: riesgo 25 % menor en 1885 pacientes sin historia ni signos de falla cardíaca.', literal: '(hazard ratio 0·75 [95% CI 0·58-0·97]; p=0·031).' },
      { es: 'Ningún ensayo por separado tenía suficientes pacientes para responder en ese grupo de 40 a 49 %. Por eso se juntaron los datos.', literal: 'none were individually powered to assess these effects in the subgroup of patients with mildly reduced LVEF.' },
      { es: 'Los autores dan por conocido el beneficio del betabloqueador después de un infarto con fracción reducida.', literal: 'the known benefits of these agents in patients with myocardial infarction with reduced LVEF' },
    ],
  },
  m19: {
    cita: 'Qaseem A, Cooney TG, Etxeandia-Ikobaltzeta I, Wilt TJ, Harrod CS, Tice JA, et al. Prevention of Episodic Migraine Headache Using Pharmacologic Treatments in Outpatient Settings: A Clinical Guideline From the American College of Physicians. Ann Intern Med. 2025;178(3):426-33. doi: 10.7326/ANNALS-24-01052. PMID: 39899861.',
    url: 'https://www.acpjournals.org/doi/10.7326/ANNALS-24-01052',
    dice: [
      { es: 'Guía de Estados Unidos 2025: para prevenir la migraña episódica se puede empezar con un betabloqueador, metoprolol o propranolol. No especifica la sal.', literal: 'A beta-adrenergic blocker, either metoprolol or propranolol' },
      { es: 'Esa recomendación en migraña es condicional y la evidencia es de baja certeza.', literal: 'All 3 ACP recommendations have conditional strength and low-certainty evidence.' },
    ],
  },
  m20: {
    cita: 'Lopez-Lopez JP, Cohen DD, Alarcon-Ariza N, Mogollon-Zehr M, Ney-Salazar D, Chacon-Manosalva MA, et al. Ethnic Differences in the Prevalence of Hypertension in Colombia: Association With Education Level. Am J Hypertens. 2022;35(7):610-8. doi: 10.1093/ajh/hpac051. PMID: 35437579.',
    url: 'https://pubmed.ncbi.nlm.nih.gov/35437579/',
    solo_resumen: true,
    dice: [
      { es: 'En un estudio de 3745 adultos en Colombia, el 39,2 % tenía hipertensión. Es una cohorte, no una encuesta nacional.', literal: 'The overall prevalence of hypertension was 39.2% and was higher in Afro-descendants (46.3%) than in Mestizos (37.6%) and Whites (41.5%)' },
    ],
  },
};
