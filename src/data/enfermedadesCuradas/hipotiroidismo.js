/** Texto con fuentes de /enfermedades/hipotiroidismo. Evidencia: seo/calidad/evidencia/hipotiroidismo.json. Reglas: docs/CALIDAD-CONTENIDO-SALUD.md. */
export default {
  slug: 'hipotiroidismo',
  heroText: 'Qué es, cómo se confirma, cómo se trata y qué cambia en el embarazo, con la fuente al lado de cada dato.',
  enBreve: [
    'El hipotiroidismo es la falta de hormona tiroidea: la tiroides no produce la que tu cuerpo necesita [4].',
    'No se diagnostica solo por los síntomas [4]. Se confirma con una muestra de sangre: TSH y, si sale alta, T4 libre [1].',
    'El tratamiento de primera elección es la levotiroxina [1]. La mayoría la toma de por vida [5].',
    'Si la tomas y la prueba de embarazo sale positiva, no la suspendas y llama a tu médico ese mismo día: muchas mujeres necesitan más dosis [4].',
  ],
  intro: {
    what: 'La tiroides es una glándula del cuello que fabrica dos hormonas, T4 y T3. Cuando faltan, muchas funciones del cuerpo se vuelven más lentas [4]. La hipófisis, una glándula de la cabeza, lo nota y sube la TSH para pedirle más hormona a la tiroides [7]. Por eso una TSH alta suele indicar una tiroides que trabaja poco.',
    causes: [
      'Tiroiditis de Hashimoto, una enfermedad autoinmune. Es la causa más común [4]. La explicamos en [Hashimoto](/enfermedades/hashimoto).',
      'Cirugía. Si te quitan toda la tiroides, siempre aparece [4].',
      'Yodo radiactivo. Después de recibirlo, lo probable es que aparezca con el tiempo [4].',
      'Algunos medicamentos, como el litio y la amiodarona [5].',
      'Con menos frecuencia, exceso o falta de yodo, o un problema de la hipófisis [4].',
      'También se puede nacer con él [4].',
    ],
    symptoms: [
      'Cansancio, aumento de peso y poca tolerancia al frío [4].',
      'Dolor en músculos y articulaciones y piel seca [4]. Caída del pelo y uñas quebradizas [5].',
      'Estreñimiento [5].',
      'Menstruaciones abundantes o irregulares, o dificultad para quedar embarazada [4].',
      'Pulso lento y depresión [4].',
      'A veces no notas nada durante meses o años, porque avanza despacio [4].',
    ],
    diagnosis: 'En adultos se empieza por la TSH. Si está alta, en la misma muestra se mide la T4 libre [1]. En niños, o si se sospecha un problema de la hipófisis, se miden las dos desde el comienzo [1]. Los anticuerpos TPO ayudan a saber si la causa es autoinmune; en adultos no hace falta repetirlos [1]. Avisa si tomas biotina, un suplemento para pelo y uñas, porque puede alterar el resultado [1]. Suspéndela al menos 2 días antes del examen [14]. Para leer tu resultado, mira [TSH y T4 libre](/articulos/tsh-y-t4-libre).',
    treatment: 'La levotiroxina repone la T4 que falta. Se toma en ayunas: al menos 30 minutos antes de comer, e idealmente 60 minutos antes del desayuno, o al acostarte, 3 horas o más después de la cena [2]. Si tienes 65 años o más, o una enfermedad del corazón, se empieza con una dosis baja y se sube poco a poco: cuéntalo antes de empezar [1][5]. La T3 (liotironina) no se ofrece de rutina y el extracto natural de tiroides no se recomienda: no hay pruebas suficientes de que sean mejores, y sus riesgos a largo plazo no se conocen bien [1]. La dosis la define quien te formula.',
    followUp: 'El primer control de sangre suele ser entre 6 y 8 semanas después de empezar, y cada cambio de dosis lleva otro [4]. En adultos, la TSH se puede medir cada 3 meses hasta que se estabilice, y después una vez al año [1]. Los síntomas pueden tardar semanas o meses en mejorar [1].',
    alarm: [
      'Llama a la línea 123 si alguien con hipotiroidismo está confundido, no responde, respira muy poco o tiene el cuerpo frío [5]. Puede ser un coma mixedematoso, una emergencia que se trata en el hospital [5].',
      'Ese cuadro es raro. Lo puede desencadenar una infección, el frío intenso, algunos medicamentos o dejar la levotiroxina [5][4].',
      'Dolor en el pecho, falta de aire o latido muy rápido o irregular mientras tomas levotiroxina: ve a urgencias o llama a la línea 123 [6]. Con palpitaciones leves o temblor, llama a tu médico el mismo día [6].',
    ],
    commonMistakes: [
      'Dejar la pastilla porque ya te sientes bien [5].',
      'Tomarla con hierro, calcio, multivitamínicos o antiácidos con aluminio o magnesio. Sepáralos al menos 4 horas [5][2].',
      'Subir la dosis para adelgazar. No es para eso [6]. El exceso puede causar una arritmia (fibrilación auricular) u osteoporosis [4].',
      'Cambiar de marca por tu cuenta. Si el cambio es inevitable, se miden TSH y T4 libre a las 6 semanas [2].',
      'Tomar yodo o algas marinas por tu cuenta: pueden empeorar el hipotiroidismo [4]. La sal en Colombia ya viene yodada [12]. El embarazo es la excepción: ahí se necesita más yodo [4].',
    ],
    patientRole: 'Toma la levotiroxina siempre de la misma forma y guarda todos tus resultados de TSH en un solo lugar. Lleva a cada control la lista de medicamentos y suplementos. Antes de suspender, cambiar o doblar algo, pregunta.',
  },
  extra: [
    {
      titulo: 'Cómo se leen juntas la TSH y la T4 libre',
      parrafos: [
        'Es una orientación. Usa el rango de referencia que imprime tu laboratorio. En el embarazo el rango es otro [13]. En mayores de 70 años que ya toman levotiroxina se acepta un rango de TSH más amplio [2].',
      ],
      tabla: {
        columnas: [
          'Resultado',
          'Qué suele significar',
        ],
        filas: [
          [
            'TSH alta y T4 libre baja',
            'Hipotiroidismo claro. Se trata con levotiroxina [3].',
          ],
          [
            'TSH alta y T4 libre normal',
            'Hipotiroidismo subclínico. En adultos, se trata según cuánto suba la TSH, la edad y los síntomas [1]. En el embarazo es distinto: lee abajo.',
          ],
          [
            'TSH baja o normal y T4 libre baja',
            'Puede ser un problema de la hipófisis. Consulta pronto [1].',
          ],
          [
            'TSH baja y T4 libre alta',
            'Sobra hormona. Puede ser hipertiroidismo [7]. Si tomas levotiroxina, puede ser una dosis demasiado alta [1].',
          ],
        ],
      },
    },
    {
      titulo: 'Hipotiroidismo subclínico: cuándo se trata',
      parrafos: [
        'Si estás embarazada o buscas estarlo y tu TSH salió alta, pide cita ya, sin esperar los plazos de abajo. El examen se repite en unas 3 semanas y a veces se trata [13][3]. En niños los límites también son otros [1].',
        'En los demás adultos se considera tratar cuando la TSH está en 10 o más en dos exámenes separados por 3 meses [1]. Si las dos veces está alta, pero por debajo de 10, en menores de 65 años con síntomas se puede hacer una prueba de 6 meses [1]. Si la TSH se normaliza y sigues igual, se considera suspenderla [1].',
        'Tratar a todos no ayuda: en 21 estudios con adultos no embarazadas, la hormona no mejoró ni la calidad de vida ni los síntomas [10]. Más detalles en [hipotiroidismo subclínico](/articulos/hipotiroidismo-subclinico).',
      ],
    },
    {
      titulo: 'Si estás embarazada o buscas estarlo',
      parrafos: [
        'En los primeros 3 meses el bebé depende de tu hormona tiroidea [11]. Sin tratar, el hipotiroidismo puede causar pérdida del embarazo o preeclampsia y afectar el desarrollo del cerebro del bebé [11].',
        'No suspendas la levotiroxina ni tu vitamina prenatal [9][11]. Si la prenatal trae hierro o calcio, tómala al menos 4 horas después de la levotiroxina [5]. Si tomas T3 o extracto de tiroides, avisa antes de buscar el embarazo: se recomienda cambiar a levotiroxina sola [3].',
        'La mayoría de las mujeres que ya la tomaban necesita más dosis [3]. Llama el mismo día de la prueba positiva. Mejor aún: antes de buscar el embarazo, acuerda con tu médico qué harás con la dosis ese día.',
        'La meta es una TSH dentro del rango normal. Se puede buscar por debajo de 2,5 para tener un margen de seguridad [3]. El control se repite cada 4 a 6 semanas en la primera mitad del embarazo y al menos una vez después de la semana 30 [11]. Después del parto se puede volver a la dosis anterior, con un control a las 6 semanas [3].',
      ],
    },
  ],
  faqs: [
    {
      q: '¿El hipotiroidismo se cura?',
      a: 'Casi nunca: la levotiroxina lo controla, pero no lo cura [6]. Algunos casos son pasajeros, como el que aparece después del parto [11]. Eso lo confirma tu médico: no suspendas la pastilla para probar.',
    },
    {
      q: 'Olvidé la pastilla de hoy, ¿qué hago?',
      a: 'Tómala cuando te acuerdes. Si ya casi toca la siguiente, salta la olvidada y nunca tomes doble [6].',
    },
    {
      q: '¿Voy a subir mucho de peso?',
      a: 'Por la tiroides, casi siempre poco: entre 2 y 5 kilos, y la mayor parte es agua y sal [8]. Con la tiroides ya controlada, subes o bajas de peso igual que cualquier persona [8].',
    },
    {
      q: 'Mi TSH ya está bien y sigo cansado, ¿por qué?',
      a: 'Puede haber otra causa, como otra enfermedad o el estado de ánimo [2]. Con la TSH en la meta, los ajustes mínimos de dosis para sentirse mejor o bajar de peso no han mostrado utilidad [2]. Pide que busquen otras causas.',
    },
    {
      q: '¿Puedo tomarla con tinto?',
      a: 'Mejor no: deja pasar 1 hora entre la levotiroxina y el café [2]. La soya, el calcio y la toronja también pueden reducir su absorción [2]. La lista completa está en [alimentos, suplementos y levotiroxina](/articulos/alimentos-suplementos-levotiroxina).',
    },
    {
      q: '¿Puedo lactar si tomo levotiroxina?',
      a: 'Sí. El tratamiento debe continuar durante la lactancia [9][11].',
    },
  ],
  seo: {
    title: 'Hipotiroidismo: síntomas, TSH, tratamiento y embarazo',
    description: 'Qué es el hipotiroidismo, qué síntomas da, cómo se confirma con TSH y T4 libre, cómo se toma la levotiroxina y qué cambia si estás embarazada.',
  },
  fuentes: [
    {
      texto: 'National Institute for Health and Care Excellence (NICE). Thyroid disease: assessment and management. Guía NG145. Londres: NICE; 2019, actualizada en 2023.',
      url: 'https://www.nice.org.uk/guidance/ng145/chapter/Recommendations',
    },
    {
      texto: 'Centanni M, et al. Guía de la European Thyroid Association sobre el uso de levotiroxina. Eur Thyroid J. 2025;14(4):e250123.',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12323320/',
    },
    {
      texto: 'Goundan P. 2026 American Thyroid Association guidelines for thyroid disease in pregnancy: hypothyroidism. Resumen de la guía de Korevaar TIM, et al. (Thyroid. 2026;36(5):481-544). Clin Thyroidol Public. 2026;19(11):3-4.',
      url: 'https://thyroid.org/patient-thyroid-information/ct-for-patients/november-2026/vol-19-issue-11-p-3-4',
    },
    {
      texto: 'National Institute of Diabetes and Digestive and Kidney Diseases (NIDDK). Hypothyroidism (Underactive Thyroid). Bethesda: NIH; 2021.',
      url: 'https://www.niddk.nih.gov/health-information/endocrine-diseases/hypothyroidism',
    },
    {
      texto: 'MedlinePlus, National Library of Medicine. Hypothyroidism. Bethesda: NIH; 2026.',
      url: 'https://medlineplus.gov/ency/article/000353.htm',
    },
    {
      texto: 'MedlinePlus, National Library of Medicine. Levothyroxine: información del medicamento (AHFS). Bethesda: NIH.',
      url: 'https://medlineplus.gov/druginfo/meds/a682461.html',
    },
    {
      texto: 'American Thyroid Association. Hyperthyroidism. Información para pacientes.',
      url: 'https://www.thyroid.org/hyperthyroidism/',
    },
    {
      texto: 'American Thyroid Association. Thyroid and Weight. Información para pacientes.',
      url: 'https://www.thyroid.org/thyroid-and-weight/',
    },
    {
      texto: 'Agencia Española de Medicamentos (AEMPS). Ficha técnica de Eutirox (levotiroxina), revisión de julio de 2024. CIMA.',
      url: 'https://cima.aemps.es/cima/dochtml/ft/64014/FT_64014.html',
    },
    {
      texto: 'Feller M, et al. Thyroid hormone therapy and quality of life in subclinical hypothyroidism: revisión sistemática y metaanálisis. JAMA. 2018;320(13):1349-1359.',
      url: 'https://pubmed.ncbi.nlm.nih.gov/30285179/',
    },
    {
      texto: 'National Institute of Diabetes and Digestive and Kidney Diseases (NIDDK). Thyroid Disease & Pregnancy. Bethesda: NIH; 2017.',
      url: 'https://www.niddk.nih.gov/health-information/endocrine-diseases/pregnancy-thyroid-disease',
    },
    {
      texto: 'Vargas-Uricoechea H, et al. Iodine status in the Colombian population and the impact of universal salt iodization. J Nutr Metab. 2019;2019:6239243.',
      url: 'https://pubmed.ncbi.nlm.nih.gov/31061736/',
    },
    {
      texto: 'Athanasiadou KI, et al. Comparación de las guías de tiroides y embarazo del RCOG (2025) y la ATA (2026). Editorial. Case Rep Womens Health. 2026;51:e00827.',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC13542375/',
    },
    {
      texto: 'American Thyroid Association. Thyroid Hormone Treatment. Información para pacientes.',
      url: 'https://www.thyroid.org/thyroid-hormone-treatment/',
    },
  ],
  cambios: [
    'Dosis olvidada: decía tomarla en las primeras horas y, pasado medio día, esperar a la del día siguiente sin duplicar. MedlinePlus dice tomarla al recordarla y saltarla solo si ya casi toca la siguiente; en no duplicar coinciden [6].',
    'Cansancio con TSH normal: entre varias causas, ponía una «dosis no óptima para ti (TSH normal-alta vs normal-baja)». La guía europea de 2025 desaconseja los ajustes mínimos con la TSH en la meta [2]. Se quitó también la falta de hierro o de vitamina D como causa: no está en las fuentes de esta página.',
    'Cambio de marca: ya decía no hacerlo sin consultar. El control pasa de 6-8 semanas a 6 [2].',
    'Controles: decía cada 6-12 meses una vez estable. NICE dice cada 3 meses hasta estabilizarse y luego una vez al año [1].',
    'Suplementos que interfieren: se quitó el zinc, sin fuente. Siguen el calcio, el hierro y los antiácidos con magnesio, a 4 horas [5][2].',
    'Se quitó el interferón de la lista de medicamentos y la dificultad para concentrarse de los síntomas: no aparecen en las fuentes de esta página.',
    'Suspender la levotiroxina: decía que puede causar «complicaciones graves, especialmente en el corazón y el sistema nervioso». Ahora se nombra el coma mixedematoso, que sí tiene fuente [5].',
    'Se agregó lo que no tenía: embarazo [3][11], señales de alarma con la línea 123 [5][6], hipotiroidismo subclínico [1][10], biotina [1][14] e inicio con dosis baja en mayores y enfermos del corazón [1].',
    'La descripción para Google ya no promete «alimentación recomendada».',
  ],
};
