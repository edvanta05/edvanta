/**
 * Expediente de fuentes del curso de lidocaína en parche al 5 % para
 * visitadores médicos. Solo fuentes: aquí no hay clases.
 *
 * Cada `literal` se copió de la fuente abierta el 31 de diciembre de 2026.
 * `solo_resumen: true` = solo se leyó el resumen de PubMed; no apoya nada más
 * que lo que el resumen dice.
 *
 * Cómo leerlo:
 * - Lo aprobado en Colombia sale de l2 (diciembre de 2017): «Tratamiento del
 *   dolor neuropático localizado», sin límite de intensidad. l1 (mayo de 2017)
 *   proponía «de leve a moderado» y quedó superada por l2: no se usa sola.
 *   El Acta No. 06 de 2018 SEMNNIMB, numeral 3.4.2, solo corrigió el número de
 *   versión del inserto. No se halló acta posterior sobre este parche.
 * - Las actas NO dicen edad, horas ni número de parches. Eso sale de l3 (España),
 *   l4 (Reino Unido) y l5 (Estados Unidos), que NO son lo aprobado en Colombia.
 * - La ficha del producto que se visita, según docs/cursos-de-producto/DISENO.md,
 *   retira el parche a las 8 horas como máximo: no coincide con las 12 horas de
 *   l3, l4 y l5. Por eso las clases dan ese dato con su país y mandan al inserto.
 * - Las actas son conceptos sobre un producto de otro titular; no reemplazan el
 *   registro sanitario ni el inserto vigente del producto que se visita.
 * - l6 y l8 no coinciden en la línea de tratamiento; l7 y l10 son los límites de
 *   la evidencia. Van juntos.
 */
export const FUENTES = {
  l1: {
    cita: 'Instituto Nacional de Vigilancia de Medicamentos y Alimentos, Comisión Revisora, Sala Especializada de Medicamentos y Productos Biológicos. Acta No. 12 de 2017 SEMPB, sesión del 15 al 18 de mayo de 2017, numeral 3.3.3, lidocaína en parche. Bogotá: INVIMA; 2017.',
    url: 'https://www.invima.gov.co/biblioteca/download/124579',
    dice: [
      { es: 'En mayo de 2017 el INVIMA recomendó primero una indicación más estrecha: dolor neuropático localizado de leve a moderado. Este concepto cambió en diciembre de 2017.', literal: 'recomienda aprobar la indicación para el producto de la referencia, únicamente así: Nuevas indicaciones: Tratamiento del dolor neuropático localizado de leve a moderado.' },
    ],
  },
  l2: {
    cita: 'Instituto Nacional de Vigilancia de Medicamentos y Alimentos, Comisión Revisora, Sala Especializada de Moléculas Nuevas, Nuevas Indicaciones y Medicamentos Biológicos. Acta No. 05 de 2017 SEMNNIMB, primera parte, sesión del 11 al 14 de diciembre de 2017, numeral 3.1.2.12, lidocaína en parche. Bogotá: INVIMA; 2017.',
    url: 'https://www.invima.gov.co/biblioteca/download/123429',
    dice: [
      { es: 'Indicación recomendada por el INVIMA en diciembre de 2017: tratamiento del dolor neuropático localizado, sin límite de intensidad.', literal: 'Tratamiento del dolor neuropático localizado.' },
      { es: 'El INVIMA aceptó los argumentos del solicitante y recomendó aprobar la indicación.', literal: 'acepta los argumentos del interesado y recomienda aprobar el producto de la referencia, con la siguiente información:' },
      { es: 'La indicación que ya figuraba en Colombia: dolor neuropático asociado con un herpes zóster previo, es decir, neuralgia posherpética.', literal: 'Indicaciones: Tratamiento del dolor neuropático asociado con infección previa de herpes zoster (neuralgia post-herpética).' },
      { es: 'Cada parche contiene 0,7 g (700 mg) de lidocaína.', literal: 'Composición: Cada parche contiene 0.7g de Lidocaina' },
      { es: 'Contraindicado en Colombia si hay hipersensibilidad a la lidocaína o a cualquier excipiente.', literal: 'Contraindicaciones: Hipersensibilidad al ingrediente activo o a cualquiera de los excipientes.' },
      { es: 'También está contraindicado si hay hipersensibilidad a otros anestésicos locales de tipo amida: bupivacaína, etidocaína, mepivacaína o prilocaína.', literal: 'El parche está también contraindicado en pacientes con hipersensibilidad conocida a otros anestésicos locales del tipo de las amidas por ejemplo bupivacaína, etidocaína, mepivacaína y prilocaína.' },
      { es: 'No se aplica sobre piel inflamada o lesionada: herpes zóster activo, dermatitis atópica o heridas.', literal: 'No se debe aplicar el parche a la piel inflamada o con lesión, como por ejemplo en lesiones de herpes zóster activo, dermatitis atópica o en heridas.' },
      { es: 'No se aplica en mucosas y se evita el contacto con los ojos.', literal: 'parche no se debe aplicar a las membranas mucosas. Se deberá evitar el contacto del parche con los ojos.' },
      { es: 'Contiene propilenglicol, que puede irritar la piel.', literal: 'El parche contiene propilenglicol que puede producir irritación cutánea.' },
      { es: 'Contiene parabenos, que pueden causar reacciones alérgicas, a veces tardías.', literal: 'También contiene metilparahidroxibenzoato y propilparahidroxibenzoato que pueden producir reacciones alérgicas (posiblemente tardías).' },
      { es: 'Precaución en insuficiencia cardiaca, renal o hepática grave.', literal: 'Se debe utilizar con precaución el parche en pacientes con insuficiencia cardiaca grave, insuficiencia renal grave o insuficiencia hepática grave' },
    ],
  },
  l3: {
    cita: 'Agencia Española de Medicamentos y Productos Sanitarios, CIMA. Ficha técnica de lidocaína 700 mg apósito adhesivo medicamentoso, registro 71848. Madrid: AEMPS; revisión de mayo de 2018 [consultado el 31 de diciembre de 2026].',
    url: 'https://cima.aemps.es/cima/dochtml/ft/71848/FT_71848.html',
    dice: [
      { es: 'Ficha española, distinta de Colombia: solo indicado para la neuralgia posherpética en adultos.', literal: 'está indicado para el alivio sintomático del dolor neuropático asociado a infección previa por herpes zóster (neuralgia posherpética, NPH) en adultos.' },
      { es: 'Ficha española: se cubre la zona dolorosa una vez al día, hasta 12 horas dentro de un periodo de 24 horas.', literal: 'El área dolorosa debe cubrirse con el apósito una vez al día hasta 12 horas dentro de un periodo de 24 horas.' },
      { es: 'Ficha española: no más de tres parches al mismo tiempo.', literal: 'En total, no deben usarse más de tres apósitos al mismo tiempo.' },
      { es: 'Ficha española: cada parche se lleva 12 horas como máximo y después se descansa al menos 12 horas.', literal: 'Cada apósito debe llevarse durante un tiempo no superior a 12 horas. El intervalo posterior sin apósito debe ser de al menos 12 horas.' },
      { es: 'Ficha española: no hay datos de seguridad ni eficacia en menores de 18 años.', literal: 'en niños menores de 18 años. No hay datos disponibles.' },
      { es: 'Ficha española: la respuesta se reevalúa después de 2 a 4 semanas.', literal: 'El resultado del tratamiento debe reevaluarse después de 2-4 semanas.' },
      { es: 'Ficha española: si después de ese periodo no hay respuesta, el tratamiento debe suspenderse.', literal: 'el tratamiento debe suspenderse, porque los riesgos potenciales pueden superar a los beneficios en este contexto' },
      { es: 'Ficha española: el parche se puede cortar con tijeras antes de retirar la lámina protectora.', literal: 'los apósitos pueden cortarse en tamaños más pequeños, con tijeras, antes de retirar la lámina de liberación.' },
      { es: 'Ficha española: va sobre piel intacta, seca y no irritada, cuando el herpes ya curó.', literal: 'El apósito debe ponerse en la piel intacta, seca y no irritada (después de la curación del herpes).' },
      { es: 'Ficha española: el vello de la zona se corta con tijeras, no se afeita.', literal: 'Deben cortarse con unas tijeras (no afeitarse) los pelos que haya en el área afectada.' },
      { es: 'Ficha española: se puede usar de día o de noche.', literal: 'El apósito puede ponerse durante el día o durante la noche.' },
      { es: 'Ficha española: sin ajuste de dosis en insuficiencia renal leve o moderada.', literal: 'En pacientes con insuficiencia renal leve o moderada no se precisa un ajuste de la dosis.' },
      { es: 'Ficha española: precaución con antiarrítmicos de clase I y con otros anestésicos locales, porque sus efectos se pueden sumar.', literal: 'el apósito debe usarse con precaución en los pacientes que reciben medicamentos antiarrítmicos de clase I (p. ej., tocainida, mexiletina) y otros anestésicos locales, porque no puede descartarse el riesgo de efectos sistémicos aditivos.' },
      { es: 'Ficha española: no se usa en el embarazo, salvo que sea claramente necesario.', literal: 'no debería utilizarse durante el embarazo excepto si fuese claramente necesario.' },
      { es: 'Ficha española: alrededor del 16 % de los pacientes puede tener reacciones adversas, casi siempre en la zona de aplicación.', literal: 'Se puede esperar que aproximadamente el 16% de los pacientes experimenten reacciones adversas. Se trata de reacciones localizadas debidas a la naturaleza del medicamento.' },
      { es: 'Ficha española: señales de demasiada lidocaína en la sangre: mareo, vómito, somnolencia, convulsiones, latido lento, arritmia y choque.', literal: 'mareos, vómitos, somnolencia, convulsiones, midriasis, bradicardia, arritmia y shock' },
      { es: 'Ficha española: muy rara vez, reacción anafiláctica, es decir, alergia grave.', literal: 'Reacción anafiláctica, hipersensibilidad' },
      { es: 'Ficha española: solo se usan los parches necesarios.', literal: 'Sólo debe usarse el número de apósitos que sean necesarios para un tratamiento eficaz.' },
      { es: 'Ficha española: no hay estudios del parche en la lactancia.', literal: 'no hay estudios acerca del apósito adhesivo en mujeres en la lactancia' },
      { es: 'Ficha española: la sobredosis es poco probable, pero el riesgo sube con más parches, más horas o piel lesionada.', literal: 'La sobredosis con el apósito es poco probable, pero no puede descartarse que un uso inadecuado, como el uso de un número mayor de apósitos al mismo tiempo, con un periodo de aplicación prolongado, o el uso del apósito en piel con lesiones pueda conducir a concentraciones plasmáticas más elevadas de lo normal.' },
    ],
  },
  l4: {
    cita: 'Electronic Medicines Compendium. Lidocaine 700 mg medicated plaster: summary of product characteristics. Leatherhead: Datapharm; revisión del 18 de agosto de 2026 [consultado el 31 de diciembre de 2026].',
    url: 'https://www.medicines.org.uk/emc/product/2469/smpc',
    dice: [
      { es: 'Ficha del Reino Unido de 2026: indicado para el dolor neuropático periférico localizado en adultos, incluida la neuralgia posherpética.', literal: 'indicated for the treatment of localised peripheral neuropathic pain in adults including the symptomatic relief of neuropathic pain associated with previous herpes zoster infection (post-herpetic neuralgia, PHN) in adults.' },
      { es: 'Ficha del Reino Unido: no más de tres parches al mismo tiempo.', literal: 'In total, not more than three plasters should be used at the same time.' },
      { es: 'Ficha del Reino Unido: 12 horas de uso como máximo y al menos 12 horas de descanso.', literal: 'Each plaster must be worn no longer than 12 hours. The subsequent plaster-free interval must be at least 12 hours.' },
      { es: 'Ficha del Reino Unido: tampoco hay datos en menores de 18 años.', literal: 'in children below 18 years has not been established. No data are available.' },
      { es: 'El parche actúa de dos formas: la lidocaína que difunde a la piel y el hidrogel que protege la zona hipersensible.', literal: 'has a dual mode of action: the pharmacological action of lidocaine diffusion and the mechanical action of the hydrogel plaster that protects the hypersensitive area.' },
      { es: 'Con 3 parches durante 12 horas llega a la sangre cerca del 3 ± 2 % de la dosis aplicada.', literal: '(3 plasters applied simultaneously for 12 h) about 3 ± 2% of the total applied lidocaine dose is systemically available' },
      { es: 'Con 3 parches, 12 horas al día y hasta por un año, la concentración máxima media fue de 45 ng/ml.', literal: 'a mean maximum concentration for lidocaine of 45 ng/ml after application of 3 plasters simultaneously 12 h per day after repeated application for up to one year.' },
      { es: 'Un metabolito de la lidocaína, la 2,6-xilidina, fue genotóxico y carcinógeno en ratas; no se conoce su importancia en las personas.', literal: 'One of the lidocaine metabolites, 2,6 xylidine, has been shown to be genotoxic and carcinogenic in rats' },
      { es: 'Por eso el uso prolongado solo se justifica si el paciente obtiene beneficio.', literal: 'is only justified if there is a therapeutic benefit for the patient' },
      { es: 'La propia ficha reconoce que, en dolor crónico después de cirugía, el parche no se diferenció del placebo a las 12 semanas en 359 pacientes.', literal: 'In another 12-week, double-blind placebo-controlled study including 359 patients suffering from chronic post-surgical neuropathic pain Lidocaine Grünenthal 700 mg medicated plaster failed to separate from placebo.' },
    ],
  },
  l5: {
    cita: 'National Library of Medicine, DailyMed. Lidocaine patch 5%: prescribing information. Bethesda: NLM; revisión de diciembre de 2022 [consultado el 31 de diciembre de 2026].',
    url: 'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=db0092f5-02a0-4076-ac32-969f075a6ab1',
    dice: [
      { es: 'Etiqueta de Estados Unidos: solo indicado para el dolor de la neuralgia posherpética, y solo sobre piel intacta.', literal: 'is indicated for relief of pain associated with post-herpetic neuralgia. It should be applied only to intact skin.' },
      { es: 'Etiqueta de Estados Unidos: máximo 3 parches, una sola vez, hasta 12 horas dentro de un periodo de 24 horas.', literal: 'Apply the prescribed number of patches (maximum of 3), only once for up to 12 hours within a 24 hour period.' },
      { es: 'Etiqueta de Estados Unidos: no se ha establecido la seguridad ni la eficacia en pacientes pediátricos.', literal: 'Safety and effectiveness in pediatric patients have not been established.' },
      { es: 'La lidocaína que entra en la piel intacta alivia el dolor, pero no alcanza para dejar la zona dormida del todo.', literal: 'is sufficient to produce an analgesic effect, but less than the amount necessary to produce a complete sensory block.' },
      { es: 'Tres parches cubren 420 cm². Una hoja carta mide cerca de 600.', literal: 'three […] patches were applied over an area of 420 cm 2 of intact skin' },
      { es: 'Señales de demasiada lidocaína en la sangre, según la etiqueta de Estados Unidos: mareo, somnolencia, zumbido en los oídos y visión borrosa o doble.', literal: 'dizziness, drowsiness, tinnitus, blurred or double vision' },
      { es: 'También puede haber convulsiones y pérdida del conocimiento.', literal: 'convulsions, unconsciousness, respiratory depression and arrest' },
      { es: 'La alergia grave es rara, pero puede ocurrir: hinchazón, ronchas y dificultad para respirar.', literal: 'Allergic and anaphylactoid reactions associated with lidocaine, although rare, can occur.' },
      { es: 'Las personas de bajo peso pueden tener más lidocaína en la sangre.', literal: 'smaller patients, or impaired elimination may all contribute to increasing the blood concentration of lidocaine' },
      { es: 'Después de tocar el parche se lavan las manos, y no se toca el ojo.', literal: 'Hands should be washed after the handling' },
      { es: 'Un parche usado todavía conserva al menos el 95 % de la lidocaína: 665 mg.', literal: 'At least 95% (665 mg) of lidocaine will remain in a used patch.' },
      { es: 'Un niño o una mascota puede sufrir efectos graves si mastica o traga un parche, nuevo o usado.', literal: 'The potential exists for a small child or a pet to suffer serious adverse effects from chewing or ingesting a new or used' },
      { es: 'La concentración máxima media en sangre fue de 0,13 mcg/ml, cerca de una décima parte de la que se usa para tratar arritmias.', literal: 'Mean peak blood concentration of lidocaine is about 0.13 mcg/mL (about 1/10 of the therapeutic concentration required to treat cardiac arrhythmias).' },
      { es: 'La toxicidad se puede esperar por encima de 5 mcg/ml en sangre.', literal: 'Lidocaine toxicity could be expected at lidocaine blood concentrations above 5 mcg/mL.' },
      { es: 'La lidocaína que se absorbe depende de las horas de uso y del tamaño de la zona cubierta.', literal: 'is directly related to both the duration of application and the surface area over which it is applied.' },
      { es: 'No se recomienda poner calor sobre el parche, como almohadillas o mantas eléctricas: puede subir la lidocaína en sangre.', literal: 'is not recommended as this has not been evaluated and may increase plasma lidocaine levels.' },
      { es: 'Se han informado casos de metahemoglobinemia con el uso de anestésicos locales.', literal: 'Cases of methemoglobinemia have been reported in association with local anesthetic use.' },
      { es: 'El riesgo de metahemoglobinemia es mayor con la deficiencia de G-6PD y con problemas del corazón o del pulmón.', literal: 'patients with glucose-6-phosphate dehydrogenase deficiency, congenital or idiopathic methemoglobinemia, cardiac or pulmonary compromise' },
      { es: 'También sube si se combina con otros medicamentos que la causan, como dapsona, sulfas, fenobarbital o acetaminofén.', literal: 'Patients who are administered local anesthetics are at increased risk of developing methemoglobinemia when concurrently exposed to the following drugs […] dapsone, nitrofurantoin, para-aminosalicylic acid, sulfonamides […] Phenobarbital, phenytoin, sodium valproate […] acetaminophen, metoclopramide' },
      { es: 'La piel pálida, gris o azul, con dolor de cabeza, corazón acelerado o falta de aire, pide atención inmediata.', literal: 'pale, gray, or blue colored skin (cyanosis); headache; rapid heart rate; shortness of breath; lightheadedness; or fatigue' },
      { es: 'En un paciente debilitado o que elimina mal el medicamento se recomienda tratar zonas más pequeñas.', literal: 'Smaller areas of treatment are recommended in a debilitated patient, or a patient with impaired elimination.' },
      { es: 'Si arde o irrita, se retira y no se vuelve a poner hasta que la irritación ceda.', literal: 'remove the patch(es) and do not reapply until the irritation subsides.' },
      { es: 'Puede despegarse si se moja: se evita en el baño, la ducha o la piscina.', literal: 'may not stick if it gets wet. Avoid contact with water, such as bathing, swimming or showering.' },
      { es: 'Al desecharlo, se dobla el parche con el adhesivo hacia adentro y se deja fuera del alcance de niños y mascotas.', literal: 'Fold used patches so that the adhesive side sticks to itself and safely discard used patches or pieces of cut patches where children and pets cannot get to them.' },
    ],
  },
  l6: {
    cita: 'Soliman N, Moisset X, Ferraro MC, de Andrade DC, Baron R, Belton J, et al. Pharmacotherapy and non-invasive neuromodulation for neuropathic pain: a systematic review and meta-analysis. Lancet Neurol. 2025;24(5):413-28. doi: 10.1016/S1474-4422(25)00068-7. Corrección en: Lancet Neurol. 2026;25(1):e1.',
    url: 'https://iris.uniroma1.it/bitstream/11573/1766852/1/Soliman_Pharmacoterapy_2025.pdf',
    dice: [
      { es: 'Guía internacional NeuPSIG de 2025: el parche de lidocaína al 5 % es segunda línea en dolor neuropático periférico localizado, con recomendación débil.', literal: 'a weak recommendation for capsaicin 8% patches, capsaicin cream, and lidocaine 5% plasters as second-line recommendation' },
      { es: 'Hay que tratar a unas 14,5 personas para que una más responda (intervalo de 7,8 a 108,2). La certeza de la evidencia es muy baja.', literal: 'lidocaine 5% plasters NNT=14·5 (7·8–108·2), NNH=178·0 (23·9–∞; very low certainty of evidence).' },
      { es: 'Respondieron 62 de 249 personas con lidocaína y 33 de 238 con placebo.', literal: 'Lidocaine 5% plasters 62/249 33/238 487 14·5 (7·8–108·2)' },
      { es: 'Ese cálculo sale de solo tres estudios.', literal: 'For lidocaine 5% plasters, the combined NNT (three studies) was 14·5 (7·8 to 108·2)' },
      { es: 'La primera línea sigue siendo oral: antidepresivos tricíclicos, gabapentinoides e inhibidores de la recaptación de serotonina y noradrenalina.', literal: 'a strong recommendation for use of TCAs, α2δ-ligands, and SNRIs as first-line treatments' },
      { es: 'Puede ser primera línea en pacientes vulnerables: mayores, con varias enfermedades o con muchos medicamentos.', literal: 'appropriate as first line treatment in vulnerable patients (eg, older adults or people with multiple diseases, or in cases of polypharmacy).' },
      { es: 'La guía no recomienda los tricíclicos en adultos mayores, por sus efectos sedantes y anticolinérgicos y el riesgo de caídas.', literal: 'TCAs are not recommended in older adults because of their anticholinergic and sedative side effects' },
      { es: 'Los tratamientos tópicos tienen poca eficacia, pero alta seguridad y tolerabilidad.', literal: 'although of low effectiveness, have high safety and tolerability.' },
      { es: 'Dosis que recoge la guía: de 1 a 3 parches en la zona dolorosa, hasta 12 horas al día.', literal: '1–3 plasters to the painful area for up to 12 h per day' },
      { es: 'La recomendación solo vale para adultos: ningún estudio evaluó niños.', literal: 'none of the studies assessed paediatric neuropathic pain, these guidelines only apply to adults.' },
      { es: 'Para comparar, con los antidepresivos tricíclicos se trata a unas 4,6 personas por cada una que responde de más, pero cerca de una de cada 17 los deja por efectos adversos.', literal: 'tricyclic antidepressants (TCAs) NNT=4·6 (95% CI 3·2–7·7), NNH=17·1 (11·4–33·6; moderate certainty of evidence)' },
      { es: 'Con gabapentina y pregabalina se trata a unas 8,9 personas por cada una que responde de más; cerca de una de cada 26 las deja por efectos adversos.', literal: 'α2δ-ligands NNT=8·9 (7·4–11·10), NNH=26·2 (20·4–36·5; moderate certainty of evidence)' },
    ],
  },
  l7: {
    cita: 'Derry S, Wiffen PJ, Moore RA, Quinlan J. Topical lidocaine for neuropathic pain in adults. Cochrane Database Syst Rev. 2014;2014(7):CD010958. doi: 10.1002/14651858.CD010958.pub2.',
    url: 'https://pubmed.ncbi.nlm.nih.gov/25058164/',
    solo_resumen: true,
    dice: [
      { es: 'Cochrane, en 2014, no halló evidencia de buena calidad que apoye la lidocaína tópica en dolor neuropático, aunque los estudios sueltos indicaban alivio.', literal: 'This review found no evidence from good quality randomised controlled studies to support the use of topical lidocaine to treat neuropathic pain, although individual studies indicated that it was effective for relief of pain.' },
      { es: 'Reunió 12 estudios con 508 participantes.', literal: 'We included 12 studies (508 participants) in comparisons with placebo or an active control.' },
      { es: 'Juntó cuatro presentaciones de lidocaína: parche, crema, gel y aerosol.', literal: 'Four different formulations were used: 5% medicated patch, 5% cream, 5% gel, and 8% spray.' },
      { es: 'Todos los estudios tenían riesgo alto de sesgo.', literal: 'We judged all of the studies at high risk of bias because of small size or incomplete outcome assessment, or both.' },
    ],
  },
  l8: {
    cita: 'Moisset X, Bouhassira D, Avez Couturier J, Alchaar H, Conradi S, Delmotte MH, et al. Pharmacological and non-pharmacological treatments for neuropathic pain: systematic review and French recommendations. Rev Neurol (Paris). 2020;176(5):325-52. doi: 10.1016/j.neurol.2020.01.361.',
    url: 'https://pubmed.ncbi.nlm.nih.gov/32276788/',
    solo_resumen: true,
    dice: [
      { es: 'La guía francesa de 2020 no coincide con la internacional: pone la lidocaína tópica en primera línea para el dolor neuropático periférico.', literal: 'a first-line treatment for SNRIs (duloxetine and venlafaxine), gabapentin and tricyclic antidepressants and, for topical lidocaine and transcutaneous electrical nerve stimulation specifically for peripheral neuropathic pain' },
      { es: 'Esa guía solo revisó estudios publicados antes de enero de 2018.', literal: 'based on studies published in peer-reviewed journals before January 2018.' },
    ],
  },
  l9: {
    cita: 'American Diabetes Association Professional Practice Committee for Diabetes. 12. Retinopathy, neuropathy, and foot care: Standards of Care in Diabetes-2027. Diabetes Care. 2027;50(Suppl 1):S296-310. doi: 10.2337/dc27-S012.',
    url: 'https://diabetesjournals.org/care/article/50/Supplement_1/S296/173024/12-Retinopathy-Neuropathy-and-Foot-Care-Standards',
    dice: [
      { es: 'Guía de la ADA de 2027: los datos que apoyan el parche en neuropatía diabética son limitados y no sirve cuando el dolor es extenso.', literal: 'Lidocaine patches have limited data supporting their use in DPN and are not effective in more widespread distribution of pain' },
      { es: 'La ADA admite que puede servir en el dolor neuropático nocturno de los pies.', literal: 'although they may be of use in individuals with nocturnal neuropathic foot pain.' },
      { es: 'Primera línea de la ADA en neuropatía diabética dolorosa: gabapentinoides, duloxetina y tricíclicos, no el parche.', literal: 'Gabapentinoids (gabapentin and pregabalin), serotonin-norepinephrine reuptake inhibitors (duloxetine), and tricyclic antidepressants are recommended as first-line pharmacologic treatments for neuropathic pain in diabetes.' },
    ],
  },
  l10: {
    cita: 'Palladini M, Boesl I, Koenig S, Buchheister B, Attal N. Lidocaine medicated plaster, an additional potential treatment option for localized post-surgical neuropathic pain: efficacy and safety results of a randomized, placebo-controlled trial. Curr Med Res Opin. 2019;35(5):757-66. doi: 10.1080/03007995.2019.1565709.',
    url: 'https://pubmed.ncbi.nlm.nih.gov/30614286/',
    solo_resumen: true,
    dice: [
      { es: 'En dolor neuropático después de cirugía, el parche bajó el dolor 1,70 puntos y el placebo 1,47: la diferencia de 0,23 no fue significativa.', literal: '(-1.70 [0.16], [-2.03, -1.38]) was numerically higher than with placebo (-1.47 [0.16], [-1.78, -1.15]) but the difference was not statistically significant (-0.23 [0.23], [-0.69, 0.22]).' },
      { es: 'Fue un estudio de 363 pacientes, con 12 semanas de tratamiento doble ciego.', literal: 'were randomized (1:1) to lidocaine plaster or placebo for a 12 week double-blind treatment period.' },
    ],
  },
  l11: {
    cita: 'Baron R, Mayoral V, Leijon G, Binder A, Steigerwald I, Serpell M. 5% lidocaine medicated plaster versus pregabalin in post-herpetic neuralgia and diabetic polyneuropathy: an open-label, non-inferiority two-stage RCT study. Curr Med Res Opin. 2009;25(7):1663-76. doi: 10.1185/03007990903047880.',
    url: 'https://pubmed.ncbi.nlm.nih.gov/19485723/',
    solo_resumen: true,
    dice: [
      { es: 'Frente a pregabalina, respondió el 66,4 % con el parche y el 61,5 % con pregabalina a las 4 semanas.', literal: 'Overall, 66.4% of patients treated with the 5% lidocaine medicated plaster and 61.5% receiving pregabalin were considered responders' },
      { es: 'El límite: fue un estudio abierto, de no inferioridad. Todos sabían qué tratamiento recibían.', literal: 'This was a two-stage adaptive, randomized, open-label, multicentre, non-inferiority study.' },
      { es: 'En neuralgia posherpética respondió el 62,2 % con el parche y el 46,5 % con pregabalina.', literal: 'In PHN more patients responded to 5% lidocaine medicated plaster treatment than to pregabalin (PPS: 62.2% vs. 46.5%)' },
      { es: 'En neuropatía diabética dolorosa la respuesta fue parecida: 66,7 % y 69,1 %.', literal: 'while response was comparable for patients with painful DPN (PPS: 66.7% vs 69.1%).' },
      { es: 'Tuvo efectos adversos el 18,7 % con el parche y el 46,4 % con pregabalina; relacionados con el medicamento, 5,8 % y 41,2 %.', literal: 'experienced AEs (safety set, SAF: 18.7% vs. 46.4%), DRAEs (5.8% vs. 41.2%)' },
    ],
  },
  l12: {
    cita: 'Binder A, Bruxelle J, Rogers P, Hans G, Bösl I, Baron R. Topical 5% lidocaine (lignocaine) medicated plaster treatment for post-herpetic neuralgia: results of a double-blind, placebo-controlled, multinational efficacy and safety trial. Clin Drug Investig. 2009;29(6):393-408. doi: 10.2165/00044011-200929060-00003.',
    url: 'https://pubmed.ncbi.nlm.nih.gov/19432499/',
    solo_resumen: true,
    dice: [
      { es: 'En la fase inicial abierta, el 51,7 % de 265 pacientes con neuralgia posherpética logró al menos un alivio moderado.', literal: 'Of the 265 patients entering the run-in phase, 51.7% achieved at least moderate pain relief.' },
      { es: 'En el análisis principal de la fase doble ciega, el parche no superó al placebo de forma significativa: 13,5 días frente a 9 hasta perder el alivio.', literal: 'median times-to-exit were 13.5 (range 2-14) and 9.0 (range 1-14) days for lidocaine and placebo plaster groups, respectively (p = 0.151).' },
      { es: 'La diferencia sí fue significativa en los 34 pacientes que cumplieron todo el protocolo: 14 días frente a 6.', literal: 'For per-protocol patients (n = 34), median time-to-exit was 14.0 (range 3-14) and 6.0 (range 1-14) days for lidocaine and placebo plaster groups, respectively (p = 0.0398).' },
    ],
  },
  l13: {
    cita: 'Wang A, Li H, Xie Z, Li L, Jiang X, Guo Q, et al. Randomized, placebo-controlled, multicenter clinical study on the efficacy and safety of lidocaine patches in Chinese patients with postherpetic neuralgia. Dermatol Ther (Heidelb). 2023;13(7):1477-87. doi: 10.1007/s13555-023-00938-8.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10307735/',
    dice: [
      { es: 'En 240 pacientes con neuralgia posherpética, el dolor bajó 14,01 puntos de 100 con el parche y 9,36 con placebo a la semana 4.', literal: 'the mean (SD) decreases of VAS value compared to the baseline were 14.01 (14.35) in the treatment group and 9.36 (12.03) in the placebo group (p = 0.0088)' },
      { es: 'Bajó su dolor al menos un 30 % el 34,17 % con el parche y el 15,83 % con placebo.', literal: 'Thirty percent decrease of VAS value was achieved by more patients receiving lidocaine patches at week 4 versus placebo (34.17% versus 15.83%, p = 0.0009)' },
      { es: 'Los efectos adversos fueron parecidos: 33,33 % con el parche y 37,29 % con placebo.', literal: '[adverse event (AE) incidence rate: 33.33% versus 37.29%, p = 0.5857]' },
      { es: 'Incluyó adultos de 18 a 80 años con dolor moderado a intenso por más de 3 meses.', literal: 'Patients included adults aged 18 (included)—80 (included) years with moderate to severe neuropathic pain' },
      { es: 'El límite: solo duró 4 semanas.', literal: 'Patients were randomized to receive lidocaine patches or placebo every day for 4 weeks.' },
      { es: 'Las reacciones en la zona de aplicación fueron parecidas: 8,55 % con el parche y 6,78 % con placebo.', literal: 'reaction at the administration area (8.55% versus 6.78%)' },
    ],
  },
  l14: {
    cita: 'Tang F, Zhao F. Postherpetic neuralgia: mechanisms, risk factors, and stratified management-a narrative review. CNS Neurosci Ther. 2026;32(7):e71002. doi: 10.1002/cns.71002.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC13317692/',
    dice: [
      { es: 'La neuralgia posherpética es la complicación más frecuente del herpes zóster y dura al menos 90 días desde que aparece la erupción.', literal: 'is a dermatomal pain syndrome that persists for at least 90 days after rash onset' },
      { es: 'Aparece en el 5 % a más del 30 % de las personas con herpes zóster, y aumenta con la edad.', literal: '5% to more than 30% develop PHN, with incidence increasing with advancing age' },
      { es: 'Los factores de riesgo principales son mayor edad, dolor agudo intenso, erupción extensa, defensas bajas, otras enfermedades y tratamiento tardío.', literal: 'Major risk factors include older age, severe acute pain, extensive rash, craniofacial/thoracic involvement, immunocompromise, comorbidities, and treatment delay.' },
      { es: 'En la sensibilización periférica cambian los canales de sodio y potasio, y las fibras C quedan hiperexcitables.', literal: 'Peripheral sensitization is characterized by abnormal sodium and potassium channel expression, which induces C‐fiber hyperexcitability and manifests as thermal and chemical hypersensitivity' },
      { es: 'En la sensibilización central aumenta la excitabilidad de las neuronas del asta dorsal de la médula.', literal: 'enhancing dorsal horn neuron excitability' },
      { es: 'Esta revisión prefiere el parche de lidocaína al 5 % para el dolor focal y los medicamentos orales para el dolor difuso.', literal: 'Focal pain is treated with topical agents, including a 5% lidocaine patch (preferred) or an 8% capsaicin patch (alternative), whereas diffuse pain is treated with systemic agents' },
      { es: 'El límite: es una revisión narrativa y sus autores dicen que el esquema aún necesita validación en la práctica.', literal: 'it still requires validation in clinical practice and further refinement' },
    ],
  },
  l15: {
    cita: 'Voute M, Morel V, Pickering G. Topical lidocaine for chronic pain treatment. Drug Des Devel Ther. 2021;15:4091-103. doi: 10.2147/DDDT.S328228.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8487862/',
    dice: [
      { es: 'La lidocaína bloquea canales de sodio, sobre todo Nav 1.7 y 1.8, en fibras pequeñas del dolor dañadas o alteradas.', literal: 'lidocaine is a non-selective, voltage-gated sodium channel blocker (especially Nav 1.7 and 1.8) on sensory afferents of small damaged or dysfunctional pain fibers at the site of application.' },
      { es: 'Estabiliza la membrana de la neurona y reduce las descargas anormales en las fibras A delta y C.', literal: 'It acts by stabilizing neuronal membranes and affects both the generation and conduction of nerve impulses (reduction of ectopic discharge and signal propagation in A delta and C fibers).' },
      { es: 'En dolor persistente después de cirugía los estudios se dividen: cuatro positivos y dos sin reducción del dolor.', literal: 'four studies did show a positive result and two studies did not show reduction of pain with 5LP.' },
      { es: 'El límite de esta evidencia: estudios cortos, pequeños y muchos sin doble ciego.', literal: 'Studies are usually of short duration with a small number of participants, not double-blind, and with a poor description of the placebo when there is one.' },
    ],
  },
  l16: {
    cita: 'Truini A, Aleksovska K, Anderson CC, Attal N, Baron R, Bennett DL, et al. Joint European Academy of Neurology-European Pain Federation-Neuropathic Pain Special Interest Group of the International Association for the Study of Pain guidelines on neuropathic pain assessment. Eur J Neurol. 2023;30(8):2177-96. doi: 10.1111/ene.15831.',
    url: 'https://pubmed.ncbi.nlm.nih.gov/37253688/',
    solo_resumen: true,
    dice: [
      { es: 'Para buscar dolor neuropático, los cuestionarios DN4 y LANSS tienen recomendación fuerte.', literal: 'Douleur Neuropathique en 4 Questions (DN4), I-DN4 (self-administered DN4), and Leeds Assessment of Neuropathic Symptoms and Signs (LANSS) received a strong recommendation' },
      { es: 'La calidad de esta evidencia es de baja a moderada.', literal: 'Due to the poor-to-moderate quality of evidence identified by this review' },
    ],
  },
  l17: {
    cita: 'van Hecke O, Austin SK, Khan RA, Smith BH, Torrance N. Neuropathic pain in the general population: a systematic review of epidemiological studies. Pain. 2014;155(4):654-62. doi: 10.1016/j.pain.2013.11.013.',
    url: 'https://pubmed.ncbi.nlm.nih.gov/24291734/',
    solo_resumen: true,
    dice: [
      { es: 'En el mundo, el dolor con características neuropáticas afecta probablemente a entre el 6,9 % y el 10 % de la población.', literal: 'A best estimate of population prevalence of pain with neuropathic characteristics is likely to lie between 6.9% and 10%.' },
      { es: 'La neuralgia posherpética suma entre 3,9 y 42 casos nuevos por 100.000 personas al año.', literal: 'postherpetic neuralgia (3.9-42.0/100,000 person-years [PY])' },
    ],
  },
  l18: {
    cita: 'Durán J, Tejos-Bravo M, Cid V, Ferreccio C, Calvo M. Chronic pain in Chile: first prevalence report of noncancer chronic pain, fibromyalgia, and neuropathic pain and its associated factors. Pain. 2023;164(8):1852-9. doi: 10.1097/j.pain.0000000000002886.',
    url: 'https://pubmed.ncbi.nlm.nih.gov/36893316/',
    solo_resumen: true,
    dice: [
      { es: 'En Chile, el 12 % de las personas estudiadas tenía dolor neuropático. Es un dato chileno, no colombiano.', literal: '12% for NP (95% CI 10.6; 13.4).' },
      { es: 'Se estudiaron 1.945 personas de 38 a 74 años en una población agrícola.', literal: 'we prospectively enrolled 1945 participants (61.4% women and 38.6% men), aged 38 to 74 years, from an agricultural town' },
    ],
  },
  l19: {
    cita: 'Machado-Duque ME, Gaviria-Mendoza A, Machado-Alba JE, Castaño N. Evaluation of treatment patterns and direct costs associated with the management of neuropathic pain. Pain Res Manag. 2020;2020:9353940. doi: 10.1155/2020/9353940.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7149442/',
    dice: [
      { es: 'En Colombia, el diagnóstico de dolor neuropático tardó en promedio 90 días desde la primera consulta.', literal: 'An average of 90 days passed from the initial consultation until the diagnosis of neuropathic pain' },
      { es: 'El estudio siguió a 624 pacientes en 49 ciudades de Colombia.', literal: 'We identified 624 patients in 49 cities' },
      { es: 'Los autores concluyen que en Colombia se diagnostica tarde, se usan medicamentos que no son primera línea y se trata poco tiempo.', literal: 'Patients with neuropathic pain in Colombia are being diagnosed late, are using therapeutic agents not recommended as first-line treatment by clinical practice guidelines, and are being treated for short periods of time.' },
      { es: 'El límite: los pacientes eran de una sola aseguradora.', literal: 'the inclusion of patients diagnosed with neuropathic pain from a single HMO in the country' },
    ],
  },
  l20: {
    cita: 'Plancarte-Sánchez R, Samano-García M, Guillén-Núñez MDR, Equihua-Ortega A. Localized neuropathic pain. Gac Med Mex. 2021;157(3):302-8. doi: 10.24875/GMM.M21000562.',
    url: 'https://pubmed.ncbi.nlm.nih.gov/34667330/',
    solo_resumen: true,
    dice: [
      { es: 'El dolor neuropático localizado cabe en una zona no mayor que una hoja de papel tamaño carta.', literal: 'el DNL está confinado a un área específica no mayor a una hoja de papel tamaño carta.' },
      { es: 'Nace en los nervios periféricos: zonas delimitadas de dolor con piel de sensibilidad anormal o síntomas espontáneos, como ardor.', literal: 'es de origen periférico y se caracteriza por áreas circunscritas de dolor con sensibilidad anormal de la piel o síntomas espontáneos característicos de dolor neuropático, por ejemplo, dolor urente.' },
      { es: 'Representa cerca del 60 % de los cuadros de dolor neuropático, según esta revisión mexicana.', literal: 'El DNL representa 60 % de las condiciones de dolor neuropático.' },
    ],
  },
  l21: {
    cita: 'Bischoff JM, Petersen M, Uçeyler N, Sommer C, Kehlet H, Werner MU. Lidocaine patch (5%) in treatment of persistent inguinal postherniorrhaphy pain: a randomized, double-blind, placebo-controlled, crossover trial. Anesthesiology. 2013;119(6):1444-52. doi: 10.1097/ALN.0b013e3182a2a243.',
    url: 'https://doi.org/10.1097/ALN.0b013e3182a2a243',
    solo_resumen: true,
    dice: [
      { es: 'Después de una hernia inguinal, en 21 hombres con dolor persistente, el parche no bajó el dolor más que el placebo.', literal: 'Lidocaine patch treatment did not reduce combined resting and dynamic pain ratings compared with placebo' },
    ],
  },
  l22: {
    cita: 'MedlinePlus. Parche transdérmico de lidocaína. Bethesda: Biblioteca Nacional de Medicina de EE. UU.; revisado el 15 de octubre de 2026 [consultado el 31 de diciembre de 2026].',
    url: 'https://medlineplus.gov/spanish/druginfo/meds/a603026-es.html',
    dice: [
      { es: 'MedlinePlus, Estados Unidos: con urticaria, sarpullido o ampollas se llama al médico de inmediato.', literal: 'urticaria, sarpullido, picazón, ampollas' },
      { es: 'Si el ardor o el enrojecimiento son graves o no se quitan, también se avisa al médico.', literal: 'Informe a su médico si alguno de estos síntomas es grave o persiste' },
      { es: 'Señales de sobredosis: mareo, somnolencia, zumbido en los oídos, visión borrosa o doble y vómito, entre otras.', literal: 'zumbido en los oídos visión borrosa o doble vómitos' },
      { es: 'Si alguien se desmaya, convulsiona, respira mal o no despierta, se llama de inmediato a emergencias.', literal: 'Si la víctima se ha desmayado, ha tenido una convulsión, tiene problemas para respirar o no puede despertarse, llame inmediatamente a los servicios de emergencia' },
    ],
  },
  l23: {
    cita: 'Comisión de Regulación de Comunicaciones. Concepto sobre el respaldo de la línea telefónica de emergencia 123, radicado de salida 2024517221. Bogotá: CRC; 12 de junio de 2024.',
    url: 'https://crcom.gov.co/sites/default/files/normatividad/2024517221.pdf',
    dice: [
      { es: 'La línea 123 es el número único nacional de emergencias de Colombia y la llamada no tiene costo.', literal: 'la línea de marcación 1XY-123 atiende la necesidad del servicio de “Número único nacional de Emergencias”' },
    ],
  },
};
