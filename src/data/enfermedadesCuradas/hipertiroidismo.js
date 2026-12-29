/** Texto con fuentes de /enfermedades/hipertiroidismo. Evidencia: seo/calidad/evidencia/hipertiroidismo.json. Reglas: docs/CALIDAD-CONTENIDO-SALUD.md. */
export default {
  slug: 'hipertiroidismo',
  heroText: 'Por qué la tiroides trabaja de más, cómo se trata y qué señales no pueden esperar, con la fuente al lado de cada dato.',
  enBreve: [
    'El hipertiroidismo es el exceso de hormona tiroidea: la tiroides produce más de la que necesitas [6].',
    'La causa más común es la enfermedad de Graves [6]. Se trata con medicamentos, yodo radiactivo o cirugía [6].',
    'Si tomas metimazol o propiltiouracilo y te da fiebre o dolor de garganta, no tomes ninguna dosis más y ve hoy mismo a urgencias [8][5].',
    'Con hipertiroidismo, la fiebre alta con confusión, agitación o el corazón desbocado es una emergencia: línea 123 [10].',
  ],
  intro: {
    what: 'En el hipertiroidismo sobran T4 y T3, las hormonas que marcan el ritmo del cuerpo. La hipófisis baja la TSH para pedirle que pare, pero la tiroides no obedece [8]. Sin tratamiento puede causar arritmias, coágulos, falla del corazón y huesos frágiles [6].',
    causes: [
      'Enfermedad de Graves: unos anticuerpos estimulan toda la tiroides [8].',
      'Nódulos tóxicos: uno o varios nódulos producen hormona de más [6]. Mira [nódulos tiroideos](/enfermedades/nodulos-tiroideos).',
      'Tiroiditis: la glándula inflamada suelta la hormona guardada. Suele pasar sola en semanas o meses, y a veces deja hipotiroidismo [8].',
      'Demasiada levotiroxina [6].',
      'Exceso de yodo: suplementos, algunos jarabes y medicinas para el corazón [6]. Avisa que tienes hipertiroidismo antes de un examen con contraste yodado [4].',
    ],
    symptoms: [
      'Bajar de peso aunque comas igual o más [6].',
      'Corazón rápido o irregular [6].',
      'Nervios, irritabilidad, mal sueño y cansancio [6].',
      'Temblor en las manos, debilidad, sudor y calor [6].',
      'Reglas más escasas o menos frecuentes [8].',
      'Ir más veces al baño y cuello más grueso [6].',
      'En personas mayores se puede confundir con depresión o demencia [6].',
    ],
    diagnosis: 'Se confirma con sangre: la TSH sale baja y la T4 o la T3 salen altas [8]. Después se busca la causa. Los anticuerpos contra el receptor de TSH (TRAb) confirman Graves; si salen negativos, se puede hacer una gammagrafía [1]. Avisa antes si estás o puedes estar embarazada, o si lactas: se usa otro examen [7]. La ecografía se reserva para cuando se palpa un nódulo [1].',
    treatment: 'Hay tres caminos: se comparan más abajo. Mientras tanto, un betabloqueador puede aliviar el temblor y las palpitaciones en horas, pero no frena la producción de hormona [6]. Avisa si tienes asma [5]. La tiroiditis no se trata con antitiroideos: basta con aliviar los síntomas mientras pasa [1][6]. La dosis la define quien te formula.',
    followUp: 'Con antitiroideos se miden TSH, T4 y T3 cada 6 semanas hasta que la TSH se normalice, y luego la TSH cada 3 meses [1]. Al suspenderlos se sigue vigilando: en las primeras 8 semanas, cada 3 meses durante un año y después una vez al año [1].',
    alarm: [
      'Fiebre, dolor de garganta o llagas en la boca con metimazol o propiltiouracilo: no tomes ninguna dosis más y ve a urgencias hoy para un hemograma [8][5]. No lo reinicies hasta que un médico, con ese resultado, te lo autorice [8]. Puede ser agranulocitosis, una caída grave de las defensas [8].',
      'Piel u ojos amarillos, orina oscura, heces muy claras o dolor en la parte alta derecha del abdomen con esos medicamentos: no tomes más dosis y llama de inmediato a tu médico, porque puede ser el hígado [12][11]. Si no te responden el mismo día, ve a urgencias [12].',
      'Rasquiña sin nada más: llama a tu médico el mismo día [8].',
      'Dolor fuerte y persistente en la boca del estómago: ve a urgencias. El metimazol puede causar pancreatitis y en ese caso se suspende [5].',
      'Latido muy rápido o irregular, mareo fuerte o desmayo [14], o dolor en el pecho [15]: ve a urgencias o llama a la línea 123, aunque no tengas fiebre.',
      'Fiebre alta con confusión, agitación o corazón muy rápido: línea 123. Puede ser una tormenta tiroidea; no esperes a tener todos los síntomas [10].',
      'Si tienes Graves y pierdes visión o empiezas a ver borroso, busca atención urgente: los ojos pueden estar en riesgo [3].',
    ],
    commonMistakes: [
      'Tratar la fiebre en casa con acetaminofén mientras tomas un antitiroideo, sin hacerte el hemograma [8].',
      'Dejar el medicamento cuando te sientes mejor. Los antitiroideos controlan la hormona solo mientras los tomas [8].',
      'Tomar yodo o algas marinas: pueden causar o empeorar el hipertiroidismo [6].',
      'Fumar con Graves: empeora la enfermedad de los ojos [7].',
    ],
    patientRole: 'Lleva escrito el nombre de tu antitiroideo y muéstralo en cualquier urgencia. Pregunta cuál es tu causa y qué opciones tienes.',
  },
  extra: [
    {
      titulo: 'Medicamento, yodo o cirugía: en qué se diferencian',
      parrafos: [
        'No hay un tratamiento único que sea el mejor para todos [8]. En Graves, la guía europea suele empezar con metimazol durante 12 a 18 meses [2]. La inglesa ofrece primero el yodo, salvo embarazo cercano, enfermedad activa de los ojos o sospecha de cáncer [1]. Si el medicamento tiene buenas probabilidades de lograr la remisión, deja elegir entre los dos [1].',
      ],
      tabla: {
        columnas: [
          'Opción',
          'Qué logra',
          'Qué debes saber',
        ],
        filas: [
          [
            'Metimazol (tiamazol)',
            'Frena la producción. Tarda semanas o meses en normalizar la hormona [6].',
            'La agranulocitosis es rara: entre 0,3 y 0,6 % de los casos, casi siempre en las primeras semanas, aunque puede aparecer meses después o al volver a empezarlo [5].',
          ],
          [
            'Propiltiouracilo',
            'Frena la producción, como el metimazol.',
            'Puede causar daño grave del hígado, por eso no es la primera opción fuera de los primeros 3 meses del embarazo [11].',
          ],
          [
            'Yodo radiactivo',
            'Destruye las células que producen de más [8]. Casi todas las personas terminan con hipotiroidismo [6].',
            'No se usa en embarazo ni lactancia [6]. Tampoco con enfermedad de los ojos activa o grave: puede empeorarla [2][1]. Después se limita el contacto con otras personas por unas semanas, sobre todo con niños y embarazadas, y los hombres también aplazan la paternidad [9][1].',
          ],
          [
            'Cirugía',
            'Quita la tiroides o el nódulo. Sirve si hay compresión o sospecha de cáncer [1].',
            'Sin tiroides, tomarás levotiroxina de por vida [6]. Busca un cirujano con mucha experiencia en tiroides [2].',
          ],
        ],
      },
      puntos: [
        'Lo que sigue a la cirugía o al yodo: [vivir sin tiroides](/enfermedades/vivir-sin-tiroides).',
      ],
    },
    {
      titulo: 'Embarazo y lactancia',
      parrafos: [
        'Mientras tomes metimazol, usa un método anticonceptivo efectivo si puedes quedar embarazada [5]. Si tienes un retraso, hazte la prueba de una vez. Si quieres un embarazo, consúltalo antes: se suele cambiar a propiltiouracilo al planearlo y en los primeros 3 meses [2][13].',
        'Con los dos son raras las malformaciones, pero el riesgo es algo mayor con metimazol [12]. Preocupa más en el primer trimestre y a dosis altas [5]. El propiltiouracilo puede causar problemas graves del hígado en la embarazada [11].',
        'Si ya estás embarazada, llama hoy a tu médico y no suspendas nada por tu cuenta. La excepción son las señales de alarma: con fiebre, dolor de garganta o piel amarilla no tomes más dosis y busca atención hoy mismo [12]. Sin tratar, el hipertiroidismo puede causar pérdida del embarazo, parto prematuro y preeclampsia [12]. Los controles de tiroides son cada 2 a 4 semanas en la primera mitad y luego cada 4 a 8 [13].',
        'Si tuviste Graves y te trataron con yodo o cirugía, cuéntalo en el embarazo aunque hoy tomes levotiroxina: los anticuerpos pueden llegar al bebé [12].',
        'Después del yodo radiactivo, el embarazo se aplaza al menos 6 a 12 meses [9]. Con metimazol se puede lactar si la dosis es baja [5].',
      ],
    },
    {
      titulo: 'Los ojos y la tormenta tiroidea',
      parrafos: [
        'Más de 1 de cada 3 personas con Graves tiene síntomas en los ojos: ardor, hinchazón, ojos salidos, molestia con la luz o visión doble [7]. La mayoría de los casos son leves [7].',
        'La tormenta tiroidea es rara y muy grave: en los estudios mueren entre 8 y más de 30 de cada 100 personas [4]. La puede desencadenar una infección, una cirugía, el parto o un contraste yodado [4]. Dejar el medicamento aumenta el riesgo [4]. Rara vez aparece una semana o más después del yodo radiactivo [10].',
      ],
    },
  ],
  learningPath: [
    {
      step: 1,
      title: 'Comprende tu diagnóstico',
      desc: 'Aprende qué es el hipertiroidismo, sus causas y cómo afecta tu cuerpo.',
      link: '/enfermedades/hipertiroidismo#introduccion',
    },
    {
      step: 2,
      title: 'Conoce tus opciones de tratamiento',
      desc: 'Entiende los medicamentos antitiroideos, el yodo radiactivo y la cirugía.',
      link: '/articulos',
    },
    {
      step: 3,
      title: 'Aprende a cuidar tu alimentación',
      desc: 'Aprende a comer completo y a evitar el exceso de yodo.',
      link: '/feliz-sin-tiroides#ebooks',
    },
    {
      step: 4,
      title: 'Maneja tus emociones',
      desc: 'El hipertiroidismo afecta el ánimo. Aprende estrategias para manejarlo.',
      link: '/feliz-sin-tiroides#ebooks',
    },
    {
      step: 5,
      title: 'Prepárate para la vida después del tratamiento',
      desc: 'Si recibes yodo o cirugía, aprende cómo será tu vida con levotiroxina.',
      link: '/feliz-sin-tiroides#ebooks',
    },
  ],
  faqs: [
    {
      q: '¿El hipertiroidismo se cura?',
      a: 'Depende de la causa. En algunas personas con Graves mejora y el medicamento se puede suspender [8]. Puede volver, y entonces se recomienda un tratamiento definitivo: yodo o cirugía [2][1]. Los nódulos tóxicos no remiten con medicamentos [8].',
    },
    {
      q: '¿Me deben hacer hemograma y pruebas del hígado cada mes?',
      a: 'Se piden antes de empezar [1]. Después, NICE recomienda repetirlos solo si hay síntomas sospechosos [1]. La ficha técnica del tiamazol sí aconseja vigilar el hemograma y, en los primeros meses, el hígado [5]. Un hemograma normal del mes pasado no descarta el problema si hoy tienes fiebre.',
    },
    {
      q: '¿Voy a subir de peso con el tratamiento?',
      a: 'Puede pasar, porque el cuerpo deja de gastar energía de más [5]. No es razón para dejarlo.',
    },
    {
      q: '¿En qué se diferencia del hipotiroidismo?',
      a: 'En el hipertiroidismo sobra hormona; en el hipotiroidismo falta. Los comparamos en [diferencias entre hipotiroidismo e hipertiroidismo](/articulos/diferencia-hipotiroidismo-e-hipertiroidismo).',
    },
  ],
  seo: {
    title: 'Hipertiroidismo: síntomas, causas y tratamiento',
    description: 'Qué es el hipertiroidismo, por qué aparece, cómo se confirma, opciones de tratamiento y las señales de alarma si tomas metimazol o estás embarazada.',
  },
  fuentes: [
    {
      texto: 'National Institute for Health and Care Excellence (NICE). Thyroid disease: assessment and management. Guía NG145. Londres: NICE; 2019, actualizada en 2023.',
      url: 'https://www.nice.org.uk/guidance/ng145/chapter/Recommendations',
    },
    {
      texto: 'Kahaly GJ, et al. 2018 European Thyroid Association guideline for the management of Graves’ hyperthyroidism. Eur Thyroid J. 2018;7(4):167-186.',
      url: 'https://pubmed.ncbi.nlm.nih.gov/30283735/',
    },
    {
      texto: 'Burch HB, et al. Management of thyroid eye disease: consenso de la American Thyroid Association y la European Thyroid Association. Thyroid. 2022;32(12):1439-1470.',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9807259/',
    },
    {
      texto: 'Taylor P, et al. Management of thyroid emergencies: joint consensus statement on management of thyroid storm. European Thyroid Association, British Thyroid Association y Society for Endocrinology. Eur Thyroid J. 2026;15(4). doi:10.1530/ETJ-26-0043.',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC13506520/',
    },
    {
      texto: 'Agencia Española de Medicamentos (AEMPS). Ficha técnica de Tirodril (tiamazol), revisión de febrero de 2020. CIMA.',
      url: 'https://cima.aemps.es/cima/dochtml/ft/84928/FT_84928.html',
    },
    {
      texto: 'National Institute of Diabetes and Digestive and Kidney Diseases (NIDDK). Hyperthyroidism (Overactive Thyroid). Bethesda: NIH; 2021.',
      url: 'https://www.niddk.nih.gov/health-information/endocrine-diseases/hyperthyroidism',
    },
    {
      texto: 'National Institute of Diabetes and Digestive and Kidney Diseases (NIDDK). Graves’ Disease. Bethesda: NIH; 2021.',
      url: 'https://www.niddk.nih.gov/health-information/endocrine-diseases/graves-disease',
    },
    {
      texto: 'American Thyroid Association. Hyperthyroidism. Información para pacientes.',
      url: 'https://www.thyroid.org/hyperthyroidism/',
    },
    {
      texto: 'American Thyroid Association. Radioactive Iodine. Información para pacientes.',
      url: 'https://www.thyroid.org/radioactive-iodine/',
    },
    {
      texto: 'MedlinePlus, National Library of Medicine. Thyroid storm. Bethesda: NIH; 2026.',
      url: 'https://medlineplus.gov/ency/article/000400.htm',
    },
    {
      texto: 'MedlinePlus, National Library of Medicine. Propylthiouracil: información del medicamento (AHFS). Bethesda: NIH; 2017.',
      url: 'https://medlineplus.gov/druginfo/meds/a682465.html',
    },
    {
      texto: 'National Institute of Diabetes and Digestive and Kidney Diseases (NIDDK). Thyroid Disease & Pregnancy. Bethesda: NIH; 2017.',
      url: 'https://www.niddk.nih.gov/health-information/endocrine-diseases/pregnancy-thyroid-disease',
    },
    {
      texto: 'Athanasiadou KI, et al. Comparación de las guías de tiroides y embarazo del RCOG (2025) y la ATA (2026). Editorial. Case Rep Womens Health. 2026;51:e00827.',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC13542375/',
    },
    {
      texto: 'MedlinePlus, National Library of Medicine. Hyperthyroidism. Bethesda: NIH; 2026.',
      url: 'https://medlineplus.gov/ency/article/000356.htm',
    },
    {
      texto: 'Centers for Disease Control and Prevention. About Heart Attack Symptoms, Risk, and Recovery. Atlanta: CDC; 2026.',
      url: 'https://www.cdc.gov/heart-disease/about/heart-attack.html',
    },
  ],
  cambios: [
    'Fiebre o dolor de garganta con antitiroideos: ya pedía reportarlos de inmediato. Se agrega no tomar más dosis, ir a urgencias por un hemograma y no reiniciar sin autorización [8].',
    'Hígado: ya nombraba el daño hepático y pedía reportar la ictericia. Se agregan más señales, suspender y llamar de inmediato [12][11], y que el propiltiouracilo tiene un riesgo grave [11].',
    'Decía que los controles de laboratorio eran «obligatorios». NICE pide hemograma e hígado antes de empezar y luego solo si hay sospecha [1]; la ficha técnica del tiamazol aconseja vigilar el hemograma y, los primeros meses, el hígado [5]. Se cuentan las dos posturas.',
    'Embarazo: no se trataba. Se agregan anticoncepción y malformaciones [5][12], el cambio a propiltiouracilo [2][13], los controles y el aviso si hubo Graves [12].',
    'Ojos: ya nombraba los ojos saltones o irritados en Graves. Se agregan qué tan frecuente es, el cigarrillo y cuándo es urgente [7][3].',
    'Se agregaron la tormenta tiroidea [10][4] y la pancreatitis con metimazol [5].',
    'Alimentos: se quitó evitar la «sal sin yodar que no especifique contenido»; es contradictorio y no tiene fuente. Se quitó también la pregunta sobre alimentos: lo del yodo y las algas quedó en los errores frecuentes. El paso 3 de la ruta ya no habla de alimentos que «pueden ayudar a tu bienestar».',
    'Ejercicio: se quitó la respuesta que pedía consultar al médico y evitar el ejercicio intenso hasta que lo autorizara. Era un consejo prudente, pero no se encontró una fuente.',
    'Efectos menores de los antitiroideos (erupción y dolor articular): se quitaron para dar espacio a los graves.',
  ],
};
