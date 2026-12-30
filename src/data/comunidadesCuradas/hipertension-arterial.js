export default {
  slug: 'hipertension-arterial',
  alarma: {
    urgencias: [
      'Tu presión está en 180/120 o más y además tienes dolor de cabeza intenso y repentino, falta de aire, dolor fuerte en el pecho, la espalda o el abdomen, adormecimiento, debilidad, cambios en la visión o dificultad para hablar: no esperes a repetir la toma [1].',
      'De repente: debilidad en la cara, un brazo o una pierna, confusión, dificultad para hablar, entender, ver o caminar, o un dolor de cabeza muy fuerte sin causa conocida [2].',
      'Dolor o presión en el centro del pecho, que puede pasar a los brazos, la mandíbula o la espalda, con o sin falta de aire, náuseas, sudor frío o desmayo [2].',
      'Se te hinchan la cara, los labios, la lengua o la garganta mientras tomas losartán [3] o enalapril: no tomes más dosis y pide ayuda ya, porque puede cerrarse el paso del aire [6]. Es más grave si respiras con ruido, te ahogas o te desmayas [4].',
      'En el embarazo o hasta un año después del parto: dolor de cabeza que no se quita o empeora, luces o manchas en la vista, falta de aire, dolor de barriga fuerte o hinchazón extrema de la cara o las manos [5].',
    ],
    hoy: [
      'Tu presión está en 180/120 o más y no tienes los síntomas de la lista de urgencias: espera 5 minutos, mídela otra vez y, si sigue alta, llama hoy [1].',
      'Quedaste en embarazo y tomas losartán o enalapril: no tomes más dosis y llama de inmediato, porque pueden hacerle un daño grave al bebé [3][6].',
      'Tomas losartán y tienes vómito, diarrea o mareo, o estás bebiendo muy poco. Cualquiera basta: la presión puede bajar demasiado [3].',
      'Se te acabó el medicamento o quieres dejarlo: no lo cortes por tu cuenta, aunque te sientas bien [3]. El metoprolol, si se corta de golpe, puede causar problemas graves del corazón [7].',
    ],
  },
  noEs: 'No es un servicio de urgencias ni un lugar para ajustar tus medicamentos. Si notas una señal de alarma, busca atención primero: en el grupo nadie puede medirte la presión ni examinarte.',
  herramienta: {
    items: [
      'Dolor o presión en el pecho [2], o dolor fuerte en la espalda o el abdomen [1].',
      'Dificultad para respirar [1].',
      'Debilidad o adormecimiento de la cara, un brazo o una pierna [2].',
      'Dificultad para hablar o ver [2].',
      'Dolor de cabeza intenso y repentino [1].',
      'Desmayo o confusión [2].',
    ],
    nota: 'Si marcaste uno o más, llama a la línea 123 o ve a urgencias ahora [2]. No esperes a ver si la presión baja sola [1].',
  },
  fuentes: [
    {
      texto: 'National Heart, Lung, and Blood Institute. Presión arterial alta: síntomas [Internet]. Bethesda (MD): NHLBI; [actualizado 22 may 2024; citado 29 dic 2026].',
      url: 'https://www.nhlbi.nih.gov/es/salud/presion-arterial-alta/sintomas',
    },
    {
      texto: 'Organización Mundial de la Salud. Enfermedades cardiovasculares [Internet]. Ginebra: OMS; 2021 [citado 29 dic 2026].',
      url: 'https://www.who.int/es/news-room/fact-sheets/detail/cardiovascular-diseases-(cvds)',
    },
    {
      texto: 'MedlinePlus. Losartán [Internet]. Bethesda (MD): National Library of Medicine; [revisado 15 feb 2018; citado 29 dic 2026].',
      url: 'https://medlineplus.gov/spanish/druginfo/meds/a695008-es.html',
    },
    {
      texto: 'MedlinePlus. Angioedema [Internet]. Bethesda (MD): National Library of Medicine; [revisado 20 ene 2026; citado 29 dic 2026].',
      url: 'https://medlineplus.gov/spanish/ency/article/000846.htm',
    },
    {
      texto: 'Centers for Disease Control and Prevention. Hear Her: urgent maternal warning signs and symptoms [Internet]. Atlanta (GA): CDC; 15 may 2024 [citado 29 dic 2026].',
      url: 'https://www.cdc.gov/hearher/maternal-warning-signs/index.html',
    },
    {
      texto: 'Agencia Española de Medicamentos y Productos Sanitarios. Ficha técnica de enalapril comprimidos [Internet]. Madrid: AEMPS; [revisada nov 2026; citado 29 dic 2026].',
      url: 'https://cima.aemps.es/cima/dochtml/ft/73300/FT_73300.html',
    },
    {
      texto: 'MedlinePlus. Metoprolol [Internet]. Bethesda (MD): National Library of Medicine; [revisado 15 abr 2026; citado 29 dic 2026].',
      url: 'https://medlineplus.gov/spanish/druginfo/meds/a682864-es.html',
    },
  ],
  cambios: [
    'La página no tenía una lista de señales de alarma con fuentes. Ahora tiene dos: cuándo ir a urgencias y cuándo llamar hoy, cada frase con su fuente.',
    'La página no decía qué cifra de presión es una emergencia. Ahora dice 180/120 o más: con síntomas, urgencias sin esperar a repetir la toma; sin síntomas, repetirla a los 5 minutos y llamar hoy si sigue alta (NHLBI).',
    '«Lo que no es» decía: «Con dolor en el pecho, falta de aire, debilidad de un lado del cuerpo o dificultad para hablar, hay que acudir a urgencias». Era correcto; esas señales pasaron a la lista de urgencias, con fuente, y se agregaron la hinchazón de la cara o la garganta por medicamentos para la presión y las señales del embarazo y el posparto.',
    'Herramienta: «Dolor en el pecho que no cede» ahora es «Dolor o presión en el pecho, o dolor fuerte en la espalda o el abdomen»; «Dificultad para respirar o falta de aire en reposo» es «Dificultad para respirar»; «Debilidad o adormecimiento de un lado del cuerpo» nombra la cara, un brazo o una pierna. Las otras tres frases no cambian. La nota ahora da la línea 123 y pierde «ni tomes medicamentos extra», que no tenía fuente.',
  ],
};
