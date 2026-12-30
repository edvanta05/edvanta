export default {
  slug: 'enfermedad-renal-cronica',
  alarma: {
    urgencias: [
      'Te cuesta respirar estando quieto, sientes que te ahogas o no puedes acostarte por la falta de aire [1].',
      'Debilidad marcada [6], dolor en el pecho, palpitaciones, pulso muy lento o desmayo: pueden ser señales de potasio muy alto en la sangre [2].',
      'Confusión o mucho sueño que no es normal en ti [4], cambios raros en el comportamiento, convulsiones, o dejas de orinar por completo, si no estás en diálisis [3].',
      'Si estás en hemodiálisis: la fístula o el catéter sangra y no para, tienes fiebre o escalofríos, dolor en el pecho, te falta el aire o te desmayas [6].',
      'Si estás en diálisis peritoneal: dolor de barriga, fiebre, vómito, el líquido que sale se ve turbio, o la salida del catéter está roja, hinchada, adolorida o con pus [5].',
    ],
    hoy: [
      'Orinas mucho menos de lo normal, tienes hinchazón nueva en las piernas, los tobillos o los pies, o sangre en la orina o en las heces [3].',
      'Necesitas más almohadas que antes para dormir, o te despierta la falta de aire [7].',
      'Vómito que no para o no te deja comer ni beber [2]. También sueño durante el día o dificultad para concentrarte que ya dura más de 2 días [4].',
      'Si estás en hemodiálisis: el sitio de la fístula o el catéter está rojo, caliente, hinchado o con pus, la mano de ese lado se pone fría, dormida o débil [4], o la fístula ya no vibra como siempre [6].',
      'Faltaste a una sesión de hemodiálisis o no vas a poder llegar: llama lo antes posible, porque se acumulan líquido y potasio [6].',
    ],
  },
  noEs: 'No es un consultorio ni un servicio de urgencias. En el grupo nadie puede leer tus exámenes ni cambiar tus medicamentos o tu diálisis; ante una señal de alarma, busca atención primero.',
  herramienta: {
    items: [
      'Menos orina de lo habitual [3].',
      'Hinchazón nueva en las piernas, los tobillos o los pies [3].',
      'Falta de aire en reposo o que no te deja acostarte [1].',
      'Vómito que no para o no te deja comer ni beber [2].',
      'Confusión, mucho sueño que no es normal en ti [4] o debilidad marcada [6].',
      'Dolor en el pecho, palpitaciones o desmayo [2].',
    ],
    nota: 'Si marcaste falta de aire, confusión, mucho sueño, debilidad marcada, dolor en el pecho, palpitaciones o desmayo, llama a la línea 123 o ve a urgencias ahora [1]. Con las otras señales, llama hoy a tu equipo [3]. No aumentes ni suspendas medicamentos por tu cuenta [2][7].',
  },
  fuentes: [
    {
      texto: 'MedlinePlus. Edema pulmonar [Internet]. Bethesda (MD): National Library of Medicine; [revisado 27 ene 2026; citado 29 dic 2026].',
      url: 'https://medlineplus.gov/spanish/ency/article/000140.htm',
    },
    {
      texto: 'MedlinePlus. Potasio alto [Internet]. Bethesda (MD): National Library of Medicine; [revisado 1 oct 2025; citado 29 dic 2026].',
      url: 'https://medlineplus.gov/spanish/ency/article/001179.htm',
    },
    {
      texto: 'MedlinePlus. Insuficiencia renal aguda [Internet]. Bethesda (MD): National Library of Medicine; [revisado 30 abr 2026; citado 29 dic 2026].',
      url: 'https://medlineplus.gov/spanish/ency/article/000501.htm',
    },
    {
      texto: 'MedlinePlus. Qué se debe esperar en los centros para diálisis [Internet]. Bethesda (MD): National Library of Medicine; [revisado 5 feb 2026; citado 29 dic 2026].',
      url: 'https://medlineplus.gov/spanish/ency/patientinstructions/000706.htm',
    },
    {
      texto: 'National Institute of Diabetes and Digestive and Kidney Diseases. Peritoneal dialysis [Internet]. Bethesda (MD): NIDDK; ene 2018 [citado 29 dic 2026].',
      url: 'https://www.niddk.nih.gov/health-information/kidney-disease/kidney-failure/peritoneal-dialysis',
    },
    {
      texto: 'National Kidney Foundation. Hemodialysis [Internet]. Nueva York: NKF; [actualizado 24 jul 2026; citado 29 dic 2026].',
      url: 'https://www.kidney.org/kidney-topics/hemodialysis',
    },
    {
      texto: 'MedlinePlus. Alta tras insuficiencia cardíaca [Internet]. Bethesda (MD): National Library of Medicine; [revisado 14 jul 2024; citado 29 dic 2026].',
      url: 'https://medlineplus.gov/spanish/ency/patientinstructions/000114.htm',
    },
  ],
  cambios: [
    'La página no tenía una lista de señales de alarma con fuentes. Ahora tiene dos: cuándo ir a urgencias y cuándo llamar hoy, cada frase con su fuente.',
    'ERROR CORREGIDO en la herramienta. La nota decía: «Si marcaste uno o más, busca valoración hoy», también para la falta de aire en reposo, la confusión, la debilidad marcada y el dolor en el pecho o las palpitaciones con mareo. Esas señales pueden ser mortales y no esperan una cita: ahora la nota manda a la línea 123 o a urgencias de inmediato, y deja «llama hoy» para las demás.',
    'Herramienta: «Menos orina de lo habitual o ausencia de orina» ahora es «Menos orina de lo habitual», porque dejar de orinar por completo pasó a urgencias; la hinchazón decía «piernas, cara o abdomen» y ahora «piernas, tobillos o pies», que es lo que dice la fuente; «Falta de aire en reposo o al acostarse» es «Falta de aire en reposo o que no te deja acostarte»; «Vómito persistente o incapacidad para comer o beber» es «Vómito que no para o no te deja comer ni beber»; «Dolor en el pecho o palpitaciones con mareo» es «Dolor en el pecho, palpitaciones o desmayo». «Confusión, somnolencia o debilidad marcada» es «Confusión, mucho sueño que no es normal en ti o debilidad marcada». «No aumentes ni suspendas medicamentos por tu cuenta» se conserva y ahora lleva fuente.',
    '«Lo que no es» decía: «La disminución de la orina, la hinchazón con falta de aire o la confusión requieren valoración urgente». Esas señales pasaron a las listas, con fuente. Se agregaron las del potasio alto y las de las personas en hemodiálisis y en diálisis peritoneal.',
  ],
};
