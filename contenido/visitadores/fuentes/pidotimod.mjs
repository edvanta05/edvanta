/**
 * Expediente de fuentes del curso de pidotimod 400 mg/7 ml en solución oral
 * para visitadores médicos. Solo fuentes: aquí no hay clases.
 *
 * Cada `literal` se copió de la fuente abierta el 31 de diciembre de 2026 y se
 * comprobó con un script contra el texto descargado (sin contar los espacios).
 * `solo_resumen: true` = solo se leyó el resumen de PubMed; no apoya nada más
 * que lo que el resumen dice.
 *
 * ANTES DE ESCRIBIR LAS CLASES: el encargo parte de que es un «vital no
 * disponible» en Colombia y las fuentes no lo sostienen.
 * - p1: no aparece en el listado del INVIMA del 12 de noviembre de 2026. Tampoco
 *   en los otros listados en PDF que publica el INVIMA desde mayo de 2016
 *   (43 revisados en total). La ausencia se comprobó buscando en el texto; el
 *   literal de p1 solo dice qué es el listado.
 * - p2: tiene registro sanitario vigente, importado y nacional. Falta que la
 *   dueña lo confirme en la consulta de registros del INVIMA. En el nacional la
 *   fecha de vencimiento sale como 12/31/3000, que no es una fecha real.
 * - Si se confirma, vale el régimen de medicamento con fórmula: p7 (artículos 10
 *   y 12) y p8 (artículo 8). El artículo 13 de p7 y el 18 de p8 son solo para
 *   vitales no disponibles. p6 queda para explicar la diferencia.
 * - El Decreto 2498 de 2018 no habla de publicidad ni de importación: solo
 *   mantiene vigente el Decreto 481 de 2004.
 *   https://normograma.invima.gov.co/normograma/compilacion/docs/decreto_2498_2018.htm
 *
 * Cómo leerlo:
 * - Lo aprobado en Colombia sale de p3 y p4: coadyuvante en infecciones
 *   respiratorias SUPERIORES recurrentes con componente inmunológico deficiente.
 *   Vías inferiores: pedido en 2017 y no aprobado en p4; no se halló acta
 *   posterior. Infección urinaria: está en Italia y China, no en p3 ni p4.
 * - p3 es la resolución del producto NACIONAL, de 2015, en una copia de un
 *   tercero. No reemplaza el registro ni el inserto vigente del que se visita.
 * - p3 y p4 NO dicen edad mínima, dosis ni duración. Eso sale de p9 (Italia),
 *   p10 (China) y p22 (México), que NO son lo aprobado en Colombia. El Acta 42
 *   de 2011, que podría decirlo, no está publicada en la página del INVIMA.
 * - Dosis: p9 y p10 dan 400 mg dos veces al día hasta 60 días. El esquema de
 *   15 días y luego 60 días una vez al día es de p22 (México).
 * - Comida: p9, p10, p14 y p22 dicen lejos de las comidas. p13 se contradice:
 *   en la farmacocinética dice «full stomach» y en la dosis recomendada, «away
 *   from meals». Se enseña lejos de las comidas.
 * - Embarazo: en Colombia está contraindicado en todo el embarazo y en la
 *   lactancia (p3, p4). Italia lo prohíbe en el primer trimestre; China, además,
 *   lo desaconseja en todo el embarazo.
 * - Excipientes: el sorbitol y el E 124 son de la solución italiana. No se sabe
 *   si los tiene la que se vende en Colombia.
 * - p10 es una reproducción: el sitio oficial de la agencia china no abrió. El
 *   aviso de p11 sí es del gobierno chino. Otro aviso igual (31号) fue para la
 *   solución importada. No se hallaron resultados de esos ensayos; p12 tampoco
 *   los tiene y no se sabe si es el que pidió la agencia.
 * - Guillain-Barré: no se halló ninguna alerta. Púrpura: p9, p10 y p13.
 * - Evidencia: p15 es a favor y va siempre con sus límites. p17 es negativo, en
 *   niños sanos. p18 NO es negativo: sus autores lo dan como favorable, aunque
 *   se enfermó el 92,3 % contra el 100 %; p13 lo califica de muy baja calidad,
 *   dice que fue sin ciego y que el control recibió amoxicilina con clavulánico
 *   (nada de eso está en el resumen de p18). Un autor firma desde el laboratorio
 *   titular de la ficha p9.
 * - p13 no es solo el ensayo que no bajó las infecciones: cita otros a favor, de
 *   baja calidad. Las dos cosas se cuentan.
 * - p28 (2025) es más nuevo que p13 y más favorable, pero es una votación de 39
 *   especialistas e incluye usos que Colombia no aprueba.
 * - p24 a p27 son las mismas páginas que k1, k6, k14 y k15 del curso para
 *   pacientes: prospecto italiano, defensas, anafilaxia y prueba del vaso.
 * - p16 y p13 valoran grupos distintos: p16 mira todos los inmunoestimulantes.
 *   El resumen de PubMed es el de 2006;
 *   el texto en PMC ya es la actualización de 2011. Los mismos autores publicaron otra
 *   fuera de Cochrane (PMID 36185547, 2022): 39 % menos, prueba de baja calidad.
 * - EMA y FDA: pidotimod no aparece en la tabla de medicamentos de la EMA
 *   (https://www.ema.europa.eu/en/documents/report/medicines-output-medicines-report_en.xlsx)
 *   ni en la base de aprobados de la FDA
 *   (https://api.fda.gov/drug/drugsfda.json?search=products.active_ingredients.name:pidotimod).
 *   Italia lo autoriza por su cuenta.
 * - GINA y NICE: no se pudo leer el informe GINA completo; el buscador de NICE
 *   no mostró ninguna guía sobre pidotimod. No se halló guía colombiana ni
 *   latinoamericana. No escribir que lo recomiendan ni que lo rechazan.
 */
export const FUENTES = {
  p1: {
    cita: 'Instituto Nacional de Vigilancia de Medicamentos y Alimentos, Dirección de Medicamentos y Productos Biológicos. Listado de medicamentos vitales no disponibles. Bogotá: INVIMA; 12 de noviembre de 2026 [consultado el 31 de diciembre de 2026].',
    url: 'https://www.invima.gov.co/biblioteca/download/146189',
    dice: [
      { es: 'El listado del INVIMA con fecha 12 de noviembre de 2026 reúne los conceptos de la Comisión Revisora sobre medicamentos vitales no disponibles. Se buscó pidotimod el 31 de diciembre de 2026 y no aparece, ni como incluido ni como excluido.', literal: 'Este listado de Medicamentos Vitales No disponibles corresponde al consolidado periódico de los conceptos que han sido emitidos por la Comisión Revisora a través de las Salas Especializadas' },
    ],
  },
  p2: {
    cita: 'Instituto Nacional de Vigilancia de Medicamentos y Alimentos. Código Único de Medicamentos vigentes, consulta por principio activo pidotimod [base de datos]. Bogotá: datos.gov.co; 2026 [consultado el 31 de diciembre de 2026].',
    url: 'https://www.datos.gov.co/resource/i7cb-raxc.json?$q=PIDOTIMOD',
    dice: [
      { es: 'La solución nacional viene en frasco de 120 ml con jeringa dosificadora; la importada, en frascos de 7 ml.', literal: 'FRASCO PET AMBAR X 120 ML EN CAJA DE CARTON CON JERINGA DOSIFICADORA' },
      { es: 'En Colombia, la solución oral importada de pidotimod 400 mg/7 ml, en caja de 10 frascos, tiene el registro sanitario INVIMA 2014M-0015497. En la base abierta del INVIMA figura vigente.', literal: '"registrosanitario":"INVIMA 2014M-0015497","fechaexpedicion":"12/02/2014","estadoregistro":"Vigente"' },
      { es: 'En Colombia, la solución oral de fabricación nacional, en frasco de 120 ml, tiene el registro sanitario INVIMA 2022M-0016467-R1. También figura vigente.', literal: '"registrosanitario":"INVIMA 2022M-0016467-R1","fechaexpedicion":"10/26/2015","fechavencimiento":"12/31/3000","estadoregistro":"Vigente"' },
      { es: 'En Colombia, las tabletas de 400 mg tienen el registro sanitario INVIMA 2019M-0015318-R1. También figura vigente.', literal: '"registrosanitario":"INVIMA 2019M-0015318-R1","fechaexpedicion":"10/06/2014","estadoregistro":"Vigente"' },
      { es: 'El código ATC del pidotimod es L03AX05.', literal: '"atc":"L03AX05"' },
    ],
  },
  p3: {
    cita: 'Instituto Nacional de Vigilancia de Medicamentos y Alimentos. Resolución No. 2015043017 de 26 de octubre de 2015, por la cual se concede un registro sanitario (pidotimod 400 mg/7 ml, solución oral, fabricación nacional). Bogotá: INVIMA; 2015. Copia alojada por un tercero, no por el INVIMA [consultado el 31 de diciembre de 2026].',
    url: 'https://www.med-informatica.net/STAR/AntologiaFarmacoterapeutica/PIDOTIMOD_Adimod_RS_1365176_2015043017.pdf',
    urlConMarca: true, // la dirección lleva una marca: no se imprime en las láminas
    dice: [
      { es: 'En Colombia, la solución oral tiene 400 mg de pidotimod en cada 7 ml.', literal: 'Cada 7 mL de solución contiene 400 mg de Pidotimod.' },
      { es: 'En Colombia se vende con fórmula médica.', literal: 'Con formula medica' },
      { es: 'Indicación del registro colombiano: coadyuvante en infecciones respiratorias superiores recurrentes, en pacientes con componente inmunológico deficiente.', literal: 'Inmunomodulador coadyuvante en el manejo especifico de infecciones respiratorias superiores recurrentes en pacientes con componente inmunológico deficiente.' },
      { es: 'En Colombia está contraindicado en embarazo, en lactancia y en hipersensibilidad al medicamento.', literal: 'Embarazo y lactancia, hipersensibilidad al medicamento' },
      { es: 'El registro colombiano advierte que puede interactuar con medicamentos que bloquean o estimulan la actividad de los linfocitos.', literal: 'Puede interactuar con aquellos medicamentos que bloquean o estimulan la actividad linfocítica' },
      { es: 'En Colombia, toda información científica, promocional o publicitaria debe ajustarse a las condiciones del registro sanitario.', literal: 'Toda información científica, promocional o publicitaria sobre los medicamentos deberá ser realizada con arreglo a las condiciones del Registro sanitario' },
      { es: 'En Colombia se guarda a no más de 30 °C, en su envase y empaque original.', literal: 'Almacenar a temperatura no mayor a 30°C en su envase y empaque original' },
      { es: 'La evaluación farmacológica del pidotimod se apoyó en el Acta No. 42 de 2011 de la Comisión Revisora del INVIMA.', literal: 'Acta No. 42 del 20 de septiembre de 2011, numeral 3.1.1.12.' },
    ],
  },
  p4: {
    cita: 'Instituto Nacional de Vigilancia de Medicamentos y Alimentos, Comisión Revisora, Sala Especializada de Moléculas Nuevas, Nuevas Indicaciones y Medicamentos Biológicos. Acta No. 03 de 2017 SEMNNIMB, sesión del 9 al 12 de octubre de 2017, numeral 3.1.2.6, pidotimod. Bogotá: INVIMA; 2017.',
    url: 'https://www.invima.gov.co/invima_website/static/attachments/medicamentos_sala_especializada_medicamentos_sintesis/Acta-No-03-de-2017SEMNNIMB.pdf',
    dice: [
      { es: 'En 2017, en Colombia, el laboratorio importador pidió agregar las infecciones respiratorias recurrentes de vías inferiores.', literal: 'Coadyuvante en el manejo clínico del paciente con infecciones respiratorias recurrentes de vías inferiores con componente inmunológico deficiente.' },
      { es: 'En esa acta, el INVIMA no aprobó el cambio: pidió más estudios comparativos, con más casos, más seguimiento y mejor método.', literal: 'considera que el interesado debe allegar estudios clínicos adicionales comparativos, con mayor casuística, con un tiempo de seguimiento mayor y calidad metodológica adecuada.' },
      { es: 'El INVIMA también pidió un programa de farmacovigilancia, porque no había notificaciones de eventos en el programa nacional.', literal: 'el interesado debe presentar un programa de farmacovigilancia dado la no notificación de eventos al programa nacional de farmacovigilancia' },
      { es: 'La indicación que ya figuraba en Colombia era solo para vías respiratorias superiores.', literal: 'Inmunomodulador coadyuvante en el manejo específico de infecciones respiratorias superiores recurrentes en pacientes con componente inmunológico deficiente' },
      { es: 'Contraindicaciones en Colombia: embarazo, lactancia e hipersensibilidad.', literal: 'Contraindicaciones: Embarazo y lactancia. Hipersensibilidad al medicamento.' },
    ],
  },
  p5: {
    cita: 'Instituto Nacional de Vigilancia de Medicamentos y Alimentos, Comisión Revisora, Sala Especializada de Medicamentos y Productos Biológicos. Acta No. 02 de 2017 SEMPB, sesión del 26 y 27 de enero de 2017, numeral 3.11.4, pidotimod. Bogotá: INVIMA; 2017.',
    url: 'https://www.invima.gov.co/invima_website/static/attachments/medicamentos_sala_especializada_medicamentos_sintesis/Acta-No-02-de-2017-SEMPB.pdf',
    dice: [
      { es: 'En enero de 2017 preguntaron al INVIMA si el pidotimod servía también para vías inferiores. Respondió que las indicaciones son las del registro sanitario o las aprobadas en actas.', literal: 'indicaciones son las aprobadas en el Registro Sanitario o mediante Actas' },
      { es: 'En Colombia, solo el titular del registro puede pedir que se cambie una indicación.', literal: 'es el titular del Registro Sanitario quien puede solicitar dicha modificación.' },
    ],
  },
  p6: {
    cita: 'Colombia, Ministerio de la Protección Social. Decreto 481 de 2004, por el cual se dictan normas tendientes a incentivar la oferta de medicamentos vitales no disponibles en el país. Diario Oficial 45.466; 19 de febrero de 2004.',
    url: 'https://normograma.invima.gov.co/normograma/compilacion/docs/decreto_0481_2004.htm',
    dice: [
      { es: 'En Colombia, un vital no disponible es un medicamento indispensable e irremplazable que no está en el país, o no alcanza, por su baja rentabilidad.', literal: 'Es un medicamento indispensable e irremplazable para salvaguardar la vida o aliviar el sufrimiento de un paciente o un grupo de pacientes y que por condiciones de baja rentabilidad en su comercialización, no se encuentra disponible en el país o las cantidades no son suficientes.' },
      { es: 'Uno de los requisitos es que no se comercialice en Colombia o que las cantidades no alcancen.', literal: 'Que no se encuentre comercializado en el país o habiéndose comercializado las cantidades no sean suficientes para atender las necesidades;' },
      { es: 'Otro requisito es que no tenga sustitutos en el mercado.', literal: 'Que no cuente con sustitutos en el mercado.' },
      { es: 'La Comisión Revisora del INVIMA es la que establece y actualiza el listado de vitales no disponibles.', literal: 'establecerá y actualizará en forma permanente el listado de los medicamentos vitales no disponibles.' },
      { es: 'Un vital no disponible no necesita registro sanitario en Colombia.', literal: 'no requerirán registro sanitario para su producción, importación y/o comercialización.' },
      { es: 'Para importar un vital no disponible para un paciente se pide fórmula médica y resumen de la historia clínica.', literal: 'Fórmula médica y resumen de la historia clínica en donde se indique la dosis, tiempo de duración del tratamiento, nombre del medicamento y cantidad' },
    ],
  },
  p7: {
    cita: 'Colombia, Ministerio de Salud y Protección Social. Resolución 1896 de 2023, por la cual se regula la información no publicitaria, promoción, publicidad y comercialización de medicamentos y productos fitoterapéuticos. Diario Oficial 52.588; 23 de noviembre de 2023.',
    url: 'https://normograma.invima.gov.co/normograma/compilacion/docs/resolucion_minsaludps_1896_2023.htm',
    dice: [
      { es: 'En Colombia, la publicidad de un medicamento con fórmula va solo a profesionales que pueden prescribirlo.', literal: 'cuyo acceso esté restringido y dirigido exclusivamente a profesionales facultados por la Ley para realizar su prescripción.' },
      { es: 'Esa publicidad la hace el titular del registro sanitario o un tercero autorizado que lo represente.', literal: 'deberá ser realizada por el titular de registro sanitario o aquel tercero autorizado que lo represente' },
      { es: 'Siempre debe citar la bibliografía en que se basa.', literal: 'deberá siempre citarse la bibliografía sobre la cual se basa la información' },
      { es: 'El titular avisa antes al INVIMA por qué medios va a difundir la publicidad.', literal: 'informará de manera previa al Invima por el canal que este defina, los medios' },
      { es: 'Los vitales no disponibles no pueden tener publicidad alguna en Colombia.', literal: 'No podrán ser objeto de publicidad alguna: 1. Los medicamentos vitales no disponibles y las preparaciones magistrales.' },
    ],
  },
  p8: {
    cita: 'Instituto Nacional de Vigilancia de Medicamentos y Alimentos. Resolución 2024015321 de 2024, por la cual se establece el reglamento relativo al contenido y periodicidad de los reportes de eventos adversos y los programas de farmacovigilancia. Diario Oficial 52.731; 18 de abril de 2024. Rige desde el 1 de marzo de 2025.',
    url: 'https://normograma.invima.gov.co/normograma/compilacion/docs/resolucion_invima_15321_2024.htm',
    dice: [
      { es: 'En Colombia, el titular del registro reporta un evento adverso serio dentro de los 15 días calendario.', literal: 'Los eventos adversos serios esperados e inesperados y fallos terapéuticos con desenlace de evento adverso serio: Deben ser comunicados al Invima dentro de los quince (15) días calendario a partir del día siguiente al que se haya tenido conocimiento del evento.' },
      { es: 'El titular del registro reporta un evento adverso no serio dentro de los 90 días calendario.', literal: 'Los eventos adversos no serios esperados e inesperados y fallos terapéuticos sin desenlace de evento adverso serio: Deben ser comunicados al Invima dentro de los noventa (90) días calendario' },
      { es: 'La regla es distinta para un vital no disponible: el importador autorizado reporta los eventos serios y los no serios dentro de los 15 días calendario.', literal: 'autorizadas por el Invima para la importación de medicamentos vitales no disponibles comunicarán al Invima, directamente o a través de un tercero autorizado, los eventos adversos serios y no serios dentro de los quince (15) días calendario a partir del día siguiente al que se haya tenido conocimiento del evento adverso.' },
    ],
  },
  p9: {
    cita: 'Agenzia Italiana del Farmaco. Riassunto delle caratteristiche del prodotto: pidotimod 800 mg granulato per soluzione orale e 400 mg soluzione orale. Roma: AIFA; revisión de mayo de 2022 [consultado el 31 de diciembre de 2026].',
    url: 'https://api.aifa.gov.it/aifa-bdf-eif-be/1.0.0/organizzazione/2513/farmaci/27633/stampati?ts=RCP',
    dice: [
      { es: 'En Italia se pide cautela en personas alérgicas o con alergias previas.', literal: 'Nei soggetti atopici o con precedenti di reazioni allergiche, il medicinale deve essere somministrato con prudenza.' },
      { es: 'La ficha italiana nombra úlceras de la boca o de la piel, en algunos casos graves.', literal: 'ulcere della bocca o cutanee, in alcuni casi gravi' },
      { es: 'La solución italiana tiene parabenos, que pueden causar alergias, a veces tardías.', literal: 'possono causare reazioni allergiche (anche ritardate)' },
      { es: 'Indicación en Italia: apoyo en personas con inmunodepresión celular documentada, durante infecciones respiratorias y urinarias.', literal: 'soggetti con documentata immunodepressione cellulo-mediata in corso di infezioni delle vie respiratorie ed urinarie.' },
      { es: 'Dosis en Italia para niños mayores de 3 años: 400 mg dos veces al día, durante menos de 60 días.', literal: 'Bambini oltre i 3 anni: un flaconcino da 400 mg due volte al dì o secondo prescrizione medica, per un periodo inferiore ai 60 giorni.' },
      { es: 'Dosis en Italia para adultos: 800 mg dos veces al día, durante menos de 60 días.', literal: 'Una bustina da 800 mg due volte al dì o secondo prescrizione medica, per un periodo inferiore ai 60' },
      { es: 'En Italia está contraindicado en menores de 3 años.', literal: 'è controindicato per bambini al di sotto dei 3 anni.' },
      { es: 'En Italia está contraindicado en el primer trimestre del embarazo.', literal: 'è controindicato nel primo trimestre di gravidanza.' },
      { es: 'En Italia se da lejos de las comidas, porque la comida interfiere con la absorción.', literal: 'Poiché esiste un’interferenza del cibo sull’assorbimento del medicinale' },
      { es: 'La solución oral italiana tiene sorbitol: no se da a pacientes con intolerancia hereditaria a la fructosa.', literal: 'sorbitolo: ai pazienti con intolleranza ereditaria al fruttosio non deve essere somministrato questo medicinale.' },
      { es: 'La solución oral italiana tiene el colorante E 124, que puede causar reacciones alérgicas.', literal: 'rosso cocciniglia A (E 124): può causare reazioni allergiche;' },
      { es: 'En Italia se pide cautela en pacientes con síndrome de hiper-IgE.', literal: 'Nei pazienti con sindromi da iper-IgE il medicinale deve essere usato con cautel' },
      { es: 'Reacciones raras en la ficha italiana: angioedema, urticaria, dermatitis alérgica, púrpura alérgica y choque alérgico.', literal: 'Angioedema, orticaria, dermatite allergica, porpora allergica, shock allergico' },
      { es: 'La erupción en la piel también es una reacción poco común en la ficha italiana.', literal: 'Non comuni Eruzione cutanea' },
      { es: 'Reacciones poco comunes en la ficha italiana: dolor abdominal y diarrea.', literal: 'Non comuni Dolore addominale, diarrea' },
      { es: 'Farmacocinética en la ficha italiana: por vía oral se aprovecha el 45 % de la dosis y la semivida es de 4 horas.', literal: 'biodisponibilità orale pari al 45% della dose somministrata, emivita di 4 ore' },
    ],
  },
  p10: {
    cita: 'Administración de Alimentos y Medicamentos de China (CFDA). Anuncio No. 30 de 2018 sobre la revisión del prospecto de las preparaciones de pidotimod, con la plantilla del prospecto. Pekín: CFDA; 2 de marzo de 2018. Reproducción de la red de servicios farmacéuticos de Hunan; el sitio oficial no abrió [consultado el 31 de diciembre de 2026]. En chino.',
    url: 'https://www.hnysfww.com/mobile/article.php?id=511',
    dice: [
      { es: 'El prospecto chino desaconseja el uso en todo el embarazo, además de prohibirlo en los primeros 3 meses.', literal: '仍不宜用。妊娠3个月内妇女禁用。' },
      { es: 'El prospecto chino pide cautela en personas alérgicas.', literal: '过敏体质患者慎用' },
      { es: 'En marzo de 2018, China ordenó cambiar el prospecto de todos los productos con pidotimod.', literal: '国家食品药品监督管理总局决定对匹多莫德制剂' },
      { es: 'Indicación en China: apoyo en infecciones respiratorias y urinarias crónicas o repetidas.', literal: '用于慢性或反复发作的呼吸道感染和尿路感染的辅助治疗。' },
      { es: 'Dosis en China desde los 3 años: 0,4 g (400 mg) dos veces al día, no más de 60 días.', literal: '3岁及以上儿童及青少年：每次0.4g，每日两次，不超过60天。' },
      { es: 'En China está prohibido en menores de 3 años.', literal: '3岁以下儿童禁用。' },
      { es: 'En China está prohibido en los primeros 3 meses del embarazo.', literal: '妊娠3个月内妇女禁用。' },
      { es: 'En China se toma con el estómago vacío, porque la comida interfiere con la absorción.', literal: '由于食物会干扰本品的吸收，须空腹服用。' },
      { es: 'El prospecto chino incluye como raros la púrpura alérgica y el choque alérgico.', literal: '罕见过敏性紫癜、过敏性休克等' },
      { es: 'El prospecto chino contraindica el producto con esos excipientes si hay intolerancia hereditaria a la fructosa.', literal: '遗传性果糖不耐受，葡萄糖-半乳糖吸收不良患者禁用' },
      { es: 'Según el prospecto chino, con comida se aprovecha un 50 % menos.', literal: '与食物同时口服时，生物利用度降低50%' },
    ],
  },
  p11: {
    cita: 'Administración de Alimentos y Medicamentos de China (CFDA). Aviso sobre asuntos relacionados con las preparaciones de pidotimod, 食药监药化管函〔2018〕32号. Pekín: Gobierno de China; 16 de marzo de 2018 [consultado el 31 de diciembre de 2026]. En chino.',
    url: 'https://www.gov.cn/zhengce/zhengceku/2018-12/31/content_5434920.htm',
    dice: [
      { es: 'En marzo de 2018, la agencia china actuó porque algunos médicos dudaban de la eficacia del pidotimod.', literal: '鉴于医务界部分医生对匹多莫德制剂疗效提出质疑' },
      { es: 'China pidió a los fabricantes nacionales empezar pronto ensayos de eficacia y entregar los resultados en 3 años.', literal: '尽快启动临床有效性试验，并于3年内将评价结果报国家食品药品监督管理总局药品审评中心。' },
    ],
  },
  p12: {
    cita: 'Almirall, S.A. Pidotimod in Children With Recurrent Respiratory Tract Infections (RRI), A Randomized, Double Blind, Placebo Controlled Clinical Trial (P-CRESCENT). ClinicalTrials.gov, NCT04322669; actualizado el 2 de febrero de 2022 [consultado el 31 de diciembre de 2026].',
    url: 'https://clinicaltrials.gov/api/v2/studies/NCT04322669',
    dice: [
      { es: 'En China se registró un ensayo doble ciego contra placebo en niños con infecciones respiratorias recurrentes.', literal: 'A Randomized, Double Blind, Placebo Controlled Clinical Trial (P-CRESCENT)' },
      { es: 'El registro del ensayo chino anota 338 participantes.', literal: '"enrollmentInfo":{"count":338,"type":"ACTUAL"}' },
      { es: 'El ensayo chino figura como terminado en noviembre de 2021. Límite: el registro no tiene resultados publicados al 31 de diciembre de 2026.', literal: '"hasResults":false' },
      { es: 'En el ensayo chino, la dosis fue de 400 mg una vez al día sin infección, o dos veces al día con infección, hasta el día 60.', literal: 'receive Pidotimod 400 milligrams (mg), once daily (no infection present) or twice daily (infection present) orally up to Day 60' },
    ],
  },
  p13: {
    cita: 'Chiappini E, Santamaria F, Marseglia GL, Marchisio P, Galli L, Cutrera R, et al. Prevention of recurrent respiratory infections: inter-society consensus. Ital J Pediatr. 2021;47:211. doi:10.1186/s13052-021-01150-0. PMID: 34696778.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8543868/',
    dice: [
      { es: 'La definición italiana también cuenta 2 neumonías leves en un año.', literal: '2 mild cases of pneumonia confirmed by clinical criteria and/or x-ray in a year' },
      { es: 'La definición italiana no incluye a quien repite infecciones en un solo sitio (otitis, faringoamigdalitis) ni a quien tiene una inmunodeficiencia conocida.', literal: 'Children with recurrent infections in one area only (e.g., recurrent rhinosinusitis, recurrent otitis media, recurrent wheezing or recurrent pharyngotonsillitis), with known primary or secondary immunodeficiencies' },
      { es: 'Un ensayo italiano contra placebo en niños con infecciones recurrentes no bajó el número de infecciones. Sí hubo más días sin síntomas: 69 contra 44.', literal: 'the authors did not observe a significant reduction in the number of respiratory tract infections' },
      { es: 'El consenso italiano calcula que tienen infecciones respiratorias recurrentes cerca del 25 % de los menores de 1 año y el 6 % de los niños en los primeros 6 años de vida.', literal: 'about 25% of children under 1 year and 6% of children during the first 6 years of life have RRIs' },
      { es: 'Las infecciones se hacen menos frecuentes con la edad y suelen resolverse hacia los 12 años (Italia).', literal: 'the frequency of episodes tends to decrease over time with a complete resolution by 12 years of age' },
      { es: 'Definición italiana, de 1 a 3 años: 6 o más infecciones respiratorias en un año.', literal: '1–3 yearsc:➢ 6 or more respiratory tract infections' },
      { es: 'Definición italiana, de 3 a 6 años: 5 o más infecciones respiratorias en un año.', literal: '3–6 yearsc:➢ 5 or more respiratory tract infections' },
      { es: 'Definición italiana, de 6 a 12 años: 3 o más infecciones respiratorias en un año.', literal: '6–12 years:➢ 3 or more respiratory tract infections' },
      { es: 'La definición italiana no se usa en menores de 1 año.', literal: 'This definition does not apply to children under 1 year of age' },
      { es: 'El consenso italiano no recomienda usar de rutina moléculas sintéticas, el grupo del pidotimod.', literal: 'The evidence available to date does not allow recommendation of the routine use of synthetic molecules for the prevention of RRIs (weak negative recommendation).' },
      { es: 'El consenso italiano sí acepta el pidotimod en niños seleccionados, con una recomendación positiva débil.', literal: 'Pidotimod has demonstrated a consistent likelihood of efficacy and can be recommended in selected populations of children, always considering the cost-benefit ratio (weak positive recommendation).' },
      { es: 'Límite: los ensayos son pocos, la mayoría de baja calidad y con pocos niños, según el consenso italiano.', literal: 'although the currently available RCTs are limited in number, and most of them of low quality, in limited numbers of children' },
      { es: 'Seguridad: el consenso italiano recoge un caso sospechoso de púrpura de Schönlein-Henoch y ningún otro evento grave en humanos.', literal: 'no serious adverse events were reported in human studies except for one case of suspected Henoch-Schönlein purpura' },
      { es: 'Contradicción: en la farmacocinética, este consenso dice que se toma con el estómago lleno. Las fichas de Italia, China y México dicen lo contrario.', literal: 'taken orally on a full stomach' },
      { es: 'Más adelante, el mismo consenso recomienda darlo lejos de las comidas.', literal: 'to be taken in both cases away from meals' },
      { es: 'No hay una definición acordada de infecciones respiratorias recurrentes en las publicaciones.', literal: 'there is currently no agreed definition of the term RRIs in the literature' },
      { es: 'Las infecciones recurrentes bajan la calidad de vida del niño y de su familia, y tienen costos médicos y sociales.', literal: 'RRIs significantly reduce child and family quality of life and lead to significant medical and social costs' },
      { es: 'El diagnóstico es de exclusión: antes se descartan otras enfermedades crónicas, como fibrosis quística e inmunodeficiencias de nacimiento.', literal: 'The diagnosis of RRIs is basically a diagnosis of exclusion of other chronic conditions, such as genetic pathologies, cystic fibrosis, congenital immunodeficiencies' },
      { es: 'Las infecciones graves y atípicas hacen sospechar una inmunodeficiencia y piden un estudio a fondo de las defensas.', literal: 'In a child with a positive history of serious and atypical infections' },
      { es: 'También se atienden el poco crecimiento y la diarrea crónica, que pueden señalar otra enfermedad.', literal: 'Equal attention should be paid to a history of reduced growth, chronic diarrhea' },
      { es: 'El ensayo que no bajó las infecciones era pequeño: 55 niños repartidos en 4 grupos.', literal: '55 children with a history of RRIs were enrolled and divided into 4 groups' },
      { es: 'Un ensayo sin ciego, en 100 niños, sí informó menos infecciones con pidotimod.', literal: 'A statistically significant reduction in the number of acute respiratory infections was observed in the children who received pidotimod, compared to the control group' },
      { es: 'Otro ensayo, con placebo y 63 niños, también informó menos infecciones. El consenso califica esos dos estudios de baja calidad.', literal: 'A major difference between the 2 studies, both of which are of low quality' },
      { es: 'El consenso describe el ensayo de Rusia como un estudio sin ciego y de muy baja calidad. El grupo control recibió amoxicilina con ácido clavulánico, un antibiótico.', literal: 'in an unblinded RCT of very low quality, compared 78 children with RRIs treated with pidotimod at a dose of 400 mg/day for 30 days to a control group of 79 children treated with amoxicillin-clavulanic acid' },
      { es: 'El consenso italiano recomienda las vacunas de influenza y neumococo en niños, aunque hay poca prueba específica en infecciones recurrentes.', literal: 'There is little evidence regarding the role of influenza and anti-pneumococcal vaccinations specifically for the prevention of RRIs.' },
      { es: 'El consenso italiano desaconseja con fuerza exponer al niño al humo de tabaco.', literal: 'exposure to second-hand smoke is strongly discouraged' },
      { es: 'Conflicto de interés: un laboratorio italiano ayudó a pagar la organización de las reuniones del panel. Tres autores declararon vínculos con ese laboratorio.', literal: 'financially supported by a non-conditioning contribution from Valeas Inc., Milan, Italy regarding the organization of panel meetings.' },
    ],
  },
  p14: {
    cita: 'Esposito S, Jones MH, Feleszko W, Martell JAO, Falup-Pecurariu O, Geppe N, et al. Prevention of new respiratory episodes in children with recurrent respiratory infections: an expert consensus statement. Microorganisms. 2020;8(11):1810. PMID: 33213053.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7698530/',
    dice: [
      { es: 'El pidotimod salió al mercado en Italia en 1993. Después llegó a Rusia, Ucrania, Grecia, China, México y otros países de Centro y Suramérica.', literal: 'was introduced in Italy in 1993 and later in some other European countries (Russia, Ukraine, and Greece), China, Mexico, and other countries of Central and South America.' },
      { es: 'En 2020 no estaba autorizado en la mayoría de los países de Europa ni en Norteamérica, según este consenso internacional. El mismo texto dice que sí se vende en México.', literal: 'It is not licensed in most European countries or North America.' },
      { es: 'Mecanismo propuesto: aumenta los receptores TLR-2 y HLA-DR, que ayudan a reconocer microbios. Viene de estudios de laboratorio, en animales y en humanos.', literal: 'The administration of PDT is associated with the increased expression of Toll-like receptor (TLR) 2 and HLA-DR molecules' },
      { es: 'Límite del mecanismo: falta prueba directa de que actúe sobre los linfocitos B.', literal: 'direct evidence of activity on B cells is lacking' },
      { es: 'El consenso internacional propone darlo al menos 2 horas antes o 2 horas después de comer.', literal: 'PDT should be given at least 2 h before or 2 h after meals' },
      { es: 'No hay consenso sobre qué niños tienen infecciones recurrentes: cada país usa criterios distintos de sitio, número y edad.', literal: 'as different countries use different criteria' },
      { es: 'En los primeros años las defensas son inmaduras y no logran frenar todos los microbios.', literal: 'in the first years of life the immune system is immature and partially unable to defend against infectious agents' },
      { es: 'La mayoría de los episodios son por virus.', literal: 'Most infectious episodes that occur in children with recurrent RTIs are of viral origin' },
      { es: 'En 2020, de esos virus, solo la influenza tenía vacuna y medicamentos, según este consenso.', literal: 'vaccines and drugs are currently available only against influenza viruses' },
      { es: 'El pidotimod se elimina por el riñón sin cambios.', literal: 'is eliminated unchanged by the kidney' },
      { es: 'La duración del efecto no está definida con precisión.', literal: 'The duration of the effect of PDT is not precisely defined' },
      { es: 'La edad mínima autorizada es de 3 años, según el consenso internacional. Es una limitación, porque las infecciones son muy frecuentes antes de esa edad.', literal: 'PDT is licensed for children ≥3 years of age, and this is a partial limitation' },
      { es: 'El consenso internacional pide cautela y más estudios antes de incluir el pidotimod entre las medidas de prevención.', literal: 'results on PDT efficacy in RTI prevention must be interpreted with caution and that further studies are needed before PDT can be included among the measures to use' },
      { es: 'Límite: los primeros ensayos de Italia, de los años 90, tenían fallas de método importantes.', literal: 'The first studies carried out in Italy in the early 1990s generally had significant methodological limitations and cannot provide reliable results' },
    ],
  },
  p15: {
    cita: 'Niu H, Wang R, Jia YT, Cai Y. Pidotimod, an immunostimulant in pediatric recurrent respiratory tract infections: a meta-analysis of randomized controlled trials. Int Immunopharmacol. 2019;67:35-45. doi:10.1016/j.intimp.2018.11.043. PMID: 30530167.',
    url: 'https://pubmed.ncbi.nlm.nih.gov/30530167/',
    solo_resumen: true,
    dice: [
      { es: 'Este metaanálisis reunió 29 ensayos con 4344 niños.', literal: 'A total of 29 RCTs consisting of 4344 pediatric patients were included in this meta-analysis.' },
      { es: 'De los 29 ensayos, 19 eran de grupos chinos y 10 se publicaron desde Italia, Rusia o Grecia.', literal: 'Ten RCTs were published from Italy, Russia or Greece, and 19 RCTs were published by Chinese groups.' },
      { es: 'Más niños tuvieron pocas infecciones con pidotimod que con el tratamiento habitual: riesgo relativo de 1,59 (intervalo de 1,45 a 1,74). Aquí, más de 1 es a favor del pidotimod.', literal: 'a significant increase in the proportion of participants who had lower RTIs (RR 1.59; 95% CI 1.45-1.74, p < 0.00001) compared with the conventional treatment' },
      { es: 'Límite: solo 8 de los 29 ensayos eran doble ciego con placebo. Los autores no calificaron la prueba como de alta calidad.', literal: 'Since only eight RCTs were double-blind and placebo controlled, the evidence was not assessed as high quality.' },
      { es: 'Límite: solo 1 ensayo explicó cómo ocultó la asignación de los grupos.', literal: 'Only one study had explicit allocation concealment.' },
      { es: 'No se vio aumento de eventos adversos: riesgo relativo de 1,05 (intervalo de 0,72 a 1,54).', literal: 'did not increase the risk of adverse events of any cause (RR = 1.05, 95% CI 0.72-1.54, p = 0.80)' },
    ],
  },
  p16: {
    cita: 'Del-Rio-Navarro BE, Espinosa Rosales F, Flenady V, Sienra-Monge JJ. Immunostimulants for preventing respiratory tract infection in children. Cochrane Database Syst Rev. 2006;(4):CD004974. Actualizada con búsquedas de marzo de 2011. doi:10.1002/14651858.CD004974.pub2. PMID: 17054227.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC13178731/',
    dice: [
      { es: 'La versión actualizada (búsqueda de marzo de 2011) juntó 35 ensayos y 4060 participantes. Avisa que puede exagerar el efecto.', literal: '(from 35 trials with a total of 4060 participants). However, due to the poor quality of the included trials this may be an overestimate of the true effect of IS.' },
      { es: 'Cochrane no encontró estudios en niños sanos.', literal: 'Studies in healthy children are not available.' },
      { es: 'La revisión Cochrane de 2006 juntó 34 ensayos con placebo y 3877 participantes. Evalúa todos los inmunoestimulantes, no solo el pidotimod.', literal: 'Thirty-four placebo controlled trials (3877 participants) provided data in a form suitable for inclusion in the meta-analysis.' },
      { es: 'Los inmunoestimulantes, como grupo, bajaron las infecciones respiratorias agudas en 40 % en promedio.', literal: 'IS reduces the incidence of ARTIs in children, by 40% on average' },
      { es: 'Límite: la calidad de los ensayos era mala en general y los resultados variaban mucho entre ellos.', literal: 'The trial quality was generally poor and a high level of statistical heterogeneity was evident.' },
      { es: 'La revisión Cochrane pide leer ese resultado positivo con cautela.', literal: 'due to significant heterogeneity and the poor quality of the trials this positive result should be interpreted with caution' },
    ],
  },
  p17: {
    cita: 'Mameli C, Pasinato A, Picca M, Bedogni G, Pisanelli S, Zuccotti GV, et al. Pidotimod for the prevention of acute respiratory infections in healthy children entering into daycare: a double blind randomized placebo-controlled study. Pharmacol Res. 2015;97:79-83. doi:10.1016/j.phrs.2015.04.007. PMID: 25931316.',
    url: 'https://pubmed.ncbi.nlm.nih.gov/25931316/',
    solo_resumen: true,
    dice: [
      { es: 'Ensayo doble ciego de Italia en niños sanos de 3 años que entraban al jardín. No superó al placebo para prevenir infecciones.', literal: 'Pidotimod did not prove to be statistically superior to placebo for the prevention of ARTI in a population of healthy children who entered kindergarten.' },
      { es: 'La razón de tasas de infección fue de 0,78, con un intervalo de 0,53 a 1,15. Como cruza el 1, no hay diferencia demostrada.', literal: 'The incidence rate ratio for respiratory infections was 0.78 (95%CI 0.53 to 1.15, p = 0.211) for Pidotimod vs. placebo.' },
      { es: 'El uso de antibióticos tampoco cambió de forma demostrada: 0,56, con un intervalo de 0,27 a 1,16.', literal: 'The corresponding risk ratio for antibiotic usage was 0.56 (95%CI 0.27 to 1.16, p = 0.120).' },
      { es: 'Límite: es un estudio pequeño. Analizó 24 niños con pidotimod y 25 con placebo, todos sanos.', literal: '24 children who received Pidotimod and 25 who received placebo' },
      { es: 'En el ensayo de Italia se dieron 400 mg dos veces al día, los últimos 10 días de cada mes, de octubre a abril.', literal: 'either Pidotimod 400 mg per os or placebo twice daily for the last 10 days of each month from October 2013 to April 2014' },
    ],
  },
  p18: {
    cita: 'Namazova-Baranova LS, Alekseeva AA, Kharit SM, Kozhevnikova TN, Taranushenko TE, Tuzankina IA, et al. Efficacy and safety of pidotimod in the prevention of recurrent respiratory infections in children: a multicentre study. Int J Immunopathol Pharmacol. 2014;27(3):413-9. doi:10.1177/039463201402700311. PMID: 25280032.',
    url: 'https://pubmed.ncbi.nlm.nih.gov/25280032/',
    solo_resumen: true,
    dice: [
      { es: 'Ensayo en 5 centros de Rusia con 157 niños que se enfermaban a menudo.', literal: 'One hundred and fifty-seven ailing children were enrolled and assigned to two arms' },
      { es: 'A los 6 meses tuvo alguna infección el 92,3 % de los niños con pidotimod y el 100 % del grupo control (Rusia).', literal: 'ARIs had developed in 72 children (92.3%) in the main group and in 79 patients (100%) in the control group' },
      { es: 'Los autores de Rusia lo presentan como favorable, con menos recurrencia en un periodo de 3 meses.', literal: 'led to improvement/reduction in the rate of acute respiratory infection recurrence in ailing children within a 3-month period' },
      { es: 'Límite: casi todos los niños se enfermaron en los dos grupos. El resumen habla de un grupo control, no de placebo.', literal: 'a main pidotimod treatment group or a control group' },
      { es: 'Conflicto de interés: uno de los autores firma desde el departamento científico del laboratorio titular de la ficha italiana.', literal: 'Scientific Department, Polichem SA' },
    ],
  },
  p19: {
    cita: 'Deglurkar R, Mathew JL, Singh M. Efficacy and safety of pidotimod in persistent asthma: a randomized triple-blinded placebo-controlled trial. Indian Pediatr. 2022;59(3):201-5. PMID: 35014615.',
    url: 'https://pubmed.ncbi.nlm.nih.gov/35014615/',
    solo_resumen: true,
    dice: [
      { es: 'Ensayo triple ciego de la India con 79 niños de 5 a 12 años con asma persistente.', literal: '79 children (5-12 years) with newly diagnosed persistent asthma' },
      { es: 'Agregar pidotimod durante 8 semanas al corticoide inhalado no mejoró el control del asma frente a placebo.', literal: 'Addition of pidotimod for 8 weeks to standard ICS therapy did not enhance asthma control compared to placebo.' },
      { es: 'El flujo espiratorio máximo mejoró 13,0 % con pidotimod y 17,7 % con placebo, sin diferencia demostrada.', literal: 'was 13.0% (0.8%, 28.3%) in pidotimod group (n=35) vs 17.7% (4.3%, 35.2%) in placebo group (n=35) (P=0.69)' },
      { es: 'En el ensayo de asma se dieron 7 ml dos veces al día por 15 días y luego 7 ml una vez al día por 45 días.', literal: 'Children received 7 mL twice-a-day for 15 day, followed by 7 mL once-a-day for 45 days of either pidotimod (n=39) or placebo (n=40).' },
      { es: 'Límite: es un solo hospital y mide asma, no infecciones respiratorias recurrentes.', literal: 'Allergy and Asthma Clinic, Department of Pediatrics, at a tertiary care hospital' },
    ],
  },
  p20: {
    cita: 'Buendía JA, Guerrero Patiño D, Lindarte EF. Podotimod in pediatric recurrent respiratory tract infections: a cost-utility analysis. BMC Pulm Med. 2022;22(1):244. doi:10.1186/s12890-022-02029-4. PMID: 35739542.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9219210/',
    dice: [
      { es: 'Los costos sí son de Colombia: vienen de 275 pacientes hospitalizados, de estudios de neumonía y bronquiolitis.', literal: 'based on information obtained from 275 patients hospitalized' },
      { es: 'Un modelo económico para Colombia, con un horizonte de 6 meses, calculó un costo por paciente de 797 dólares con pidotimod y 1175 dólares con placebo.', literal: 'The expected annual cost per patient with PDT was US$797 (CI 95% US$794–US$801) and with placebo was US$1175 (CI 95% US$1169–US$1181).' },
      { es: 'Contradicción: el texto llama «anual» a ese costo, pero el modelo solo mira 6 meses.', literal: 'The time horizon defined was six months.' },
      { es: 'En el modelo de Colombia, la diferencia en años de vida ajustados por calidad fue mínima: 0,95 con pidotimod y 0,94 con placebo.', literal: 'The QALYs per person estimated with PDT was 0.95 (CI 95% 0.94–0.95) and with placebo was 0.94 (CI 95% 0.94–0.94).' },
      { es: 'Límite: es un modelo, no un ensayo. El riesgo y la calidad de vida no vienen de población colombiana.', literal: 'Some inputs they do not come from Colombian population, such as risk, utilities, transition probabilities and were extracted from the literature.' },
      { es: 'Límite: la eficacia del modelo sale del metaanálisis de Niu, con sus mismos problemas de calidad.', literal: 'A total of 29 RCTs consisting of 4344 pediatric patients were included in this meta-analysis.' },
      { es: 'Los autores dicen que en Colombia no hay datos sobre la frecuencia de neumonía recurrente en estos niños.', literal: 'In Colombia there is no data on the frequency of recurrent pneumonia in the study population.' },
      { es: 'Los autores pagaron el estudio y declararon no tener conflictos de interés.', literal: 'This study was supported by the own funding of the authors.' },
    ],
  },
  p21: {
    cita: 'Organización Mundial de la Salud. Pneumonia in children [hoja informativa]. Ginebra: OMS [consultado el 31 de diciembre de 2026].',
    url: 'https://www.who.int/news-room/fact-sheets/detail/pneumonia',
    dice: [
      { es: 'Según la OMS, la medida más eficaz para prevenir la neumonía es vacunar contra Hib, neumococo, sarampión y tosferina.', literal: 'Immunization against Hib, pneumococcus, measles and whooping cough (pertussis) is the most effective way to prevent pneumonia.' },
      { es: 'La OMS aconseja lactancia materna exclusiva los primeros 6 meses para reforzar las defensas del niño.', literal: 'Adequate nutrition is key to improving children\'s natural defences, starting with exclusive breastfeeding for the first 6 months of life.' },
      { es: 'La OMS cuenta entre los factores del ambiente que aumentan el riesgo de neumonía el humo de la cocina con leña, las viviendas llenas y el tabaquismo de los padres.', literal: 'The following environmental factors also increase a child\'s susceptibility to pneumonia: indoor air pollution caused by cooking and heating with biomass fuels (such as wood or dung) living in crowded homes parental smoking.' },
      { es: 'Límite: esta hoja de la OMS habla de neumonía, no de todas las infecciones respiratorias recurrentes.', literal: 'Preventing pneumonia in children is an essential component of a strategy to reduce child mortality.' },
    ],
  },
  p22: {
    cita: 'PLM México. Información para prescribir de pidotimod en tabletas y solución oral, ficha de un producto comercial. Ciudad de México: PLM [consultado el 31 de diciembre de 2026]. Compendio comercial; no es documento de la COFEPRIS.',
    url: 'https://www.medicamentosplm.com/Home/productos/adimod_soluci%C3%B3n/12/101/6142/146',
    urlConMarca: true, // la dirección lleva una marca: no se imprime en las láminas
    dice: [
      { es: 'Fase aguda en niños, según la ficha de México: un frasco de 400 mg dos veces al día, durante 15 días.', literal: 'Dosis en Ancianos y niños: Un frasco monodosis de 400 mg, dos veces al día, dos horas antes o dos horas después de los alimentos, durante 15 días.' },
      { es: 'Fase de prevención en niños, según la ficha de México: un frasco de 400 mg una vez al día, durante 60 días.', literal: 'Ancianos y niños: Un frasco monodosis de 400 mg, una vez al día, dos horas antes o dos horas después de los alimentos, durante 60 días.' },
      { es: 'En México se toma dos horas antes o dos horas después de los alimentos. La comida puede bajar el aprovechamiento hasta en 50 %.', literal: 'con alimentos se traduce en un retardo en la absorción del medicamento y reducción de su biodisponibilidad hasta del 50%.' },
      { es: 'La ficha de México no permite darlo junto con un tratamiento inmunosupresor.', literal: 'No debe administrarse simultáneamente en el tratamiento inmunosupresor, ni en pacientes con hipersensibilidad conocida al producto.' },
      { es: 'La ficha de México no lo recomienda en el primer trimestre del embarazo.', literal: 'no se recomienda durante el primer trimestre del embarazo.' },
      { es: 'La ficha de México recomienda no darlo durante la lactancia.', literal: 'se recomienda no sea administrado durante la lactancia.' },
      { es: 'La propia ficha de México dice que el mecanismo de acción se desconoce. Supone que actúa a través de los linfocitos.', literal: 'Su mecanismo de acción se desconoce, pero se supone que actúa' },
      { es: 'La ficha de México dice que no tiene una acción antimicrobiana propia.', literal: 'no se debe a una propiedad antimicrobiana intrínseca del Pidotimod' },
    ],
  },
  p23: {
    cita: 'Xu B, Li X, Hu S, Bao Y, Chen F, Chen Z, et al. Safety and efficacy of Yupingfeng granules in children with recurrent respiratory tract infection: a randomized clinical trial. Pediatr Investig. 2022;6(2):75-84. doi:10.1002/ped4.12326. PMID: 35774519.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9218971/',
    solo_resumen: true,
    dice: [
      { es: 'Ensayo doble ciego en 13 hospitales de China, en niños de 2 a 6 años. Se diseñó para probar otro producto, y el pidotimod era el comparador.', literal: 'YPF granules were noninferior to the active control drug pidotimod oral solution' },
      { es: 'En el seguimiento de un año volvió a lo normal el 67,15 % con pidotimod y el 38,81 % con placebo.', literal: 'the proportion of RRTI returning to normal standard level was 73.13%, 67.15%, and 38.81% with YPF, pidotimod, and placebo, respectively' },
    ],
  },
  p24: {
    cita: 'Agenzia Italiana del Farmaco. Foglio illustrativo: informazioni per il paziente. Pidotimod 800 mg granulato per soluzione orale e 400 mg soluzione orale. Roma: AIFA; revisión de mayo de 2022 [consultado el 31 de diciembre de 2026].',
    url: 'https://api.aifa.gov.it/aifa-bdf-eif-be/1.0.0/organizzazione/2513/farmaci/27633/stampati?ts=FI',
    dice: [
      { es: 'Prospecto italiano: si se olvida una dosis, no se toma una doble para compensar.', literal: 'Non prenda una dose doppia per compensare la dimenticanza della dose.' },
      { es: 'Prospecto italiano: si se toma de más, se habla de inmediato con el médico.', literal: 'contatti immediatamente il suo medico' },
      { es: 'Poco comunes, hasta 1 persona de cada 100: dolor abdominal, diarrea y erupción en la piel.', literal: 'Effetti non comuni (possono interessare fino ad 1 persona su 100)' },
      { es: 'Sin frecuencia conocida: náuseas, vómito, dolor de cabeza, mareo, sueño, presión en el pecho, palpitaciones y fiebre, entre otros.', literal: 'Effetti non noti (la frequenza non può essere valutata sulla base dei dati disponibili)' },
    ],
  },
  p25: {
    cita: 'Respuesta inmunitaria. MedlinePlus enciclopedia médica. Bethesda (MD): Biblioteca Nacional de Medicina de EE. UU.; revisado el 20 de enero de 2026 [consultado el 31 de diciembre de 2026].',
    url: 'https://medlineplus.gov/spanish/ency/article/000821.htm',
    dice: [
      { es: 'La inmunidad innata es el sistema de defensas con el que se nace. Protege contra todos los antígenos, sin distinguirlos.', literal: 'La inmunidad innata, o inespecífica, es un sistema de defensas con el cual usted nació y que lo protege contra todos los antígenos.' },
      { es: 'La piel, el moco, la tos y el ácido del estómago son la primera línea de defensa.', literal: 'Estas barreras forman la primera línea de defensa en la respuesta inmunitaria.' },
      { es: 'Lo que traspasa las barreras es atacado por otras partes del sistema.', literal: 'Si un antígeno traspasa estas barreras, es atacado y destruido por otras partes del sistema inmunitario.' },
      { es: 'La inmunidad adquirida, o adaptativa, se desarrolla con la exposición a cada antígeno.', literal: 'Es la inmunidad que se desarrolla con la exposición a diversos antígenos.' },
      { es: 'Algunas células guardan memoria y la próxima respuesta es más rápida.', literal: 'Esto permite responder más rápida y eficientemente la próxima vez' },
      { es: 'Las vacunas provocan inmunidad adquirida sin pasar primero por la infección.', literal: 'Las vacunas funcionan provocando inmunidad adquirida sin necesidad de tener la infección primero.' },
    ],
  },
  p26: {
    cita: 'National Health Service. Anaphylaxis. Londres: NHS; revisado el 21 de junio de 2023 [consultado el 31 de diciembre de 2026].',
    url: 'https://www.nhs.uk/conditions/anaphylaxis/',
    dice: [
      { es: 'Es una emergencia si se hinchan de repente los labios, la boca, la garganta o la lengua.', literal: 'your lips, mouth, throat or tongue suddenly become swollen' },
      { es: 'Es una emergencia si cuesta respirar.', literal: 'breathing very fast or struggling to breathe' },
      { es: 'Es una emergencia si la persona se desmaya y no despierta.', literal: 'someone faints and cannot be woken up' },
    ],
  },
  p27: {
    cita: 'National Health Service. Henoch-Schönlein purpura (HSP). Londres: NHS; revisado el 18 de octubre de 2023 [consultado el 31 de diciembre de 2026].',
    url: 'https://www.nhs.uk/conditions/henoch-schonlein-purpura-hsp/',
    dice: [
      { es: 'Las manchas parecen moretones pequeños o puntos de sangre.', literal: 'The spots look like small bruises or blood spots.' },
      { es: 'Salen sobre todo en piernas, nalgas, barriga, pecho o espalda.', literal: 'The rash usually appears on the legs, bottom, tummy, chest or back.' },
      { es: 'Si no se borran al presionar con un vaso y la persona se siente muy mal, por ejemplo con el cuello rígido, es una emergencia.', literal: 'a rash does not fade when a glass is pressed against it and you feel very unwell' },
      { es: 'Esas manchas pueden ser algo grave, como una meningitis.', literal: 'This could be something serious like meningitis.' },
    ],
  },
  p28: {
    cita: 'Marseglia G, Gelardi M, Marchisio P, Santus P, Ucciferri C, Ciprandi G. An Italian multidisciplinary Delphi Consensus on new insights about the clinical relevance of Pidotimod. Multidiscip Respir Med. 2025;20(1):1062. doi:10.5826/mrm.2025.1062. PMID: 41324496.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12732328/',
    dice: [
      { es: 'En 2025, un panel de especialistas italianos votó a favor del pidotimod en infecciones respiratorias recurrentes, en niños y adultos.', literal: 'All the statements obtained full agreement from the panel' },
      { es: 'También votó a favor en usos que Colombia no aprueba, como neumonía e infección urinaria.', literal: 'combined therapy (antibiotics plus pidotimod) for pneumonia, Down syndrome, COVID-19, PFAPA, wheezing, and urinary infections' },
      { es: 'Es una votación: 39 especialistas participaron en la segunda ronda.', literal: '39 panelists participated in the second round' },
      { es: 'Límites que reconocen los autores: criterios arbitrarios para definir el acuerdo y escoger a los participantes, y pocos participantes.', literal: 'the arbitrary criteria to define Consensus and select participants, the lack of validated statements, and the limited number of participants' },
    ],
  },
};
