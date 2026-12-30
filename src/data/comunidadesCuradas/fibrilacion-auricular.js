export default {
  slug: 'fibrilacion-auricular',
  alarma: {
    urgencias: [
      'De repente: debilidad, o dificultad para hablar, caminar o ver, o un dolor de cabeza fuerte [1]; también adormecimiento en la cara, un brazo o una pierna, o no entender lo que te dicen [2].',
      'Dolor, presión o pesadez en el pecho, el brazo, el cuello o la mandíbula, o dificultad para respirar [2].',
      'Mareo, sudor frío o palidez, o latidos rápidos o irregulares que te hacen sentir mal. Cualquiera basta [2]. También si te desmayas de repente [1].',
      'Si tomas anticoagulante: un sangrado que no para después de apretar 10 minutos, sangre en la orina, heces rojas o negras, dolor muy fuerte de cabeza o de abdomen [1], tos con sangre, o vómito con sangre o como café molido [5]. Ve ya a urgencias; allí deciden sobre la próxima dosis [7].',
      'Si tomas amiodarona: te falta el aire, te silba el pecho, toses sangre, el pulso se pone muy lento o te desmayas [6]. Pide ayuda, pero no la dejes por tu cuenta [6].',
      'Si tomas anticoagulante: te golpeaste la cabeza, aunque te sientas bien [3].',
      'Un brazo o una pierna se te pone frío y pálido, te duele, se duerme o no lo puedes mover [4].',
    ],
    hoy: [
      'Sientes los latidos más rápidos o irregulares que de costumbre, aunque te sientas bien [9].',
      'Se te está acabando el anticoagulante o quieres dejarlo, y no tienes un sangrado grave: no lo dejes por tu cuenta, porque suspender el apixabán aumenta el riesgo de un accidente cerebrovascular [5].',
      'Quedaste en embarazo y tomas amiodarona [6] o warfarina [8]: llama hoy mismo, porque pueden hacerle daño al bebé. No la dejes por tu cuenta: tu médico decide con qué reemplazarla [6][8].',
      'Si tomas amiodarona: visión borrosa, halos o molestia con la luz, tos nueva o fiebre, piel u ojos amarillos, u orina oscura [6].',
      'Si tomas anticoagulante: te salen moretones con facilidad [1], te sangran la nariz o las encías aunque pare solo, o tuviste una caída o un golpe fuerte que no fue en la cabeza [5].',
      'Si tomas anticoagulante: te van a sacar una muela o a hacer un procedimiento, y no has hablado con tu médico [1].',
    ],
  },
  noEs: 'No es un servicio de urgencias ni un lugar para decidir sobre tu anticoagulante. En el grupo nadie puede tomarte el pulso ni examinarte; ante una señal de alarma, busca atención primero.',
  herramienta: {
    items: [
      'Debilidad o adormecimiento en la cara, un brazo o una pierna [2].',
      'Dificultad para hablar o entender [2].',
      'Pérdida o cambio repentino de la visión [1].',
      'Dolor o presión en el pecho [2].',
      'Desmayo [1], mareo, o latidos rápidos o irregulares que te hacen sentir mal [2].',
      'Falta de aire [2].',
      'Sangrado que no se detiene, si tomas anticoagulante [1].',
    ],
    nota: 'Los primeros tres son signos de un accidente cerebrovascular: cada minuto cuenta [1]. Con cualquiera de los siete, llama a la línea 123 o ve a urgencias ahora [2].',
  },
  fuentes: [
    {
      texto: 'National Heart, Lung, and Blood Institute. Atrial fibrillation: living with [Internet]. Bethesda (MD): NHLBI; [actualizado 30 nov 2022; citado 29 dic 2026].',
      url: 'https://www.nhlbi.nih.gov/health/atrial-fibrillation/living-with',
    },
    {
      texto: 'MedlinePlus. Alta tras fibrilación auricular [Internet]. Bethesda (MD): National Library of Medicine; [revisado 1 ene 2025; citado 29 dic 2026].',
      url: 'https://medlineplus.gov/spanish/ency/patientinstructions/000237.htm',
    },
    {
      texto: 'National Institute for Health and Care Excellence. Head injury: assessment and early management. NICE guideline NG232 [Internet]. Londres: NICE; 2023 [citado 29 dic 2026].',
      url: 'https://www.nice.org.uk/guidance/ng232/chapter/Recommendations',
    },
    {
      texto: 'MedlinePlus. Embolia arterial [Internet]. Bethesda (MD): National Library of Medicine; [revisado 28 abr 2026; citado 29 dic 2026].',
      url: 'https://medlineplus.gov/spanish/ency/article/001102.htm',
    },
    {
      texto: 'MedlinePlus. Apixaban [Internet]. Bethesda (MD): National Library of Medicine; [revisado 15 nov 2025; citado 29 dic 2026].',
      url: 'https://medlineplus.gov/spanish/druginfo/meds/a613032-es.html',
    },
    {
      texto: 'MedlinePlus. Amiodarona [Internet]. Bethesda (MD): National Library of Medicine; [revisado 15 feb 2026; citado 29 dic 2026].',
      url: 'https://medlineplus.gov/spanish/druginfo/meds/a687009-es.html',
    },
    {
      texto: 'Agencia Española de Medicamentos y Productos Sanitarios. Ficha técnica de apixabán comprimidos [Internet]. Madrid: AEMPS; [revisada dic 2025; citado 29 dic 2026].',
      url: 'https://cima.aemps.es/cima/dochtml/ft/90844/FT_90844.html',
    },
    {
      texto: 'MedlinePlus. Warfarina [Internet]. Bethesda (MD): National Library of Medicine; [revisado 15 abr 2026; citado 29 dic 2026].',
      url: 'https://medlineplus.gov/spanish/druginfo/meds/a682277-es.html',
    },
    {
      texto: 'MedlinePlus en español. Fibrilación o aleteo auricular [Internet]. Bethesda (MD): Biblioteca Nacional de Medicina; [citado 30 dic 2026].',
      url: 'https://medlineplus.gov/spanish/ency/article/000184.htm',
    },
  ],
  cambios: [
    'La página no tenía una lista de señales de alarma con fuentes. Ahora tiene dos: cuándo ir a urgencias y cuándo llamar hoy, cada frase con su fuente.',
    'ERROR CORREGIDO en la herramienta. La nota decía: «Los primeros cuatro son signos de accidente cerebrovascular: llama a urgencias de inmediato». El cuarto era «Dolor en el pecho o presión que no cede»: mandarlo a urgencias era correcto, pero no es un signo de ACV. Además, la nota no decía qué hacer con el desmayo, la falta de aire ni el sangrado. Ahora dice que los primeros tres son signos de ACV y que con cualquiera de los siete hay que llamar a la línea 123 o ir a urgencias. «No esperes a que pase» ahora es «cada minuto cuenta», con fuente.',
    'Herramienta: «Pérdida súbita de visión o visión doble» ahora es «Pérdida o cambio repentino de la visión»; «Desmayo o casi desmayo» es «Desmayo, mareo, o latidos rápidos o irregulares que te hacen sentir mal»; «Falta de aire intensa o repentina» es «Falta de aire»; al dolor en el pecho se le quitó «que no cede».',
    '«Lo que no es» decía: «El dolor de pecho, el desmayo o los signos de ACV requieren atención inmediata». Era correcto; pasó a la lista de urgencias, con fuente. Se agregaron las señales de sangrado interno, el golpe en la cabeza con anticoagulante, el daño del pulmón, del hígado o de los ojos por amiodarona, el embarazo con amiodarona o warfarina y el brazo o la pierna fríos y pálidos (coágulo).',
    'La página no advertía del riesgo de quedarse sin el anticoagulante. Ahora está en «hoy».',
  ],
};
