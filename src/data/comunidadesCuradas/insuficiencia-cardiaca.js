export default {
  slug: 'insuficiencia-cardiaca',
  alarma: {
    urgencias: [
      'Te cuesta respirar estando quieto, sientes que te ahogas o no puedes acostarte por la falta de aire [1]. También si toses sangre o espuma con sangre [1].',
      'Dolor o presión en el pecho [5][7], o te desmayas [2].',
      'Latidos rápidos e irregulares, sobre todo si además sientes otra molestia [2].',
      'Si tomas furosemida: confusión, mucho sueño, debilidad marcada, o casi no orinas [3].',
      'Si tomas un betabloqueador: tu pulso se pone muy lento [5] o te desmayas [2]. Pide ayuda, pero no dejes el medicamento de golpe por tu cuenta [5].',
      'Si tomas enalapril [9] o sacubitrilo con valsartán: se te hinchan la cara, los labios, la lengua o la garganta. No tomes más dosis y pide ayuda ya, porque puede cerrarse el paso del aire [4].',
      'Si tomas espironolactona: debilidad en los músculos, no puedes mover un brazo o una pierna, o cambia el ritmo de tu corazón [6].',
      'Si tomas dapagliflozina o empagliflozina: náuseas, vómito, dolor de estómago, respiración rápida y profunda, mucho sueño o aliento dulce, aunque el azúcar esté casi normal. No tomes más dosis y busca atención ya: puede ser cetoacidosis [8].',
    ],
    hoy: [
      'Subes más de 1 kg en un día o 2 kg en una semana, o se te hinchan los pies, los tobillos o las piernas [5].',
      'Necesitas más almohadas que antes para dormir, o te despierta la falta de aire, o te falta el aire con actividades que antes hacías bien [5].',
      'Mareo, mucho cansancio, una tos que no se quita, o el pulso muy lento, muy rápido o irregular aunque no tengas otra molestia [5].',
      'Si tomas furosemida: calambres o debilidad leve, mucha sed o boca seca [3].',
      'Quedaste en embarazo y tomas enalapril [9] o sacubitrilo con valsartán: no tomes más dosis y llama de inmediato [4].',
    ],
  },
  noEs: 'No es un servicio de urgencias ni reemplaza tus controles. En el grupo nadie puede ajustar tus diuréticos ni decirte si tu falta de aire puede esperar; ante una señal de alarma, busca atención primero.',
  herramienta: {
    items: [
      'Aumento de más de 1 kg en un día o de 2 kg en una semana [5].',
      'Hinchazón nueva o mayor en pies, tobillos o piernas [5].',
      'Falta de aire al acostarte o necesidad de dormir con más almohadas [5].',
      'Cansancio o ahogo con actividades que antes hacías sin problema [5].',
      'Tos que no se quita o silbidos al respirar [5].',
      'Orinar mucho menos de lo habitual [3].',
    ],
    nota: 'Si marcaste uno o más, llama hoy a tu equipo [5]. Si hay dolor o presión en el pecho [7] o desmayo [2], o si te cuesta respirar en reposo o no puedes acostarte por la falta de aire [1], llama a la línea 123 o ve a urgencias. No cambies ni dejes tus medicamentos por tu cuenta [5].',
  },
  fuentes: [
    {
      texto: 'MedlinePlus. Edema pulmonar [Internet]. Bethesda (MD): National Library of Medicine; [revisado 27 ene 2026; citado 29 dic 2026].',
      url: 'https://medlineplus.gov/spanish/ency/article/000140.htm',
    },
    {
      texto: 'MedlinePlus. Insuficiencia cardíaca [Internet]. Bethesda (MD): National Library of Medicine; [revisado 14 jul 2024; citado 29 dic 2026].',
      url: 'https://medlineplus.gov/spanish/ency/article/000158.htm',
    },
    {
      texto: 'MedlinePlus. Furosemida [Internet]. Bethesda (MD): National Library of Medicine; [revisado 15 may 2025; citado 29 dic 2026].',
      url: 'https://medlineplus.gov/spanish/druginfo/meds/a682858-es.html',
    },
    {
      texto: 'Agencia Española de Medicamentos y Productos Sanitarios. Ficha técnica de sacubitrilo/valsartán comprimidos [Internet]. Madrid: AEMPS; [citado 29 dic 2026].',
      url: 'https://cima.aemps.es/cima/dochtml/ft/1151058001/FT_1151058001.html',
    },
    {
      texto: 'MedlinePlus. Alta tras insuficiencia cardíaca [Internet]. Bethesda (MD): National Library of Medicine; [revisado 14 jul 2024; citado 29 dic 2026].',
      url: 'https://medlineplus.gov/spanish/ency/patientinstructions/000114.htm',
    },
    {
      texto: 'MedlinePlus. Espironolactona [Internet]. Bethesda (MD): National Library of Medicine; [revisado 15 feb 2018; citado 29 dic 2026].',
      url: 'https://medlineplus.gov/spanish/druginfo/meds/a682627-es.html',
    },
    {
      texto: 'Organización Mundial de la Salud. Enfermedades cardiovasculares [Internet]. Ginebra: OMS; 2021 [citado 29 dic 2026].',
      url: 'https://www.who.int/es/news-room/fact-sheets/detail/cardiovascular-diseases-(cvds)',
    },
    {
      texto: 'Medicines and Healthcare products Regulatory Agency. SGLT2 inhibitors: updated advice on the risk of diabetic ketoacidosis. Drug Safety Update [Internet]. Londres: MHRA; 18 abr 2016 [citado 30 dic 2026].',
      url: 'https://www.gov.uk/drug-safety-update/sglt2-inhibitors-updated-advice-on-the-risk-of-diabetic-ketoacidosis',
    },
    {
      texto: 'Agencia Española de Medicamentos y Productos Sanitarios. Ficha técnica de enalapril comprimidos [Internet]. Madrid: AEMPS; [revisada nov 2026; citado 29 dic 2026].',
      url: 'https://cima.aemps.es/cima/dochtml/ft/73300/FT_73300.html',
    },
  ],
  cambios: [
    'La página no tenía una lista de señales de alarma con fuentes. Ahora tiene dos: cuándo ir a urgencias y cuándo llamar hoy, cada frase con su fuente.',
    'Herramienta, peso: decía «Aumento de peso de 2 kg o más en tres días». La fuente dice más de 1 kg en un día o 2 kg en una semana, y así quedó. Avisa antes.',
    'Herramienta, tos: decía «Tos seca persistente o sibilancias»; ahora «Tos que no se quita o silbidos al respirar», porque la tos puede ser seca o húmeda. La hinchazón ahora nombra también los pies.',
    'Herramienta, nota: ya mandaba a urgencias ante «dolor en el pecho, desmayo o dificultad para respirar en reposo». Eso se conserva para cualquier dolor o presión en el pecho, con fuente, y se agrega no poder acostarse por la falta de aire. Lo que faltaba era qué hacer con las otras señales: ahora dice que llame hoy a su equipo, y da la línea 123. «No aumentes diuréticos por tu cuenta» ahora dice que no cambie ni deje sus medicamentos por su cuenta.',
    '«Lo que no es» decía: «Ante dolor en el pecho, desmayo o falta de aire en reposo, hay que acudir de inmediato». Era correcto; pasó a la lista de urgencias, con fuente y sin exigir que el dolor sea intenso. Se agregaron la tos con sangre o espuma, los latidos rápidos e irregulares, el pulso muy lento y las señales de peligro con furosemida, enalapril, sacubitrilo/valsartán, betabloqueadores, espironolactona y dapagliflozina o empagliflozina (cetoacidosis, aun con el azúcar casi normal).',
  ],
};
