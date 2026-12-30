export default {
  slug: 'tiroides',
  alarma: {
    urgencias: [
      'Fiebre o dolor de garganta fuerte mientras tomas metimazol o propiltiouracilo: no tomes más dosis hasta que un médico lo autorice, y pide un examen de sangre (hemograma) de inmediato [1].',
      'Dolor fuerte en la boca del estómago que no se quita, mientras tomas metimazol: no tomes más dosis y busca atención; puede ser una pancreatitis [7].',
      'Si tienes hipertiroidismo: latidos rápidos e irregulares o mareo fuerte, aunque no tengas fiebre [6]. También fiebre, confusión o mucho sueño, o falta de aire que empieza de repente [2].',
      'Si tienes hipotiroidismo grave o llevas tiempo sin tomar la levotiroxina: cuerpo frío, respiración lenta, confusión, o la persona no responde cuando le hablan [3].',
      'Si tomas levotiroxina: dolor en el pecho, latidos acelerados o irregulares, ronchas, hinchazón o dificultad para respirar. Cualquiera basta [4].',
      'Después de una cirugía de tiroides: el cuello se hincha o te aprieta de golpe, o te cuesta respirar o tragar. Cualquiera basta [5].',
      'Después de una cirugía de tiroides: una convulsión, espasmos en los músculos o dificultad para respirar; el calcio muy bajo puede causarlos [8].',
      'Si tienes enfermedad de Graves: empiezas a perder visión [2][9].',
    ],
    hoy: [
      'Piel u ojos amarillos, orina oscura o picazón mientras tomas metimazol o propiltiouracilo: no tomes otra dosis sin hablar antes con tu médico [1].',
      'Después de una cirugía de tiroides: hormigueo o adormecimiento alrededor de la boca o en los dedos [5], o calambres [8].',
      'Quedaste en embarazo y tomas levotiroxina [4], metimazol o propiltiouracilo: llama de inmediato [1] y no dejes el medicamento por tu cuenta [4][7]. La excepción es si tienes fiebre, dolor de garganta fuerte o la piel amarilla con metimazol o propiltiouracilo: ahí no tomes otra dosis hasta que un médico te diga [1].',
      'Temblor que no controlas, nerviosismo, insomnio o mucho sudor mientras tomas levotiroxina [4].',
      'Si tienes enfermedad de Graves: ves doble, o los ojos te duelen o se irritan más que antes [2].',
    ],
  },
  noEs: 'No es un consultorio ni un servicio de urgencias: nadie en el grupo puede examinarte ni decirte si lo que sientes es grave. Si notas una señal de alarma, busca atención primero y escribe en la comunidad después.',
  fuentes: [
    {
      texto: 'American Thyroid Association. Hyperthyroidism [Internet]. Falls Church (VA): ATA; [citado 29 dic 2026].',
      url: 'https://www.thyroid.org/hyperthyroidism/',
    },
    {
      texto: 'MedlinePlus. Enfermedad de Graves [Internet]. Bethesda (MD): National Library of Medicine; [revisado 25 ene 2026; citado 29 dic 2026].',
      url: 'https://medlineplus.gov/spanish/ency/article/000358.htm',
    },
    {
      texto: 'MedlinePlus. Hipotiroidismo [Internet]. Bethesda (MD): National Library of Medicine; [revisado 19 ago 2026; citado 29 dic 2026].',
      url: 'https://medlineplus.gov/spanish/ency/article/000353.htm',
    },
    {
      texto: 'MedlinePlus. Levotiroxina [Internet]. Bethesda (MD): National Library of Medicine; [revisado 15 feb 2019; citado 29 dic 2026].',
      url: 'https://medlineplus.gov/spanish/druginfo/meds/a682461-es.html',
    },
    {
      texto: 'American Thyroid Association. Post-operative expectations [Internet]. Falls Church (VA): ATA; [citado 29 dic 2026].',
      url: 'https://www.thyroid.org/post-operative-expectations/',
    },
    {
      texto: 'MedlinePlus. Hipertiroidismo [Internet]. Bethesda (MD): National Library of Medicine; [revisado 19 ago 2026; citado 29 dic 2026].',
      url: 'https://medlineplus.gov/spanish/ency/article/000356.htm',
    },
    {
      texto: 'Agencia Española de Medicamentos y Productos Sanitarios. Ficha técnica de tiamazol (metimazol) comprimidos [Internet]. Madrid: AEMPS; [revisada feb 2020; citado 29 dic 2026].',
      url: 'https://cima.aemps.es/cima/dochtml/ft/84928/FT_84928.html',
    },
    {
      texto: 'MedlinePlus. Hipoparatiroidismo [Internet]. Bethesda (MD): National Library of Medicine; [revisado 18 may 2026; citado 29 dic 2026].',
      url: 'https://medlineplus.gov/spanish/ency/article/000385.htm',
    },
    {
      texto: 'Burch HB, et al. Management of thyroid eye disease: consenso de la American Thyroid Association y la European Thyroid Association. Thyroid. 2022;32(12):1439-1470.',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9807259/',
    },
  ],
  cambios: [
    'La página no tenía una lista de señales de alarma con fuentes. Ahora tiene dos: cuándo ir a urgencias y cuándo llamar hoy, cada frase con su fuente.',
    '«Lo que no es» decía: «Si hay dificultad para respirar, dolor en el pecho o pérdida de conciencia, hay que buscar atención médica inmediata». Era correcto pero incompleto: no nombraba la fiebre o el dolor de garganta con metimazol o propiltiouracilo, la pancreatitis por metimazol, la crisis tiroidea, el hipotiroidismo grave, la pérdida de visión en la enfermedad de Graves ni la hinchazón del cuello, las convulsiones o los espasmos después de la cirugía. Esas señales pasaron a la lista de urgencias, con fuente, y «Lo que no es» ya no las repite.',
    'La herramienta de preparar la cita no cambia: no tiene datos clínicos que corregir.',
  ],
};
